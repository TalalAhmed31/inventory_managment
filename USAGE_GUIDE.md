# SmartStock - Quick Start Guide

## 🎯 Getting Started

### First Run

1. The app starts at the **Login page** (`http://localhost:5173/login`)
2. You can also access the **Signup page** at `http://localhost:5173/signup`
3. After login, you'll be redirected to the **Dashboard**

### Navigation

The app has two main navigation components:

#### Sidebar (Left)
- **Dashboard** - Overview and statistics
- **Products** - Manage inventory
- **Sales** - Record sales transactions
- **Purchases** - Record purchase orders
- **Reports** - View analytics and export data
- **Users** - Manage user accounts (Admin only)

#### Top Navigation Bar
- **Search Bar** - Global search (UI ready)
- **Notifications** - Bell icon with alerts
- **User Menu** - Profile and logout options

## 📱 Pages Overview

### 1. Login Page (`/login`)
**Features:**
- Email and password fields
- Password visibility toggle
- Remember me checkbox
- Forgot password link
- Social login buttons (Google, Facebook)
- Link to signup page

**Mock Login:**
- Any email and password will work
- Successfully redirects to dashboard

---

### 2. Signup Page (`/signup`)
**Features:**
- Full name, email, password fields
- Confirm password validation
- Role selection (Admin, Manager, Staff)
- Terms and conditions checkbox
- Social signup options
- Link to login page

**Validation:**
- All fields are required
- Email format validation
- Password minimum 6 characters
- Passwords must match
- Must agree to terms

---

### 3. Dashboard (`/dashboard`)
**Features:**

**Stats Cards:**
- Total Products: 1,234 (↑12% from last month)
- Sales Today: $8,549 (↑8% from yesterday)
- Low Stock Items: 23 (requires attention)
- Total Orders: 342 (↑18% from last week)

**Charts:**
- Sales & Purchases Trend (Line chart) - 6 months data
- Stock by Category (Bar chart) - Distribution

**Widgets:**
- Low Stock Alerts - Products below reorder level
- Recently Added - Latest 3 products

---

### 4. Products Page (`/products`)
**Features:**

**Product Table:**
- SKU, Name, Category, Price, Stock, Status, Actions
- Color-coded status badges:
  - 🟢 Green: In Stock
  - 🟠 Orange: Low Stock
  - 🔴 Red: Out of Stock

**Filters:**
- Search by name or SKU
- Category filter dropdown (All, Electronics, Cosmetics, Food, Clothing)

**Actions:**
- ➕ Add Product - Opens modal form
- ✏️ Edit - Edit existing product
- 🗑️ Delete - Remove product (with confirmation)

**Add/Edit Form Fields:**
- Product Name *
- SKU *
- Category (dropdown)
- Price *
- Stock Quantity *
- Reorder Level

---

### 5. Sales Page (`/sales`)
**Features:**

**Stats Cards:**
- Today's Sales Count
- Today's Revenue
- Total Sales

**Sales Entry Form:**
- Select Product (dropdown shows stock levels)
- Quantity input (validates against stock)
- Customer Name
- **Sale Preview:**
  - Unit Price
  - Remaining Stock (color-coded if low)
  - Total Amount

**Sales History Table:**
- Date, Product, Customer, Quantity, Unit Price, Total
- Most recent sales on top

**Validation:**
- Cannot sell more than available stock
- All fields required
- Quantity must be > 0

---

### 6. Purchases Page (`/purchases`)
**Features:**

**Stats Cards:**
- Today's Purchases
- Today's Spending
- Total Purchase Value

**Purchase Entry Form:**
- Select Product (shows current stock)
- Supplier Name
- Quantity
- Unit Cost
- Purchase Date

**Purchase Preview:**
- Current Stock
- New Stock Level (after purchase)
- Total Cost

**Purchase History Table:**
- Date, Product, Supplier, Quantity, Unit Cost, Total Cost
- All purchase records

---

### 7. Reports Page (`/reports`)
**Features:**

**Summary Stats:**
- Total Revenue: $77,601.30
- Total Profit: $15,289.55
- Units Sold: 870
- Low Stock Items: 2

**Report Configuration:**
- Report Type (dropdown):
  - Sales Report
  - Stock Report
  - Profit Analysis
  - Purchase Report
- Category Filter (All or specific category)
- Date Range Selection (Start Date - End Date)

**Export Options:**
- 📄 Export to PDF (stubbed)
- 📊 Export to Excel (stubbed)
- 📋 Export to CSV (stubbed)

**Reports Display:**

**Sales Report Shows:**
- Product, Category, Units Sold, Revenue, Profit
- Summary totals at bottom

