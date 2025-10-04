# 🚀 SmartStock - Quick Start Guide

## Overview
SmartStock is a complete inventory management system built with React.js and Supabase. This guide will help you get the system up and running in minutes.

## ✅ Prerequisites

- Node.js 18+ and npm installed
- Supabase account and project
- Modern web browser
- Code editor (VS Code recommended)

## 📦 What's Included

### Frontend
- ✅ React 19.1.1 with Vite
- ✅ TailwindCSS 4 for styling
- ✅ React Router for navigation
- ✅ Recharts for data visualization
- ✅ Lucide React for icons
- ✅ 8 Complete pages (Dashboard, Products, Sales, Purchases, Reports, Users, Login, Signup)
- ✅ 6 Reusable UI components
- ✅ Responsive layout with sidebar navigation

### Backend
- ✅ Supabase PostgreSQL database
- ✅ 5 Core tables with relationships
- ✅ Row Level Security (RLS) policies
- ✅ 7 Analytics views
- ✅ 3 Database functions
- ✅ 4 Edge Functions
- ✅ Automated triggers
- ✅ Realtime subscriptions
- ✅ JWT-based authentication

## 🎯 Quick Setup (5 Minutes)

### Step 1: Frontend Setup

The frontend is already configured and ready! Just start the dev server:

```powershell
npm run dev
```

Visit http://localhost:5173 in your browser.

### Step 2: Backend Setup

#### Option A: Automated Setup (Recommended)

1. **Open Supabase Dashboard**
   - Go to https://supabase.com/dashboard/project/vouppviavbpaidpzpzqz
   - Navigate to SQL Editor

2. **Run Migrations**
   - Copy each file from `supabase/migrations/` folder
   - Paste into SQL Editor
   - Run in order (001 → 006)
   - Click "Run" for each migration

3. **Deploy Edge Functions**
   - Navigate to Edge Functions in dashboard
   - Create 4 functions: `record-sale`, `record-purchase`, `generate-report`, `manage-user`
   - Copy code from `supabase/functions/[name]/index.ts`
   - Deploy each function

#### Option B: CLI Setup

```powershell
# Install Supabase CLI
npm install -g supabase

# Link to your project
supabase link --project-ref vouppviavbpaidpzpzqz

# Push all migrations
supabase db push

# Deploy Edge Functions
supabase functions deploy record-sale
supabase functions deploy record-purchase
supabase functions deploy generate-report
supabase functions deploy manage-user
```

### Step 3: Create First User

1. Visit http://localhost:5173/signup
2. Create an account with email and password
3. You'll be automatically logged in

### Step 4: Set Admin Role

Run this in Supabase SQL Editor (replace email):

```sql
UPDATE user_profiles 
SET role = 'admin' 
WHERE email = 'your-email@example.com';
```

### Step 5: Add Sample Data (Optional)

```sql
-- Insert sample products
INSERT INTO products (name, sku, category, price, cost, quantity, low_stock_threshold) VALUES
  ('MacBook Pro', 'TECH-001', 'Electronics', 2499.99, 1800.00, 25, 5),
  ('iPhone 15', 'TECH-002', 'Electronics', 999.99, 700.00, 50, 10),
  ('Wireless Mouse', 'ACC-001', 'Accessories', 29.99, 15.00, 200, 50),
  ('USB-C Cable', 'ACC-002', 'Accessories', 19.99, 8.00, 300, 100),
  ('Office Chair', 'FURN-001', 'Furniture', 299.99, 180.00, 40, 10);
```

## 🎨 Using the Application

### Dashboard
- View key metrics (sales, revenue, inventory status)
- See recent sales and alerts
- Monitor low stock products

### Products Page
- View all products in a table
- Add new products (Admin/Manager)
- Edit product details
- Search and filter
- View stock levels

### Sales Page
- Record new sales
- View sales history
- Filter by date range
- Export sales reports
- Automatic inventory deduction

### Purchases Page
- Create purchase orders
- Track order status (pending → completed)
- View purchase history
- Automatic inventory updates on completion

### Reports Page
- Generate various reports:
  - Daily sales summary
  - Product performance
  - Category analysis
  - Inventory valuation
  - Staff performance
- Download as PDF/Excel
- Custom date ranges

### Users Page (Admin Only)
- Manage staff accounts
- Assign roles (Admin, Manager, Staff)
- View user activity
- Deactivate accounts

## 👥 User Roles

### Admin
- Full access to all features
- Manage users
- Access all reports
- Modify system settings

### Manager
- Manage inventory
- Create purchases
- View reports
- Cannot manage users

### Staff
- Record sales
- View products
- Basic inventory view
- Limited reporting

## 🔐 Authentication Flow

### Sign Up
```javascript
// Users can self-register
// Default role: 'staff'
// Admin must upgrade roles manually
```

