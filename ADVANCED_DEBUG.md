# 🔍 Advanced Database Error Diagnosis

## Status: Table ✅ Trigger ✅ Function ✅ - But Still 500 Error!

Since the basic setup exists, the issue is likely one of these:

---

## 🚨 **Most Common Causes:**

### **1. RLS Policy Blocking the Insert**

The trigger function might not have permission to insert into the table due to Row Level Security.

**Run this to check:**
```sql
-- Check if RLS is enabled
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE tablename = 'user_profiles';
```

**If `rowsecurity = true`, this might be blocking the insert!**

**TEMPORARY FIX (to test):**
```sql
-- Temporarily disable RLS
ALTER TABLE public.user_profiles DISABLE ROW LEVEL SECURITY;
```

**Then try signup again!** If it works, the problem is the RLS policies.

**After confirming it works, re-enable with proper policy:**
```sql
-- Re-enable RLS
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

-- Add policy to allow trigger function to insert
CREATE POLICY "Allow authenticated user creation"
ON public.user_profiles
FOR INSERT
WITH CHECK (true);
```

---

### **2. Function Permission Issue (SECURITY DEFINER)**

The function might not have SECURITY DEFINER, so it can't bypass RLS.

**Check the function:**
```sql
-- Check function security
SELECT routine_name, security_type
FROM information_schema.routines
WHERE routine_name = 'handle_new_user';
```

**Expected:** `security_type = 'DEFINER'`

**If it's 'INVOKER', recreate the function:**
```sql
-- Recreate with SECURITY DEFINER
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    'staff'::user_role
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

---

### **3. Enum Type Constraint**

The `user_role` enum might not exist or the function is trying to insert an invalid role.

**Check enum values:**
```sql
-- Check if user_role enum exists
SELECT typname, enumlabel 
FROM pg_type t 
JOIN pg_enum e ON t.oid = e.enumtypid 
WHERE typname = 'user_role';
```

**Expected values:** `admin`, `staff`, `manager`

**If missing, create it:**
```sql
CREATE TYPE user_role AS ENUM ('admin', 'staff', 'manager');
```

---

### **4. Column Constraint Violation**

The function might be inserting NULL values for NOT NULL columns.

**Check the function's INSERT statement:**
```sql
-- View the actual function code
SELECT pg_get_functiondef(oid) 
FROM pg_proc 
WHERE proname = 'handle_new_user';
```

**Make sure it handles NULL values properly!**

---

### **5. Schema Issue (public vs default)**

The table might be in a different schema than expected.

**Check table schema:**
```sql
-- Find which schema the table is in
SELECT table_schema, table_name 
FROM information_schema.tables 
WHERE table_name = 'user_profiles';
```

**Should be:** `public.user_profiles`

**Update function if needed:**
```sql
-- Make sure function uses correct schema
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    'staff'::user_role
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

---

## 🧪 **Complete Diagnostic Query**

Run this comprehensive check:

```sql
-- 1. Check RLS status
SELECT 'RLS Enabled' as check_type, 
       rowsecurity::text as status 
FROM pg_tables 
WHERE tablename = 'user_profiles'

UNION ALL

-- 2. Check function security type
SELECT 'Function Security Type', 
       security_type 
FROM information_schema.routines 
WHERE routine_name = 'handle_new_user'

UNION ALL

-- 3. Check if enum exists
SELECT 'Enum Type Exists', 
       CASE WHEN EXISTS (
         SELECT 1 FROM pg_type WHERE typname = 'user_role'
       ) THEN 'YES' ELSE 'NO' END

UNION ALL

-- 4. Check trigger is ON auth.users (not user_profiles)
SELECT 'Trigger Target Table', 
       event_object_table 
FROM information_schema.triggers 
WHERE trigger_name = 'on_auth_user_created'

UNION ALL

-- 5. Check table schema
SELECT 'Table Schema', 
       table_schema 
FROM information_schema.tables 
WHERE table_name = 'user_profiles';
```

---

## 🎯 **Most Likely Issue: RLS Blocking the Insert**

**Quick Test:**

1. **Disable RLS temporarily:**
```sql
ALTER TABLE public.user_profiles DISABLE ROW LEVEL SECURITY;
```

