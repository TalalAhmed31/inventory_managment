# SmartStock API Reference

## 📖 Overview
Complete API documentation for SmartStock Inventory Management System including authentication, database operations, Edge Functions, and realtime subscriptions.

## 🔑 Authentication API

All API calls require authentication. Include the JWT token in the Authorization header.

### Sign Up
Create a new user account.

```javascript
import { auth } from './src/lib/supabase'

const { data, error } = await auth.signUp(email, password, fullName)
```

**Parameters:**
- `email` (string, required): User's email address
- `password` (string, required): Minimum 6 characters
- `fullName` (string, required): User's full name

**Response:**
```javascript
{
  data: {
    user: { id, email, ... },
    session: { access_token, refresh_token, ... }
  },
  error: null
}
```

### Sign In
Authenticate existing user.

```javascript
const { data, error } = await auth.signIn(email, password)
```

**Parameters:**
- `email` (string, required)
- `password` (string, required)

**Response:**
```javascript
{
  data: {
    user: { id, email, ... },
    session: { access_token, ... }
  },
  error: null
}
```

### Sign Out
End user session.

```javascript
const { error } = await auth.signOut()
```

### Get Current User
Retrieve authenticated user.

```javascript
const { data, error } = await auth.getCurrentUser()
```

### Get Current Session
Retrieve current session.

```javascript
const { data, error } = await auth.getCurrentSession()
```

---

## 👤 User Profiles API

### Get User Profile
```javascript
import { supabase } from './src/lib/supabase'

const { data, error } = await supabase
  .from('user_profiles')
  .select('*')
  .eq('id', userId)
  .single()
```

### Update User Profile
```javascript
const { data, error } = await supabase
  .from('user_profiles')
  .update({
    full_name: 'New Name',
    phone_number: '+1234567890'
  })
  .eq('id', userId)
```

### Get All Users (Admin Only)
```javascript
const { data, error } = await supabase
  .from('user_profiles')
  .select('*')
  .eq('is_active', true)
  .order('created_at', { ascending: false })
```

---

## 📦 Products API

### Get All Products
```javascript
const { data, error } = await supabase
  .from('products')
  .select('*')
  .eq('status', 'active')
  .order('name')
```

### Get Product by ID
```javascript
const { data, error } = await supabase
  .from('products')
  .select('*')
  .eq('id', productId)
  .single()
```

### Search Products
```javascript
const { data, error } = await supabase
  .from('products')
  .select('*')
  .or(`name.ilike.%${searchTerm}%,sku.ilike.%${searchTerm}%`)
```

### Filter by Category
```javascript
const { data, error } = await supabase
  .from('products')
  .select('*')
  .eq('category', 'Electronics')
```

### Get Low Stock Products
```javascript
const { data, error } = await supabase
  .from('products')
  .select('*')
  .lte('quantity', supabase.raw('low_stock_threshold'))
  .eq('status', 'active')
```

### Create Product (Admin/Manager Only)
```javascript
const { data, error } = await supabase
  .from('products')
  .insert({
    name: 'Product Name',
    sku: 'SKU001',
    description: 'Product description',
    category: 'Electronics',
    price: 99.99,
    cost: 50.00,
    quantity: 100,
    low_stock_threshold: 20,
    status: 'active'
  })
  .select()
```

### Update Product (Admin/Manager Only)
```javascript
const { data, error } = await supabase
  .from('products')
  .update({
    price: 109.99,
    quantity: 150
  })
  .eq('id', productId)
  .select()
```

### Delete Product (Admin Only)
```javascript
const { data, error } = await supabase
  .from('products')
  .update({ status: 'discontinued' })
  .eq('id', productId)
```

---

## 🛒 Sales API

### Get All Sales
```javascript
const { data, error } = await supabase
  .from('sales')
  .select(`
    *,
    products:product_id (name, sku, category),
    user_profiles:sold_by (full_name, email)
  `)
  .order('sold_at', { ascending: false })
```

### Get Sales by Date Range
```javascript
const { data, error } = await supabase
  .from('sales')
  .select('*')
  .gte('sold_at', startDate)
  .lte('sold_at', endDate)
```

### Get Sales by Product
```javascript
const { data, error } = await supabase
  .from('sales')
  .select('*')
  .eq('product_id', productId)
  .order('sold_at', { ascending: false })
```

### Create Sale (Use Edge Function)
```javascript
import { edgeFunctions } from './src/lib/supabase'

const { data, error } = await edgeFunctions.recordSale({
  product_id: 'uuid',
  quantity: 5,
  unit_price: 99.99, // Optional, uses product price if not provided
  customer_name: 'John Doe', // Optional
  payment_method: 'cash', // cash, card, mobile, credit
  notes: 'Walk-in customer' // Optional
})
```

**Response:**
```javascript
{
  success: true,
  data: {
    sale: { id, product_id, quantity, total_price, ... },
    new_stock_level: 95
  },
  message: 'Sale recorded successfully'
}
```

---

## 📥 Purchases API

