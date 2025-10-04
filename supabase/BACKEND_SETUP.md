# SmartStock Inventory Management System - Backend Setup Guide

## 📋 Overview
This guide provides complete instructions for setting up and deploying the Supabase backend for SmartStock, including database migrations, Row Level Security policies, triggers, Edge Functions, and frontend integration.

## 🏗️ Architecture
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth with JWT
- **API**: Supabase REST API + Edge Functions
- **Realtime**: PostgreSQL CDC via Supabase Realtime
- **Security**: Row Level Security (RLS) policies

## 📦 Backend Components

### 1. Database Schema
The database consists of 5 core tables:
- `user_profiles` - User information and roles
- `products` - Inventory items
- `sales` - Sales transactions
- `purchases` - Purchase orders
- `alerts` - System notifications

### 2. Views and Functions
- `daily_sales_report` - Aggregated daily sales
- `product_performance` - Product analytics
- `monthly_sales_summary` - Monthly trends
- `category_sales_analysis` - Category-wise analysis
- `top_selling_products` - Best performers
- `inventory_value_report` - Inventory valuation
- `user_activity_summary` - Staff performance

## 🚀 Setup Instructions

### Step 1: Supabase Project Setup

1. **Access Your Supabase Project**
   - URL: https://vouppviavbpaidpzpzqz.supabase.co
   - Dashboard: https://supabase.com/dashboard/project/vouppviavbpaidpzpzqz

2. **Get Your Credentials** (Already configured in the project)
   - Supabase URL: `https://vouppviavbpaidpzpzqz.supabase.co`
   - Anon Key: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (configured)

### Step 2: Run Database Migrations

Execute the migrations in order using the Supabase SQL Editor:

#### Migration 1: User Profiles and Roles
```bash
# Navigate to SQL Editor in Supabase Dashboard
# Copy and paste content from: supabase/migrations/001_create_user_roles_table.sql
```

#### Migration 2: Products Table
```bash
# Copy and paste content from: supabase/migrations/002_create_products_table.sql
```

#### Migration 3: Sales Table
```bash
# Copy and paste content from: supabase/migrations/003_create_sales_table.sql
```

#### Migration 4: Purchases Table
```bash
# Copy and paste content from: supabase/migrations/004_create_purchases_table.sql
```

#### Migration 5: Alerts Table
```bash
# Copy and paste content from: supabase/migrations/005_create_alerts_table.sql
```

#### Migration 6: Reports and Views
```bash
# Copy and paste content from: supabase/migrations/006_create_reports_and_views.sql
```

**Alternative: Use Supabase CLI**
```powershell
# Install Supabase CLI
npm install -g supabase

# Link to your project
supabase link --project-ref vouppviavbpaidpzpzqz

# Run all migrations
supabase db push
```

### Step 3: Deploy Edge Functions

#### Option A: Using Supabase Dashboard
1. Go to Edge Functions in your Supabase Dashboard
2. Create new function for each:
   - `record-sale`
   - `record-purchase`
   - `generate-report`
   - `manage-user`
3. Copy the code from `supabase/functions/[function-name]/index.ts`
4. Deploy each function

#### Option B: Using Supabase CLI
```powershell
# Deploy all Edge Functions
supabase functions deploy record-sale
supabase functions deploy record-purchase
supabase functions deploy generate-report
supabase functions deploy manage-user
```

### Step 4: Configure Authentication

1. **Enable Email Authentication**
   - Go to Authentication > Providers
   - Enable Email provider
   - Configure email templates (optional)

2. **Set Up Auth Policies** (Already included in migrations)
   - RLS policies are automatically applied
   - Role-based access control is configured

### Step 5: Verify Setup

Run these queries in SQL Editor to verify:

```sql
-- Check tables
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';

-- Check views
SELECT table_name 
FROM information_schema.views 
WHERE table_schema = 'public';

-- Check functions
SELECT routine_name 
FROM information_schema.routines 
WHERE routine_schema = 'public' 
AND routine_type = 'FUNCTION';

-- Check RLS policies
SELECT schemaname, tablename, policyname, permissive, roles, cmd 
FROM pg_policies 
WHERE schemaname = 'public';
```