### Sign In
```javascript
// Email/password authentication
// JWT tokens stored in localStorage
// Auto-refresh enabled
```

### Protected Routes
```javascript
// Login required for all pages except /login and /signup
// Role-based access control via RLS
```

## 📊 Key Features

### Realtime Updates
- Product changes update immediately
- New sales appear on dashboard
- Alerts shown in real-time
- No page refresh needed

### Automatic Alerts
- Low stock warnings
- Out of stock alerts
- Restock notifications
- System alerts

### Inventory Management
- Automatic stock deduction on sales
- Automatic stock addition on purchase completion
- Prevent overselling
- Track purchase orders

### Reporting
- Pre-built analytics views
- Custom date ranges
- Multiple report types
- Export capabilities

## 🧪 Testing

### Test Sale Transaction
```javascript
// From Frontend
1. Go to Sales page
2. Click "New Sale"
3. Select product, quantity
4. Submit
5. Check inventory updated
6. Verify alert if low stock
```

### Test Purchase Order
```javascript
// From Frontend
1. Go to Purchases page
2. Click "New Purchase"
3. Fill supplier, product, quantity
4. Submit as "pending"
5. Later change status to "completed"
6. Check inventory increased
```

### Test Reports
```javascript
// From Frontend
1. Go to Reports page
2. Select report type
3. Choose date range
4. Generate report
5. View charts and data
6. Export if needed
```

## 🐛 Troubleshooting

### Frontend Issues

**CSS not loading?**
```powershell
npm install
npm run dev
```

**Page not found?**
- Check React Router is working
- Verify all pages imported correctly

**Login not working?**
- Check Supabase credentials in `src/lib/supabase.js`
- Verify email auth enabled in Supabase

### Backend Issues

**Migrations failed?**
- Run migrations in order (001 → 006)
- Check for error messages
- Verify table dependencies

**RLS errors?**
- Ensure user is authenticated
- Check user role in `user_profiles`
- Verify RLS policies applied

**Edge Functions not working?**
- Check function logs in Supabase dashboard
- Verify deployment successful
- Test with correct authorization header

## 📁 Project Structure

```
Pharo_projectt/
├── src/
│   ├── components/
│   │   ├── layout/        # MainLayout, Sidebar, TopNav
│   │   └── ui/            # Reusable components
│   ├── pages/             # All application pages
│   ├── lib/
│   │   └── supabase.js    # Supabase client & helpers
│   ├── App.jsx            # Router configuration
│   └── main.jsx           # Entry point
├── supabase/
│   ├── migrations/        # Database schema
│   ├── functions/         # Edge Functions
│   ├── BACKEND_SETUP.md   # Complete backend guide
│   └── API_REFERENCE.md   # API documentation
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🔄 Development Workflow

### Adding New Feature
1. Create component in `src/components/`
2. Add page in `src/pages/`
3. Update route in `src/App.jsx`
4. Style with TailwindCSS classes

### Adding Database Table
1. Create migration file in `supabase/migrations/`
2. Define table schema
3. Add RLS policies
4. Create triggers if needed
5. Run migration

### Adding Edge Function
1. Create folder in `supabase/functions/`
2. Write `index.ts` with function logic
3. Deploy function
4. Add helper to `src/lib/supabase.js`
5. Use in frontend

## 📈 Performance Tips

- Use views for complex queries
- Implement pagination for large datasets
- Limit realtime subscriptions
- Cache frequently accessed data
- Use indexes (already included)

## 🔐 Security Best Practices

- Never commit service role key
- Use environment variables for production
- Validate all user input
- Test RLS policies thoroughly
- Keep dependencies updated

## 📚 Documentation

- **Backend Setup**: `supabase/BACKEND_SETUP.md`
- **API Reference**: `supabase/API_REFERENCE.md`
- **Supabase Docs**: https://supabase.com/docs
- **React Docs**: https://react.dev
- **TailwindCSS**: https://tailwindcss.com/docs

## 🆘 Getting Help

1. Check documentation in `supabase/` folder
2. Review Supabase dashboard logs
3. Check browser console for errors
4. Test queries in SQL Editor
5. Review Edge Function logs

## ✨ Next Steps

After setup, consider:
- [ ] Customize branding and colors
- [ ] Add more product categories
- [ ] Implement barcode scanning
- [ ] Add invoice generation
- [ ] Set up email notifications
- [ ] Configure automated backups
- [ ] Add multi-location support
- [ ] Implement advanced analytics

## 🎉 You're Ready!

Your SmartStock system is now fully configured and ready to use. Start by:

1. Creating your admin account
2. Adding your products
3. Recording your first sale
4. Exploring the dashboard

Enjoy using SmartStock! 🚀

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Stack**: React + Supabase + TailwindCSS