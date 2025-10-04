# 🧹 Remove All Sample Data

## ⚠️ WARNING: This will delete ALL data from your tables!

**Use this ONLY if you want to start fresh with empty tables.**

---

## 🗑️ **Complete Data Cleanup Script**

Run this in Supabase SQL Editor to remove all sample/test data:

```sql
-- ===================================
-- REMOVE ALL SAMPLE DATA
-- ===================================

-- Disable triggers temporarily to avoid conflicts
SET session_replication_role = 'replica';

-- 1. Delete all alerts
DELETE FROM public.alerts;

-- 2. Delete all purchases
DELETE FROM public.purchases;

-- 3. Delete all sales (will also remove sale_items if cascade is set)
DELETE FROM public.sales;

-- 4. Delete all products
DELETE FROM public.products;

-- 5. Delete all user profiles (except admins if you want to keep them)
-- Option A: Delete ALL user profiles
DELETE FROM public.user_profiles;

-- Option B: Keep admin users only (comment out Option A and use this instead)
-- DELETE FROM public.user_profiles WHERE role != 'admin';

-- 6. Delete auth users (except admins if you want to keep them)
-- CAREFUL: This deletes the actual user accounts!
-- Option A: Delete ALL auth users
DELETE FROM auth.users;

-- Option B: Keep admin users only (comment out Option A and use this instead)
-- DELETE FROM auth.users 
-- WHERE id NOT IN (
--   SELECT id FROM public.user_profiles WHERE role = 'admin'
-- );

-- Re-enable triggers
SET session_replication_role = 'origin';

-- Reset sequences to start from 1 (if you have any auto-increment columns)
-- Uncomment if needed:
-- ALTER SEQUENCE products_id_seq RESTART WITH 1;
-- ALTER SEQUENCE sales_id_seq RESTART WITH 1;
-- ALTER SEQUENCE purchases_id_seq RESTART WITH 1;
-- ALTER SEQUENCE alerts_id_seq RESTART WITH 1;

-- ===================================
-- VERIFY CLEANUP
-- ===================================

-- Check remaining records
SELECT 'user_profiles' as table_name, COUNT(*) as remaining_records FROM public.user_profiles
UNION ALL
SELECT 'products', COUNT(*) FROM public.products
UNION ALL
SELECT 'sales', COUNT(*) FROM public.sales
UNION ALL
SELECT 'purchases', COUNT(*) FROM public.purchases
UNION ALL
SELECT 'alerts', COUNT(*) FROM public.alerts
UNION ALL
SELECT 'auth.users', COUNT(*) FROM auth.users;
```

---

## 🎯 **Quick Options:**

### **Option 1: Delete EVERYTHING (Fresh Start)**
```sql
-- Disable triggers
SET session_replication_role = 'replica';

-- Delete all data
TRUNCATE TABLE public.alerts CASCADE;
TRUNCATE TABLE public.purchases CASCADE;
TRUNCATE TABLE public.sales CASCADE;
TRUNCATE TABLE public.products CASCADE;
TRUNCATE TABLE public.user_profiles CASCADE;

-- Delete all auth users
DELETE FROM auth.users;

-- Re-enable triggers
SET session_replication_role = 'origin';
```

---

### **Option 2: Keep Admin Users, Delete Everything Else**
```sql
-- Disable triggers
SET session_replication_role = 'replica';

-- Delete business data
TRUNCATE TABLE public.alerts CASCADE;
TRUNCATE TABLE public.purchases CASCADE;
TRUNCATE TABLE public.sales CASCADE;
TRUNCATE TABLE public.products CASCADE;

-- Delete non-admin users
DELETE FROM public.user_profiles WHERE role != 'admin';
DELETE FROM auth.users 
WHERE id NOT IN (
  SELECT id FROM public.user_profiles WHERE role = 'admin'
);

-- Re-enable triggers
SET session_replication_role = 'origin';
```

---

