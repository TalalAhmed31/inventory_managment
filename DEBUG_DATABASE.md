# 🔍 Debug Database Setup

## Issue: You have `user_profiles` table but still getting 500 error

Let's diagnose what's missing. Run these queries in Supabase SQL Editor:

---

## ✅ **Step 1: Check if Table Exists**

```sql
-- Check if user_profiles table exists
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name = 'user_profiles';
```

**Expected Result:** Should return `user_profiles` if table exists

---

## ✅ **Step 2: Check Table Structure**

```sql
-- Check columns in user_profiles table
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema = 'public' 
  AND table_name = 'user_profiles'
ORDER BY ordinal_position;
```

**Expected Columns:**
- `id` (uuid)
- `email` (text)
- `full_name` (text)
- `role` (user_role enum)
- `status` (text)
- `created_at` (timestamp)
- `updated_at` (timestamp)

---

## ✅ **Step 3: Check if Trigger Exists** (MOST IMPORTANT!)

```sql
-- Check if the auto-create trigger exists
SELECT trigger_name, event_manipulation, event_object_table, action_statement
FROM information_schema.triggers
WHERE trigger_name = 'on_auth_user_created';
```

**Expected Result:** Should show the trigger that creates user profile on signup

**If this returns EMPTY → THIS IS THE PROBLEM!** ❌

---

## ✅ **Step 4: Check if Function Exists**

```sql
-- Check if the handle_new_user function exists
SELECT routine_name, routine_type
FROM information_schema.routines
WHERE routine_schema = 'public'
  AND routine_name = 'handle_new_user';
```

**Expected Result:** Should show `handle_new_user` function

**If this returns EMPTY → THIS IS THE PROBLEM!** ❌

---

## ✅ **Step 5: Check RLS Policies**

```sql
-- Check Row Level Security policies
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE tablename = 'user_profiles';
```

**Expected Policies:**
1. "Users can view own profile"
2. "Admins can view all profiles"
3. "Admins can manage all profiles"

---

## 🎯 **Common Issues & Fixes**

### **Issue 1: Table exists but NO TRIGGER** ❌

**Problem:** Table was created manually but the auto-create trigger is missing

**Fix:** Run this SQL to add the trigger:

```sql
-- Create the function
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'staff')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create the trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
```

---

### **Issue 2: Function exists but uses wrong schema** ❌

**Problem:** Function tries to insert into wrong schema

**Fix:** Make sure function uses `public.user_profiles` not just `user_profiles`

---

### **Issue 3: Role enum type doesn't exist** ❌

**Problem:** The `user_role` enum type wasn't created

**Check:**
```sql
SELECT typname 
FROM pg_type 
WHERE typname = 'user_role';
```

**Fix if empty:**
```sql
CREATE TYPE user_role AS ENUM ('admin', 'staff', 'manager');
```

---

### **Issue 4: RLS blocking the insert** ❌

**Problem:** Row Level Security policies are too restrictive

**Temporary Fix (for testing):**
```sql
-- Temporarily disable RLS to test
ALTER TABLE public.user_profiles DISABLE ROW LEVEL SECURITY;

-- Try signup again

-- Re-enable after testing
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
```

---

### **Issue 5: Foreign key constraint issue** ❌

**Problem:** user_profiles.id doesn't properly reference auth.users.id

**Check:**
```sql
SELECT
    tc.constraint_name, 
    tc.table_name, 
    kcu.column_name,
    ccu.table_name AS foreign_table_name,
    ccu.column_name AS foreign_column_name 
FROM information_schema.table_constraints AS tc 
JOIN information_schema.key_column_usage AS kcu
  ON tc.constraint_name = kcu.constraint_name
JOIN information_schema.constraint_column_usage AS ccu
  ON ccu.constraint_name = tc.constraint_name
WHERE tc.table_name = 'user_profiles' 
  AND tc.constraint_type = 'FOREIGN KEY';
```

**Should show:** `user_profiles.id` → `auth.users.id`

---

## 🚨 **Most Likely Cause:**

**The TRIGGER is missing!**

Even if the table exists, Supabase needs the trigger to automatically create a profile when a user signs up.

**Quick Test:**
```sql
-- Check if trigger exists
SELECT trigger_name 
FROM information_schema.triggers 
WHERE trigger_name = 'on_auth_user_created';
```

**If this returns NO ROWS → Run the trigger creation SQL from Issue 1 above** ✅

---

## 🧪 **Manual Test After Fix:**

After adding the trigger, test by creating a test user:

```sql
-- This simulates what happens during signup
-- (DON'T actually run this - it's just to show the flow)
-- 1. User signs up via Supabase Auth
-- 2. Supabase creates entry in auth.users
-- 3. Trigger fires automatically
-- 4. handle_new_user() function runs
-- 5. Profile created in user_profiles table
```

**Then try signup again from the UI!**

---

## 📊 **Complete Diagnosis Checklist:**

Run these in order and share the results:

```sql
-- 1. Table exists?
SELECT COUNT(*) as table_exists 
FROM information_schema.tables 
WHERE table_name = 'user_profiles';
-- Expected: 1

-- 2. Trigger exists?
SELECT COUNT(*) as trigger_exists 
FROM information_schema.triggers 
WHERE trigger_name = 'on_auth_user_created';
-- Expected: 1 (if 0 = PROBLEM!)

-- 3. Function exists?
SELECT COUNT(*) as function_exists 
FROM information_schema.routines 
WHERE routine_name = 'handle_new_user';
-- Expected: 1 (if 0 = PROBLEM!)

-- 4. Enum type exists?
SELECT COUNT(*) as enum_exists 
FROM pg_type 
WHERE typname = 'user_role';
-- Expected: 1 (if 0 = PROBLEM!)
```

---

## 🎯 **Run This Diagnostic Query:**

Copy and run this single query to check everything:

```sql
SELECT 
  'Table Exists' as check_type,
  CASE WHEN EXISTS (
    SELECT 1 FROM information_schema.tables 
    WHERE table_name = 'user_profiles'
  ) THEN '✅ YES' ELSE '❌ NO' END as status
UNION ALL
SELECT 
  'Trigger Exists',
  CASE WHEN EXISTS (
    SELECT 1 FROM information_schema.triggers 
    WHERE trigger_name = 'on_auth_user_created'
  ) THEN '✅ YES' ELSE '❌ NO - THIS IS THE PROBLEM!' END
UNION ALL
SELECT 
  'Function Exists',
  CASE WHEN EXISTS (
    SELECT 1 FROM information_schema.routines 
    WHERE routine_name = 'handle_new_user'
  ) THEN '✅ YES' ELSE '❌ NO - THIS IS THE PROBLEM!' END
UNION ALL
SELECT 
  'Enum Type Exists',
  CASE WHEN EXISTS (
    SELECT 1 FROM pg_type 
    WHERE typname = 'user_role'
  ) THEN '✅ YES' ELSE '❌ NO - THIS IS THE PROBLEM!' END;
```

**Run this and tell me which ones show ❌ NO!**

---

## 🔧 **Quick Fix (if trigger is missing):**

If the trigger check shows ❌, run this immediately:

```sql
-- Ensure enum exists
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('admin', 'staff', 'manager');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Create or replace the function
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'staff')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop trigger if it exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create the trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
```

**After running this, test signup again - it should work!** ✅

