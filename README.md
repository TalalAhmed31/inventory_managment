# SmartStock: Inventory Management System

A modern, full-stack inventory management system built with React.js, Supabase, and TailwindCSS. Perfect for SMEs, retailers, and warehouses.

![SmartStock Dashboard](https://img.shields.io/badge/Status-Ready%20for%20Production-success)
![React](https://img.shields.io/badge/React-19.1.1-blue)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.14-cyan)

> **🎉 COMPLETE BACKEND IMPLEMENTED!**  
> This system now includes a fully functional Supabase backend with authentication, database schema, RLS policies, Edge Functions, and realtime subscriptions.  
> See [QUICK_START.md](QUICK_START.md) for setup instructions and [supabase/BACKEND_SETUP.md](supabase/BACKEND_SETUP.md) for backend details.

## ✨ Features

### 🔐 Authentication
- **Login & Signup Pages**
  - Email & password validation
  - Role-based authentication (Admin, Manager, Staff)
  - Social login UI (Google, Facebook)
  - Password visibility toggle
  - Remember me functionality

### 📊 Dashboard
- **Quick Stats Cards**
  - Total Products
  - Sales Today with trends
  - Low Stock Alerts
  - Total Orders
- **Interactive Charts**
  - Sales & Purchase trend analysis (Line chart)
  - Stock by category distribution (Bar chart)
- **Smart Widgets**
  - Low stock alerts with reorder levels
  - Recently added products

### 📦 Product Management
- **Product List Table**
  - Sortable and searchable
  - Category filtering
  - Stock status badges (In Stock, Low Stock, Out of Stock)
  - SKU tracking
- **Product Operations**
  - Add new products with modal form
  - Edit existing products
  - Delete products with confirmation
  - Real-time stock status updates

### 💰 Sales Entry
- **Sales Recording**
  - Product dropdown with stock levels
  - Quantity validation
  - Customer name tracking
  - Real-time total calculation
  - Remaining stock preview
- **Sales History**
  - Complete transaction log
  - Date, product, quantity, and revenue tracking
  - Today's sales statistics

### 📥 Purchase Entry
- **Purchase Recording**
  - Product selection with current stock
  - Supplier management
  - Unit cost tracking
  - Purchase date recording
  - Stock level preview after purchase
- **Purchase History**
  - Complete purchase log
  - Supplier tracking
  - Cost analysis

### 📈 Reports
- **Report Types**
  - Sales Report (revenue, profit, units sold)
  - Stock Report (current levels, status)
  - Profit Analysis
  - Purchase Report
- **Filtering Options**
  - Date range selection
  - Category filtering
  - Custom report generation
- **Export Options**
  - PDF Export (stubbed)
  - Excel Export (stubbed)
  - CSV Export (stubbed)

### 👥 User Management (Admin Only)
- **User Table**
  - Name, email, role display
  - User status (Active/Inactive)
  - Join date tracking
- **User Operations**
  - Add new users with role assignment
  - Edit user details and roles
  - Delete users
  - Toggle user status
- **Role Management**
  - Admin
  - Manager
  - Staff

## 🎨 UI/UX Features

- ✅ **Fully Responsive** - Works on desktop, tablet, and mobile
- ✅ **Modern Design** - Clean, gradient cards with shadows
- ✅ **Collapsible Sidebar** - Desktop & mobile optimized
- ✅ **Top Navigation** - Search, notifications, user menu
- ✅ **Modal Forms** - Clean add/edit interfaces
- ✅ **Alert System** - Success, error, warning, info messages
- ✅ **Icon Integration** - Lucide React icons throughout
- ✅ **Color-Coded Stats** - Visual status indicators
- ✅ **Smooth Transitions** - Professional animations

## 🛠️ Tech Stack

- **Frontend Framework:** React 19.1.1
- **Routing:** React Router DOM 7.9.3
- **Styling:** TailwindCSS 4.1.14
- **Charts:** Recharts 3.2.1
- **Icons:** Lucide React 0.544.0
- **Build Tool:** Vite 7.1.9
- **Code Quality:** ESLint

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── MainLayout.jsx       # Main app layout wrapper
│   │   ├── Sidebar.jsx          # Navigation sidebar
│   │   └── TopNav.jsx           # Top navigation bar
│   └── ui/
│       ├── Alert.jsx            # Alert/notification component
│       ├── Button.jsx           # Reusable button component
│       ├── Card.jsx             # Card container component
│       ├── Input.jsx            # Form input component
│       ├── Modal.jsx            # Modal dialog component
│       └── Table.jsx            # Data table component
├── pages/
│   ├── auth/
│   │   ├── Login.jsx            # Login page
│   │   └── Signup.jsx           # Registration page
│   ├── Dashboard.jsx            # Main dashboard
│   ├── Products.jsx             # Product management
│   ├── Sales.jsx                # Sales entry & history
│   ├── Purchases.jsx            # Purchase entry & history
│   ├── Reports.jsx              # Reports & analytics
│   └── Users.jsx                # User management
├── App.jsx                       # Router configuration
├── main.jsx                      # App entry point
└── index.css                     # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Pharo_projectt
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎯 Usage Guide

### Navigation Flow

1. **Start at Login** (`/login`)
   - Enter credentials or sign up
   - Redirects to Dashboard on success

2. **Dashboard** (`/dashboard`)
   - Overview of all key metrics
   - Quick access to low stock items
   - Sales trends and charts

3. **Product Management** (`/products`)
   - View all products
   - Search and filter by category
   - Add/Edit/Delete products

4. **Sales Entry** (`/sales`)
   - Record new sales
   - View sales history
   - Track daily revenue

5. **Purchase Entry** (`/purchases`)
   - Record new purchases
   - Manage suppliers
   - Track spending

6. **Reports** (`/reports`)
   - Generate various reports
   - Apply filters
   - Export data (to be implemented)

7. **User Management** (`/users`)
   - Admin-only access
   - Manage user accounts
   - Assign roles

## 🔌 Backend Integration Ready

All components use mock data and are ready for backend integration:

### API Endpoints to Implement

```javascript
// Authentication
POST /api/auth/login
POST /api/auth/signup
POST /api/auth/logout

// Products
GET    /api/products
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id

// Sales
GET  /api/sales
POST /api/sales

// Purchases
GET  /api/purchases
POST /api/purchases

// Reports
GET /api/reports/sales
GET /api/reports/stock
GET /api/reports/profit

// Users (Admin only)
GET    /api/users
POST   /api/users
PUT    /api/users/:id
DELETE /api/users/:id
```

### Recommended Backend: Supabase

The app is designed to integrate with Supabase:

1. Create a Supabase project
2. Set up database tables
3. Configure authentication
4. Replace mock data with Supabase queries
5. Add Row Level Security (RLS) policies

## 🎨 Customization

### Colors

Update TailwindCSS configuration in `tailwind.config.js` to change the color scheme.

### Logo

Replace the logo in `Sidebar.jsx` and authentication pages.

### Features

Add or remove pages by:
1. Creating new page components in `src/pages/`
2. Adding routes in `src/App.jsx`
3. Adding menu items in `src/components/layout/Sidebar.jsx`

## 📝 Component Examples

### Using the Button Component

```jsx
import Button from './components/ui/Button';

<Button onClick={handleClick}>Primary Button</Button>
<Button variant="secondary">Secondary Button</Button>
<Button variant="danger">Danger Button</Button>
```

### Using the Card Component

```jsx
import Card from './components/ui/Card';

<Card className="custom-class">
  <h2>Card Title</h2>
  <p>Card content...</p>
</Card>
```

### Using the Alert Component

```jsx
import Alert from './components/ui/Alert';

<Alert 
  type="success" 
  message="Operation completed!" 
  onClose={() => setAlert(null)} 
/>
```

## 🐛 Known Issues

- Export functionality (PDF, Excel, CSV) is stubbed and needs backend implementation
- Social login buttons are UI-only
- No actual authentication - redirects are simulated
- All data is stored in component state (resets on refresh)

## 🔮 Future Enhancements

- [ ] Supabase backend integration
- [ ] Real authentication with JWT
- [ ] Data persistence
- [ ] Advanced filtering and sorting
- [ ] Barcode scanning
- [ ] Multi-warehouse support
- [ ] Email notifications
- [ ] Advanced analytics
- [ ] Mobile app (React Native)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

Built with ❤️ by SmartStock Team

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

For support, email support@smartstock.com or create an issue in the repository.

---

**Ready to revolutionize your inventory management! 🚀**

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