### Get All Purchases
```javascript
const { data, error } = await supabase
  .from('purchases')
  .select(`
    *,
    products:product_id (name, sku),
    user_profiles:purchased_by (full_name)
  `)
  .order('purchased_at', { ascending: false })
```

### Get Purchases by Status
```javascript
const { data, error } = await supabase
  .from('purchases')
  .select('*')
  .eq('status', 'pending') // pending, ordered, in_transit, completed, cancelled
```

### Create Purchase (Use Edge Function)
```javascript
import { edgeFunctions } from './src/lib/supabase'

const { data, error } = await edgeFunctions.recordPurchase({
  product_id: 'uuid',
  quantity: 100,
  unit_cost: 45.00, // Optional, uses product cost if not provided
  supplier_name: 'ABC Suppliers',
  payment_method: 'credit', // cash, card, credit, wire_transfer
  notes: 'Bulk order', // Optional
  expected_delivery: '2024-02-01', // Optional
  status: 'pending' // Optional, defaults to 'pending'
})
```

### Update Purchase Status (Admin/Manager Only)
```javascript
const { data, error } = await supabase
  .from('purchases')
  .update({
    status: 'completed',
    received_at: new Date().toISOString()
  })
  .eq('id', purchaseId)
```

---

## 🚨 Alerts API

### Get Active Alerts
```javascript
const { data, error } = await supabase
  .from('alerts')
  .select('*')
  .eq('status', 'active')
  .order('created_at', { ascending: false })
```

### Get Alerts by Type
```javascript
const { data, error } = await supabase
  .from('alerts')
  .select('*')
  .eq('type', 'low_stock') // low_stock, out_of_stock, restock, system
  .eq('status', 'active')
```

### Get Critical Alerts
```javascript
const { data, error } = await supabase
  .from('alerts')
  .select('*')
  .eq('severity', 'critical') // info, warning, critical
  .eq('status', 'active')
```

### Dismiss Alert (Admin/Manager Only)
```javascript
const { data, error } = await supabase
  .from('alerts')
  .update({
    status: 'dismissed',
    resolved_at: new Date().toISOString()
  })
  .eq('id', alertId)
```

### Resolve Alert (Admin/Manager Only)
```javascript
const { data, error } = await supabase
  .from('alerts')
  .update({
    status: 'resolved',
    resolved_at: new Date().toISOString()
  })
  .eq('id', alertId)
```

---

## 📊 Reports API (Edge Functions)

### Generate Dashboard Report
```javascript
import { edgeFunctions } from './src/lib/supabase'

const { data, error } = await edgeFunctions.generateReport({
  type: 'dashboard',
  days_back: 30 // Optional, defaults to 30
})
```

**Response:**
```javascript
{
  success: true,
  report: {
    type: 'dashboard',
    stats: {
      sales: { total_transactions, total_revenue, avg_transaction_value },
      inventory: { total_products, low_stock_products, ... },
      alerts: { total_alerts, critical_alerts }
    },
    recent_alerts: [...],
    top_products: [...],
    generated_at: '2024-01-15T10:30:00Z'
  }
}
```

### Generate Sales Report
```javascript
const { data, error } = await edgeFunctions.generateReport({
  type: 'sales',
  start_date: '2024-01-01',
  end_date: '2024-01-31',
  category: 'Electronics' // Optional
})
```

### Generate Inventory Report
```javascript
const { data, error } = await edgeFunctions.generateReport({
  type: 'inventory'
})
```

### Generate Product Performance Report
```javascript
const { data, error } = await edgeFunctions.generateReport({
  type: 'product_performance'
})
```

### Generate Category Analysis Report
```javascript
const { data, error } = await edgeFunctions.generateReport({
  type: 'category_analysis'
})
```

---

## 👥 User Management API (Admin Only Edge Function)

### Create User
```javascript
import { edgeFunctions } from './src/lib/supabase'

const { data, error } = await edgeFunctions.manageUser({
  action: 'create',
  email: 'staff@example.com',
  password: 'secure123',
  full_name: 'Jane Smith',
  phone_number: '+1234567890', // Optional
  role: 'staff' // admin, manager, staff
})
```

### Update User
```javascript
const { data, error } = await edgeFunctions.manageUser({
  action: 'update',
  user_id: 'uuid',
  full_name: 'Jane Doe',
  phone_number: '+0987654321',
  email: 'newemail@example.com', // Optional
  password: 'newpassword123' // Optional
})
```

### Update User Role
```javascript
const { data, error } = await edgeFunctions.manageUser({
  action: 'update_role',
  user_id: 'uuid',
  role: 'manager'
})
```

### Deactivate User
```javascript
const { data, error } = await edgeFunctions.manageUser({
  action: 'deactivate',
  user_id: 'uuid'
})
```

### Delete User (Soft Delete)
```javascript
const { data, error } = await edgeFunctions.manageUser({
  action: 'delete',
  user_id: 'uuid'
})
```

---

## 📡 Realtime Subscriptions

