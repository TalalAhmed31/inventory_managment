`# 🚀 Run Database Migrations - IMMEDIATE FIX

## ✅ Good News: API Key is Valid!
The 500 error means your Supabase project is connected, but the database tables don't exist yet.

## 🎯 Fix: Run the 6 Migration Files

### Step 1: Open Supabase SQL Editor
1. Go to: https://supabase.com/dashboard/project/vouppviavbpaidpzpzqz/editor/sql
2. Click **"New Query"**

### Step 2: Run Migrations IN ORDER

**IMPORTANT**: Run these files **one at a time** in this exact order:

---

#### ✅ **Migration 1: User Roles & Profiles**
**File**: `supabase/migrations/001_create_user_roles_table.sql`

1. Open the file in VS Code
2. Copy ALL the SQL content
3. Paste into Supabase SQL Editor
4. Click **"Run"** or press `Ctrl+Enter`
5. ✅ Should see: "Success. No rows returned"

**This creates**:
- `user_profiles` table (fixes the 500 error!)
- Role-based access (admin, manager, staff)
- Automatic profile creation trigger

---

#### ✅ **Migration 2: Products Table**
**File**: `supabase/migrations/002_create_products_table.sql`

1. Copy all SQL from file
2. Paste into Supabase SQL Editor
3. Click **"Run"**
4. ✅ Should see success message

**This creates**:
- `products` table
- SKU, pricing, stock tracking
- Low stock alerts

---

#### ✅ **Migration 3: Sales Table**
**File**: `supabase/migrations/003_create_sales_table.sql`

1. Copy all SQL from file
2. Paste into Supabase SQL Editor
3. Click **"Run"**
4. ✅ Should see success message

**This creates**:
- `sales` table
- Automatic inventory deduction
- Sales history tracking

---

#### ✅ **Migration 4: Purchases Table**
**File**: `supabase/migrations/004_create_purchases_table.sql`

1. Copy all SQL from file
2. Paste into Supabase SQL Editor
3. Click **"Run"**
4. ✅ Should see success message

**This creates**:
- `purchases` table
- Purchase orders with status workflow
- Supplier tracking

---

#### ✅ **Migration 5: Alerts Table**
**File**: `supabase/migrations/005_create_alerts_table.sql`

1. Copy all SQL from file
2. Paste into Supabase SQL Editor
3. Click **"Run"**
4. ✅ Should see success message

**This creates**:
- `alerts` table
- Notification system
- Type/severity levels

---

#### ✅ **Migration 6: Reports & Views**
**File**: `supabase/migrations/006_create_reports_and_views.sql`

1. Copy all SQL from file
2. Paste into Supabase SQL Editor
3. Click **"Run"**
4. ✅ Should see success message

**This creates**:
- 7 analytics views
- Dashboard stats functions
- Sales/inventory reports

---

## 🎯 Quick Migration Checklist

Copy this checklist and mark as you go:

```
Migration Progress:
[ ] 001_create_user_roles_table.sql - User profiles & roles
[ ] 002_create_products_table.sql - Products & inventory
[ ] 003_create_sales_table.sql - Sales transactions
[ ] 004_create_purchases_table.sql - Purchase orders
[ ] 005_create_alerts_table.sql - Notifications
[ ] 006_create_reports_and_views.sql - Analytics & reports
```

---

## 🧪 After Running All Migrations

### Step 3: Verify Tables Created

In Supabase SQL Editor, run this query:

```sql
-- Check all tables were created
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;
```

**You should see**:
- alerts
- products
- purchases
- sales
- user_profiles

**Plus these views**:
- category_sales_report
- daily_sales_report
- low_stock_products
- product_performance
- purchase_summary
- sales_summary
- user_sales_performance

---

### Step 4: Test Signup Again! 🎉

1. Go back to: http://localhost:5173/signup
2. Fill in the signup form:
   - Full Name: "Test Admin"
   - Email: "admin@smartstock.com"
   - Password: "Admin123!"
   - Confirm Password: "Admin123!"
3. Click **"Sign Up"**

**Expected Result**:
```
✅ Account created successfully!
→ Redirects to /dashboard
```

---

### Step 5: Make First User an Admin

After successful signup, run this in Supabase SQL Editor:

```sql
-- Set your first user as admin
UPDATE user_profiles 
SET role = 'admin' 
WHERE email = 'admin@smartstock.com';
```

**Verify**:
```sql
-- Check user role
SELECT id, full_name, email, role, created_at 
FROM user_profiles 
WHERE email = 'admin@smartstock.com';
```

Should show: `role: admin` ✅

---

## 📸 Visual Guide - Where to Run SQL

### Finding SQL Editor in Supabase:

1. **Open Supabase Dashboard**
   - Go to: https://supabase.com/dashboard

2. **Select Your Project**
   - Click on: `vouppviavbpaidpzpzqz`

3. **Open SQL Editor**
   - Left sidebar → Click **"SQL Editor"** icon (looks like `</>`)
   - Or direct link: https://supabase.com/dashboard/project/vouppviavbpaidpzpzqz/editor/sql

4. **Create New Query**
   - Click **"New Query"** button (top right)
   - Paste your migration SQL
   - Click **"Run"** or press `Ctrl+Enter`

---

## 🔍 Troubleshooting Migration Errors

### Error: "relation already exists"
**Cause**: Table already created
**Fix**: Skip that migration, it's already done ✅

### Error: "permission denied"
**Cause**: Not using correct role
**Fix**: Make sure you're logged into Supabase dashboard as project owner

### Error: "syntax error"
**Cause**: Incomplete SQL copied
**Fix**: Make sure you copied the ENTIRE file contents, including all triggers and policies

### Error: "function does not exist"
**Cause**: Migrations run out of order
**Fix**: Run migrations in order (001 → 002 → 003 → 004 → 005 → 006)

---

## 🎯 Expected Timeline

- **Each migration**: ~5-10 seconds to run
- **Total time**: ~2-3 minutes for all 6 migrations
- **Then**: Signup will work immediately! ✅

---

## ❓ Alternative: Supabase CLI (Advanced)

If you prefer command line:

### 1. Install Supabase CLI
```powershell
npm install -g supabase
```

### 2. Login to Supabase
```powershell
supabase login
```

### 3. Link Your Project
```powershell
supabase link --project-ref vouppviavbpaidpzpzqz
```

### 4. Run All Migrations
```powershell
supabase db push
```

This will run all migrations automatically!

---

## ✅ Success Indicators

**After migrations, you'll be able to**:
1. ✅ Sign up new users (no more 500 error!)
2. ✅ Login with credentials
3. ✅ See user profiles in database
4. ✅ Access role-based features
5. ✅ All CRUD operations work
6. ✅ Analytics and reports available

---

## 🚨 Critical Note

**DO NOT**:
- ❌ Run migrations more than once
- ❌ Skip migrations or run out of order
- ❌ Edit migration files after running them
- ❌ Run migrations in production without testing

**DO**:
- ✅ Run in order (001 → 006)
- ✅ Verify success after each migration
- ✅ Check for errors in Supabase logs
- ✅ Make first user admin

---

## 📝 Post-Migration Checklist

After ALL migrations complete:

- [ ] All 6 migrations ran successfully
- [ ] Verified 5 tables + 7 views exist
- [ ] Tested signup - works! ✅
- [ ] Tested login - works! ✅
- [ ] Set first user as admin
- [ ] User can access dashboard
- [ ] RLS policies are active

---

**Ready to run migrations?** 

1. Open: https://supabase.com/dashboard/project/vouppviavbpaidpzpzqz/editor/sql
2. Start with file: `001_create_user_roles_table.sql`
3. Let me know when you're done and I'll help test!

**After migrations run, your signup will work perfectly!** 🎉