**Stock Report Shows:**
- Product, Category, Current Stock, Reorder Level, Status
- Color-coded status badges

---

### 8. Users Page (`/users`)
**Features:**

**Stats Cards:**
- Total Users
- Admins Count
- Active Users
- Staff Members

**User Table:**
- Avatar, Name, Email, Role Badge, Status, Joined Date, Actions
- Role badges color-coded:
  - 🟣 Purple: Admin
  - 🔵 Blue: Manager
  - 🟢 Green: Staff

**Filters:**
- Search by name or email
- Role filter (All, Admin, Manager, Staff)

**Actions:**
- ➕ Add User
- ✏️ Edit User
- 🗑️ Delete User
- Toggle Status (Active/Inactive)

**Add/Edit User Form:**
- Full Name *
- Email *
- Role (dropdown)
- Password * (only for new users)

---

## 🎨 UI Elements

### Color Scheme
- **Primary:** Blue (#3B82F6)
- **Success:** Green (#10B981)
- **Warning:** Orange (#F59E0B)
- **Danger:** Red (#EF4444)
- **Purple:** (#8B5CF6)

### Component Library

**Card:**
- White background
- Shadow
- Rounded corners
- Padding

**Button:**
- Primary (Blue)
- Secondary (Gray)
- Danger (Red)

**Alert:**
- Success (Green)
- Error (Red)
- Warning (Orange)
- Info (Blue)

**Modal:**
- Centered overlay
- Close button
- Backdrop dismissal

**Table:**
- Striped rows
- Hover effects
- Responsive

---

## 📱 Responsive Design

### Desktop (≥1024px)
- Full sidebar visible
- Multi-column layouts
- All features visible

### Tablet (768px - 1023px)
- Collapsible sidebar
- 2-column layouts
- Optimized spacing

### Mobile (<768px)
- Hamburger menu
- Single column layouts
- Touch-optimized
- Mobile sidebar overlay

---

## ⌨️ Keyboard Shortcuts

- **Sidebar Toggle:** Click chevron icon (desktop)
- **Hamburger Menu:** Click menu icon (mobile)
- **Close Modal:** Click backdrop or X button
- **Form Submit:** Enter key in forms

---

## 🔄 Data Flow

### Current Implementation (Frontend Only)
- All data stored in component state
- Mock data for demonstration
- No persistence (resets on refresh)

### Ready for Backend Integration
- Replace useState with API calls
- Use Supabase or any REST API
- Add authentication tokens
- Implement data persistence

---

## 🎯 Best Practices

### Product Management
1. Always set reorder levels
2. Use meaningful SKUs
3. Keep accurate stock counts
4. Regular inventory audits

### Sales Process
1. Check stock before recording sale
2. Verify customer information
3. Record all transactions promptly
4. Monitor daily revenue

### Purchase Process
1. Record purchases immediately
2. Track supplier relationships
3. Monitor spending trends
4. Update stock levels accurately

### User Management
1. Assign appropriate roles
2. Regular access reviews
3. Deactivate unused accounts
4. Strong password policy

---

## 🐛 Troubleshooting

### Page Not Loading
- Check if dev server is running: `npm run dev`
- Verify port 5173 is available
- Clear browser cache

### Form Not Submitting
- Check all required fields (*)
- Verify validation rules
- Check console for errors

### Modal Not Closing
- Click backdrop
- Click X button
- Press Escape key (if implemented)

### Sidebar Not Showing
- Check screen size
- Click hamburger menu on mobile
- Check browser console for errors

---

## 💡 Tips & Tricks

1. **Quick Navigation:** Use sidebar for fast page switching
2. **Search Everything:** Use top search bar (when implemented)
3. **Bulk Operations:** Select multiple items (future feature)
4. **Keyboard Navigation:** Tab through forms for speed
5. **Mobile Friendly:** Works great on tablets and phones
6. **Dark Mode Ready:** Easy to implement with TailwindCSS

---

## 🚀 Next Steps

1. **Integrate Backend:**
   - Connect to Supabase
   - Implement authentication
   - Add data persistence

2. **Add Features:**
   - Barcode scanning
   - Email notifications
   - Advanced reports
   - Multi-warehouse

3. **Enhance UI:**
   - Dark mode
   - Customizable themes
   - More chart types
   - Advanced filters

4. **Optimize:**
   - Add loading states
   - Implement caching
   - Optimize images
   - Add PWA support

---

## 📞 Need Help?

- Check the main README.md
- Review component documentation
- Test with mock data first
- Check browser console for errors

**Happy Inventory Managing! 📦✨**