2. **Try signup again** - Does it work now?

3. **If YES, add proper RLS policy:**
```sql
-- Re-enable RLS
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

-- Drop existing INSERT policies that might be blocking
DROP POLICY IF EXISTS "Admins can manage all profiles" ON public.user_profiles;

-- Add policy to allow inserts during signup
CREATE POLICY "Allow signup profile creation"
ON public.user_profiles
FOR INSERT
WITH CHECK (true);

-- Keep view policies
CREATE POLICY "Users can view own profile"
ON public.user_profiles
FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
ON public.user_profiles
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);

-- Add admin update/delete policy
CREATE POLICY "Admins can update all profiles"
ON public.user_profiles
FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);

CREATE POLICY "Admins can delete all profiles"
ON public.user_profiles
FOR DELETE
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);
```

---

## 🔍 **Check Supabase Logs**

The most reliable way to see the exact error:

1. **Go to Supabase Dashboard**
2. **Project Settings → Database → Logs**
3. **Filter for errors around the time of signup**
4. **Look for the exact PostgreSQL error message**

**Or run this query to check recent errors:**
```sql
-- Check if there are any failed trigger executions
-- (This might not work in all Supabase versions)
SELECT * FROM pg_stat_user_functions 
WHERE funcname = 'handle_new_user';
```

---

## 🚀 **QUICK FIX - Run This Entire Block:**

This recreates everything with proper permissions:

```sql
-- 1. Ensure enum exists
DO $$ 
BEGIN
  CREATE TYPE user_role AS ENUM ('admin', 'staff', 'manager');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 2. Recreate function with SECURITY DEFINER
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    'staff'::user_role
  );
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    RAISE LOG 'Error in handle_new_user: %', SQLERRM;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. Drop and recreate trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- 4. Disable RLS temporarily (for testing)
ALTER TABLE public.user_profiles DISABLE ROW LEVEL SECURITY;

-- TEST SIGNUP NOW!
-- If it works, continue below to re-enable RLS with proper policies

-- 5. Re-enable RLS with correct policies
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

-- 6. Drop all existing policies
DROP POLICY IF EXISTS "Users can view own profile" ON public.user_profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON public.user_profiles;
DROP POLICY IF EXISTS "Admins can manage all profiles" ON public.user_profiles;
DROP POLICY IF EXISTS "Allow signup profile creation" ON public.user_profiles;

-- 7. Create new policies
CREATE POLICY "Allow signup profile creation"
ON public.user_profiles
FOR INSERT
WITH CHECK (true);

CREATE POLICY "Users can view own profile"
ON public.user_profiles
FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
ON public.user_profiles
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);

CREATE POLICY "Admins can manage all profiles"
ON public.user_profiles
FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);
```

---

## 🎯 **Step-by-Step Testing:**

**Step 1:** Disable RLS
```sql
ALTER TABLE public.user_profiles DISABLE ROW LEVEL SECURITY;
```

**Step 2:** Try signup - Does it work? 
- **YES** = RLS policy issue ✅ Continue to Step 3
- **NO** = Different issue ❌ Check Supabase logs

**Step 3:** Re-enable RLS with proper policy
```sql
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow signup profile creation"
ON public.user_profiles
FOR INSERT
WITH CHECK (true);
```

**Step 4:** Try signup again - Should work now! ✅

---

## 📊 **What to Check Next:**

Run these queries and share the results:

```sql
-- 1. Check RLS status
SELECT rowsecurity FROM pg_tables WHERE tablename = 'user_profiles';
-- Expected: true or false

-- 2. Check current policies
SELECT policyname, cmd FROM pg_policies WHERE tablename = 'user_profiles';
-- Expected: List of policies

-- 3. Check function security
SELECT security_type FROM information_schema.routines WHERE routine_name = 'handle_new_user';
-- Expected: DEFINER

-- 4. View actual function code
SELECT pg_get_functiondef(oid) FROM pg_proc WHERE proname = 'handle_new_user';
-- Shows the actual function code
```

---

**Most likely fix: Disable RLS temporarily to test, then re-enable with proper INSERT policy!**

Try the quick fix block above and let me know the results! 🚀