## 🔐 Security Configuration

### Row Level Security (RLS)
All tables have RLS enabled with the following policies:

#### User Profiles
- ✅ Users can read their own profile
- ✅ Users can update their own profile
- ✅ Admins can read all profiles
- ✅ Admins can update all profiles

#### Products
- ✅ All authenticated users can read products
- ✅ Admins and managers can insert/update products
- ✅ Only admins can delete products

#### Sales
- ✅ All authenticated users can read sales
- ✅ All authenticated users can create sales
- ✅ Only admins can update/delete sales

#### Purchases
- ✅ All authenticated users can read purchases
- ✅ Admins and managers can create purchases
- ✅ Only admins can update/delete purchases

#### Alerts
- ✅ All authenticated users can read active alerts
- ✅ System can create alerts
- ✅ Admins and managers can update/dismiss alerts

### Database Triggers
Automatic triggers handle:
- User profile creation on signup
- Updated timestamp updates
- Low stock alerts
- Inventory updates on purchases

## 📊 API Usage

### Authentication

#### Sign Up
```javascript
import { auth } from './src/lib/supabase'

const { data, error } = await auth.signUp(
  'user@example.com',
  'password123',
  'John Doe'
)
```

#### Sign In
```javascript
const { data, error } = await auth.signIn(
  'user@example.com',
  'password123'
)
```

#### Sign Out
```javascript
const { error } = await auth.signOut()
```

### Data Operations

#### Get Products
```javascript
import { supabase } from './src/lib/supabase'

const { data, error } = await supabase
  .from('products')
  .select('*')
  .eq('status', 'active')
  .order('created_at', { ascending: false })
```

#### Create Product
```javascript
const { data, error } = await supabase
  .from('products')
  .insert({
    name: 'Product Name',
    sku: 'SKU001',
    category: 'Electronics',
    price: 99.99,
    cost: 50.00,
    quantity: 100,
    low_stock_threshold: 20,
    status: 'active'
  })
```

#### Update Product
```javascript
const { data, error } = await supabase
  .from('products')
  .update({ quantity: 150 })
  .eq('id', productId)
```

### Edge Functions

#### Record Sale
```javascript
import { edgeFunctions } from './src/lib/supabase'

const { data, error } = await edgeFunctions.recordSale({
  product_id: 'uuid-here',
  quantity: 5,
  unit_price: 99.99,
  customer_name: 'John Doe',
  payment_method: 'cash',
  notes: 'Walk-in customer'
})
```

#### Record Purchase
```javascript
const { data, error } = await edgeFunctions.recordPurchase({
  product_id: 'uuid-here',
  quantity: 100,
  unit_cost: 45.00,
  supplier_name: 'ABC Suppliers',
  payment_method: 'credit',
  status: 'pending',
  expected_delivery: '2024-02-01'
})
```

#### Generate Report
```javascript
const { data, error } = await edgeFunctions.generateReport({
  type: 'dashboard',
  days_back: 30
})
```

#### Manage User (Admin Only)
```javascript
const { data, error } = await edgeFunctions.manageUser({
  action: 'create',
  email: 'staff@example.com',
  password: 'secure123',
  full_name: 'Jane Smith',
  role: 'staff'
})
```

### Realtime Subscriptions

#### Subscribe to Product Changes
```javascript
import { realtime } from './src/lib/supabase'

const subscription = realtime.subscribeToProducts((payload) => {
  console.log('Product change:', payload)
  // Update UI accordingly
})

// Unsubscribe when done
realtime.unsubscribe(subscription)
```

#### Subscribe to Sales
```javascript
const subscription = realtime.subscribeToSales((payload) => {
  console.log('New sale:', payload)
})
```

#### Subscribe to Alerts
```javascript
const subscription = realtime.subscribeToAlerts((payload) => {
  console.log('New alert:', payload)
  // Show notification
})
```