### Subscribe to Product Changes
```javascript
import { realtime } from './src/lib/supabase'

const subscription = realtime.subscribeToProducts((payload) => {
  console.log('Change received!', payload)
  
  // payload.eventType: 'INSERT', 'UPDATE', 'DELETE'
  // payload.new: New row data
  // payload.old: Old row data (UPDATE/DELETE)
  
  if (payload.eventType === 'INSERT') {
    console.log('New product:', payload.new)
  } else if (payload.eventType === 'UPDATE') {
    console.log('Updated product:', payload.new)
  } else if (payload.eventType === 'DELETE') {
    console.log('Deleted product:', payload.old)
  }
})

// Cleanup
// realtime.unsubscribe(subscription)
```

### Subscribe to Sales
```javascript
const subscription = realtime.subscribeToSales((payload) => {
  if (payload.eventType === 'INSERT') {
    console.log('New sale recorded:', payload.new)
    // Update dashboard, show notification, etc.
  }
})
```

### Subscribe to Alerts
```javascript
const subscription = realtime.subscribeToAlerts((payload) => {
  if (payload.eventType === 'INSERT' && payload.new.status === 'active') {
    // Show toast notification
    showNotification({
      title: payload.new.type,
      message: payload.new.message,
      severity: payload.new.severity
    })
  }
})
```

### Unsubscribe
```javascript
// Always unsubscribe when component unmounts
useEffect(() => {
  const subscription = realtime.subscribeToProducts(handleChange)
  
  return () => {
    realtime.unsubscribe(subscription)
  }
}, [])
```

---

## 📈 Views and Functions

### Get Inventory Status
```javascript
const { data, error } = await supabase.rpc('get_inventory_status')
```

**Response:**
```javascript
{
  total_products: 245,
  active_products: 230,
  low_stock_products: 15,
  out_of_stock_products: 3,
  total_inventory_value: 125000.00,
  total_retail_value: 198500.00
}
```

### Get Dashboard Stats
```javascript
const { data, error } = await supabase.rpc('get_dashboard_stats', {
  days_back: 30
})
```

### Get Sales Report (Database Function)
```javascript
const { data, error } = await supabase.rpc('get_sales_report', {
  start_date: '2024-01-01',
  end_date: '2024-01-31',
  category_filter: null // or 'Electronics'
})
```

### Query Views Directly

#### Daily Sales Report
```javascript
const { data, error } = await supabase
  .from('daily_sales_report')
  .select('*')
  .order('sale_date', { ascending: false })
  .limit(7)
```

#### Product Performance
```javascript
const { data, error } = await supabase
  .from('product_performance')
  .select('*')
  .order('total_revenue', { ascending: false })
  .limit(20)
```

#### Top Selling Products
```javascript
const { data, error } = await supabase
  .from('top_selling_products')
  .select('*')
  .limit(10)
```

#### Category Sales Analysis
```javascript
const { data, error } = await supabase
  .from('category_sales_analysis')
  .select('*')
  .order('total_revenue', { ascending: false })
```

#### User Activity Summary
```javascript
const { data, error } = await supabase
  .from('user_activity_summary')
  .select('*')
  .order('sales_revenue', { ascending: false })
```

---

## ⚠️ Error Handling

Always handle errors properly:

```javascript
const { data, error } = await supabase
  .from('products')
  .select('*')

if (error) {
  console.error('Error fetching products:', error.message)
  // Show user-friendly error message
  return
}

// Use data
console.log(data)
```

### Common Error Codes

- `PGRST116`: Row not found
- `23505`: Unique constraint violation (duplicate SKU, email, etc.)
- `23503`: Foreign key constraint violation
- `42501`: Insufficient privileges (RLS policy violation)
- `P0001`: Raised exception from trigger or function

---

## 🔒 Security Notes

1. **Never expose service role key in frontend code**
2. **Always use anon key for client-side operations**
3. **RLS policies protect data based on user role**
4. **Edge Functions handle privileged operations**
5. **Validate all user input before database operations**
6. **Use parameterized queries to prevent SQL injection**

---

## 💡 Best Practices

### Pagination
```javascript
const PAGE_SIZE = 20

const { data, error } = await supabase
  .from('products')
  .select('*')
  .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1)
```

### Counting Records
```javascript
const { count, error } = await supabase
  .from('products')
  .select('*', { count: 'exact', head: true })
```

### Batching Inserts
```javascript
const { data, error } = await supabase
  .from('products')
  .insert([
    { name: 'Product 1', ... },
    { name: 'Product 2', ... },
    { name: 'Product 3', ... }
  ])
```

### Using Transactions
For complex operations, use Edge Functions that handle transactions server-side.

---

## 📚 Additional Resources

- [Supabase JS Client Docs](https://supabase.com/docs/reference/javascript)
- [PostgREST API Docs](https://postgrest.org/en/stable/api.html)
- [Supabase RLS Guide](https://supabase.com/docs/guides/auth/row-level-security)

---

Last Updated: 2024