### **Option 3: Delete Only Business Data (Keep All Users)**
```sql
-- Keep users, delete only products, sales, purchases, alerts
TRUNCATE TABLE public.alerts CASCADE;
TRUNCATE TABLE public.purchases CASCADE;
TRUNCATE TABLE public.sales CASCADE;
TRUNCATE TABLE public.products CASCADE;
```

---

## 🧪 **After Cleanup - Verify:**

```sql
-- Check what's left
SELECT 
  'user_profiles' as table_name, 
  COUNT(*) as count,
  CASE WHEN COUNT(*) = 0 THEN '✅ Empty' ELSE '⚠️ Has data' END as status
FROM public.user_profiles
UNION ALL
SELECT 'products', COUNT(*), CASE WHEN COUNT(*) = 0 THEN '✅ Empty' ELSE '⚠️ Has data' END FROM public.products
UNION ALL
SELECT 'sales', COUNT(*), CASE WHEN COUNT(*) = 0 THEN '✅ Empty' ELSE '⚠️ Has data' END FROM public.sales
UNION ALL
SELECT 'purchases', COUNT(*), CASE WHEN COUNT(*) = 0 THEN '✅ Empty' ELSE '⚠️ Has data' END FROM public.purchases
UNION ALL
SELECT 'alerts', COUNT(*), CASE WHEN COUNT(*) = 0 THEN '✅ Empty' ELSE '⚠️ Has data' END FROM public.alerts;
```

---

## 🔍 **Check Specific Sample Data:**

```sql
-- View all current users
SELECT id, email, full_name, role, created_at 
FROM public.user_profiles 
ORDER BY created_at;

-- View all current products
SELECT id, name, sku, category, quantity_in_stock 
FROM public.products 
ORDER BY created_at;

-- View all sales
SELECT id, product_id, quantity, total_amount, created_at 
FROM public.sales 
ORDER BY created_at;

-- View all purchases
SELECT id, product_id, quantity, total_cost, status, created_at 
FROM public.purchases 
ORDER BY created_at;
```

---

## ⚠️ **Important Notes:**

1. **Backup First**: If you have any data you want to keep, export it first!
2. **Auth Users**: Deleting from `auth.users` will log out and remove actual user accounts
3. **Cascade**: Some deletes will cascade (e.g., deleting a user deletes their profile)
4. **No Undo**: Once deleted, data cannot be recovered unless you have a backup
5. **Triggers**: We temporarily disable triggers to prevent conflicts during bulk deletes

---

## 🚀 **Recommended Approach:**

**If this is a fresh development environment:**

```sql
-- COMPLETE WIPE - Use this for a clean slate
SET session_replication_role = 'replica';

TRUNCATE TABLE public.alerts CASCADE;
TRUNCATE TABLE public.purchases CASCADE;
TRUNCATE TABLE public.sales CASCADE;
TRUNCATE TABLE public.products CASCADE;
TRUNCATE TABLE public.user_profiles CASCADE;
DELETE FROM auth.users;

SET session_replication_role = 'origin';

-- Verify
SELECT 'All tables cleaned' as status;
```

**Then:**
1. Test signup with a new account
2. Make that user an admin
3. Start adding real data through your app

---

## 📋 **Step-by-Step Cleanup Process:**

1. **Choose your option** (complete wipe, keep admins, or keep all users)
2. **Copy the appropriate SQL** from above
3. **Run in Supabase SQL Editor**
4. **Verify cleanup** with the verification query
5. **Clear browser localStorage** (important!)
   ```javascript
   localStorage.clear()
   ```
6. **Refresh your app** - you should be logged out
7. **Sign up again** with a fresh account

---

## 🎯 **Which Option Do You Want?**

Tell me which option and I'll give you the exact SQL to run:

- **Option 1**: Delete EVERYTHING (complete fresh start)
- **Option 2**: Keep admin users, delete everything else
- **Option 3**: Keep all users, delete only business data (products, sales, purchases, alerts)

---

**For now, I recommend Option 1 (complete wipe) if you're still in development and testing!** 🧹
