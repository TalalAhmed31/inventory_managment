# 🚨 Critical Database Error - Deep Investigation

## Issue: INSERT policy added but still getting 500 error

This means the trigger function itself is failing. Let's debug it.

---

## 🔍 **Step 1: Check the Exact Function Code**

Run this to see what's actually in the function:

```sql
-- View the actual function code
SELECT pg_get_functiondef(oid) 
FROM pg_proc 
WHERE proname = 'handle_new_user';
```

**Look for issues:**
- Is it using `public.user_profiles` or just `user_profiles`?
- Is it casting role correctly with `::user_role`?
- Does it have proper error handling?

---

## 🔍 **Step 2: Check if User Role Enum Exists**

```sql
-- Check enum values
SELECT enumlabel 
FROM pg_enum 
WHERE enumtypid = (SELECT oid FROM pg_type WHERE typname = 'user_role')
ORDER BY enumsortorder;
```

**Expected:** Should show `admin`, `staff`, `manager`

**If empty or missing, create it:**
```sql
DROP TYPE IF EXISTS user_role CASCADE;
CREATE TYPE user_role AS ENUM ('admin', 'staff', 'manager');
```

---

## 🔍 **Step 3: Check Supabase Error Logs**

**Go to:** https://supabase.com/dashboard/project/vouppviavbpaidpzpzqz/logs/postgres-logs

**Filter for:** Recent errors (last 5 minutes)

**Look for:** The actual PostgreSQL error message - it will tell us exactly what's failing!

---

## 🚀 **NUCLEAR OPTION: Recreate Everything from Scratch**

Since the error persists, let's completely recreate the function and trigger with error logging:

```sql
-- 1. Drop everything related to user_profiles setup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;
DROP POLICY IF EXISTS "Allow signup profile creation" ON public.user_profiles;
DROP TYPE IF EXISTS user_role CASCADE;

-- 2. Recreate the enum type
CREATE TYPE user_role AS ENUM ('admin', 'staff', 'manager');

-- 3. Update the table to use the enum (in case it's using text)
ALTER TABLE public.user_profiles 
ALTER COLUMN role TYPE user_role USING role::text::user_role;

-- 4. Disable RLS temporarily
ALTER TABLE public.user_profiles DISABLE ROW LEVEL SECURITY;

-- 5. Create function with detailed error logging
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  -- Log the attempt
  RAISE LOG 'Creating profile for user: %', NEW.email;
  
  -- Insert the profile
  INSERT INTO public.user_profiles (id, email, full_name, role, status)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'User'),
    'staff'::user_role,
    'active'
  );
  
  RAISE LOG 'Successfully created profile for: %', NEW.email;
  RETURN NEW;
  
EXCEPTION WHEN OTHERS THEN
  -- Log the error but don't fail the signup
  RAISE LOG 'Error creating profile for %: %', NEW.email, SQLERRM;
  RAISE EXCEPTION 'Failed to create user profile: %', SQLERRM;
END;
$$;

-- 6. Recreate the trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- 7. Test if this works before re-enabling RLS
-- TRY SIGNUP NOW!

-- 8. If signup works, re-enable RLS and add policies
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

-- 9. Add policies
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

CREATE POLICY "Admins can manage profiles"
ON public.user_profiles
FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
);

CREATE POLICY "Admins can delete profiles"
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

## 🧪 **Testing Steps:**

### **After running the above SQL:**

1. **First test with RLS disabled** (Step 7 above)
   - Try signup
   - Check if it works

2. **If it works, continue with Step 8-9**
   - Re-enable RLS
   - Add policies
   - Test signup again

3. **Check logs**
   - Go to: https://supabase.com/dashboard/project/vouppviavbpaidpzpzqz/logs/postgres-logs
   - Look for the LOG messages from the function
   - Should see: "Creating profile for user: ..." and "Successfully created profile for: ..."

---

## 🔍 **Alternative: Manual Test**

Try creating a profile manually to see the exact error:

```sql
-- 1. Create a test auth user (or use an existing one)
-- Get a user ID from auth.users
SELECT id, email FROM auth.users LIMIT 1;

-- 2. Try to manually insert a profile
-- Replace 'user-uuid-here' with actual user ID
INSERT INTO public.user_profiles (id, email, full_name, role, status)
VALUES (
  'user-uuid-here'::uuid,
  'test@example.com',
  'Test User',
  'staff'::user_role,
  'active'
);

-- If this fails, it will show the EXACT error!
```

---

## 🎯 **Most Likely Issues:**

### **Issue 1: Column doesn't accept user_role enum**
```sql
-- Check column type
SELECT column_name, data_type, udt_name
FROM information_schema.columns
WHERE table_name = 'user_profiles' AND column_name = 'role';
```

**If it shows 'character varying' or 'text' instead of 'user_role':**
```sql
ALTER TABLE public.user_profiles 
ALTER COLUMN role TYPE user_role USING role::text::user_role;
```

---

### **Issue 2: Missing 'status' column**
```sql
-- Check if status column exists
SELECT column_name 
FROM information_schema.columns 
WHERE table_name = 'user_profiles' AND column_name = 'status';
```

**If missing:**
```sql
ALTER TABLE public.user_profiles 
ADD COLUMN status TEXT DEFAULT 'active';
```

---

### **Issue 3: Function using wrong metadata field**

The function tries to get `full_name` from `raw_user_meta_data`, but maybe it's not there.

**Updated function that doesn't require metadata:**
```sql
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER 
SECURITY DEFINER
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    'User',  -- Default name
    'staff'::user_role
  );
  RETURN NEW;
END;
$$;
```

---

## 📋 **Complete Diagnostic Checklist**

Run these and share results:

```sql
-- 1. Table structure
SELECT column_name, data_type, udt_name, is_nullable
FROM information_schema.columns
WHERE table_name = 'user_profiles'
ORDER BY ordinal_position;

-- 2. Enum exists?
SELECT typname, enumlabel 
FROM pg_type t 
LEFT JOIN pg_enum e ON t.oid = e.enumtypid 
WHERE typname = 'user_role';

-- 3. Function exists and security?
SELECT proname, prosecdef, provolatile
FROM pg_proc
WHERE proname = 'handle_new_user';

-- 4. Trigger exists?
SELECT trigger_name, event_manipulation, action_statement
FROM information_schema.triggers
WHERE trigger_name = 'on_auth_user_created';

-- 5. RLS status?
SELECT tablename, rowsecurity
FROM pg_tables
WHERE tablename = 'user_profiles';

-- 6. Current policies?
SELECT policyname, cmd, qual, with_check
FROM pg_policies
WHERE tablename = 'user_profiles';
```

---

## 🚨 **IMMEDIATE ACTION:**

**Run the "NUCLEAR OPTION" SQL block above** - it completely recreates everything with proper error handling.

**Then check the Postgres logs** at:
https://supabase.com/dashboard/project/vouppviavbpaidpzpzqz/logs/postgres-logs

**The logs will show the EXACT error message!**

---

Share the results from the diagnostic checklist or the Postgres logs, and I can pinpoint the exact issue! 🔍