## 🧪 Testing

### Create Test Data

```sql
-- Create admin user (after signup via app)
UPDATE user_profiles 
SET role = 'admin' 
WHERE email = 'admin@smartstock.com';

-- Insert sample products
INSERT INTO products (name, sku, category, price, cost, quantity, low_stock_threshold)
VALUES 
  ('Laptop', 'LAP001', 'Electronics', 1299.99, 800.00, 50, 10),
  ('Mouse', 'MOU001', 'Electronics', 29.99, 15.00, 200, 50),
  ('Keyboard', 'KEY001', 'Electronics', 79.99, 40.00, 150, 30),
  ('Monitor', 'MON001', 'Electronics', 399.99, 250.00, 75, 15),
  ('Desk Chair', 'CHA001', 'Furniture', 249.99, 150.00, 40, 10);

-- Insert sample sale
INSERT INTO sales (product_id, quantity, unit_price, total_price, payment_method, sold_by)
SELECT id, 2, price, price * 2, 'cash', (SELECT id FROM user_profiles LIMIT 1)
FROM products WHERE sku = 'LAP001';
```

### Test Queries

```sql
-- Check inventory status
SELECT * FROM public.get_inventory_status();

-- Get dashboard stats
SELECT * FROM public.get_dashboard_stats(30);

-- View product performance
SELECT * FROM product_performance LIMIT 10;

-- View daily sales
SELECT * FROM daily_sales_report ORDER BY sale_date DESC LIMIT 7;
```

## 🔍 Troubleshooting

### Migration Issues
```sql
-- Check if tables exist
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';

-- Drop all tables (CAUTION: This deletes all data!)
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
GRANT ALL ON SCHEMA public TO postgres;
GRANT ALL ON SCHEMA public TO public;

-- Re-run migrations
```

### RLS Issues
```sql
-- Disable RLS temporarily for testing (NOT recommended for production)
ALTER TABLE products DISABLE ROW LEVEL SECURITY;

-- Re-enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
```

### Edge Function Errors
- Check function logs in Supabase Dashboard
- Verify environment variables are set
- Test with curl or Postman:
```bash
curl -X POST https://vouppviavbpaidpzpzqz.supabase.co/functions/v1/record-sale \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"product_id": "uuid", "quantity": 1}'
```

## 📈 Performance Optimization

### Indexes
All migrations include appropriate indexes for:
- Foreign keys
- Frequently queried columns
- Timestamp fields for reporting

### Views
Pre-computed views reduce query complexity:
- Use `product_performance` for analytics
- Use `daily_sales_report` for trends
- Use `top_selling_products` for dashboards

### Realtime
- Limit subscriptions to necessary tables
- Unsubscribe when components unmount
- Use channel filtering for specific records

## 🚀 Production Checklist

- [ ] All migrations executed successfully
- [ ] Edge Functions deployed and tested
- [ ] RLS policies verified
- [ ] Admin user created and tested
- [ ] Sample data inserted for testing
- [ ] Authentication flow tested (signup, login, logout)
- [ ] API endpoints tested
- [ ] Realtime subscriptions tested
- [ ] Error handling implemented in frontend
- [ ] Environment variables secured
- [ ] Database backups configured
- [ ] Monitoring and alerting set up

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [PostgreSQL Row Level Security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Supabase Realtime](https://supabase.com/docs/guides/realtime)

## 🆘 Support

For issues or questions:
1. Check Supabase Dashboard logs
2. Review migration files for errors
3. Test queries in SQL Editor
4. Check Edge Function logs
5. Verify authentication state

## 📝 Notes

- All timestamps are stored in UTC
- Soft deletes used for users (is_active flag)
- Inventory updates are handled via Edge Functions for data integrity
- Alerts are automatically generated by database triggers
- Reports are generated on-demand via Edge Functions

---

**Database Version**: PostgreSQL 15.x
**Supabase Version**: Latest
**Last Updated**: 2024