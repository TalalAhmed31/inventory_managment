# SmartStock - Component API Reference

Complete reference for all reusable UI components in the SmartStock application.

---

## 📦 Layout Components

### `MainLayout`

**Location:** `src/components/layout/MainLayout.jsx`

**Description:** Main application layout wrapper that includes sidebar, top navigation, and page content area.

**Usage:**
```jsx
import MainLayout from './components/layout/MainLayout';
import { Outlet } from 'react-router-dom';

<Route path="/" element={<MainLayout />}>
  <Route path="dashboard" element={<Dashboard />} />
</Route>
```

**Features:**
- Includes Sidebar
- Includes TopNav
- Uses React Router's `Outlet` for page content
- Responsive flex layout
- Scrollable content area

---

### `Sidebar`

**Location:** `src/components/layout/Sidebar.jsx`

**Description:** Navigation sidebar with collapsible functionality and mobile support.

**Features:**
- Desktop collapsible sidebar
- Mobile slide-out menu
- Active route highlighting
- Menu items with icons
- Logo and app name
- Version footer

**Menu Items:**
- Dashboard
- Products
- Sales
- Purchases
- Reports
- Users

**States:**
- `isCollapsed` - Desktop collapse state
- `isMobileOpen` - Mobile menu visibility

**Responsive:**
- Desktop: Fixed sidebar (w-64 or w-20)
- Mobile: Overlay menu with backdrop

---

### `TopNav`

**Location:** `src/components/layout/TopNav.jsx`

**Description:** Top navigation bar with search, notifications, and user menu.

**Features:**
- Global search input
- Notifications dropdown with badge
- User profile menu
- Responsive design

**Components:**
- Search bar (left side)
- Notification bell (right side)
- User avatar and menu (right side)

**Dropdowns:**
- Notifications: Shows recent alerts
- User Menu: Profile, Settings, Logout

---

## 🎨 UI Components

### `Card`

**Location:** `src/components/ui/Card.jsx`

**Description:** Container component for content sections.

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | - | Card content |
| `className` | string | '' | Additional CSS classes |

**Usage:**
```jsx
import Card from './components/ui/Card';

<Card className="custom-class">
  <h2>Card Title</h2>
  <p>Card content goes here</p>
</Card>
```

**Styles:**
- White background
- Rounded corners (rounded-lg)
- Shadow (shadow-md)
- Padding (p-6)

---

### `Button`

**Location:** `src/components/ui/Button.jsx`

**Description:** Reusable button component with multiple variants.

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | - | Button text/content |
| `onClick` | function | - | Click handler |
| `type` | string | 'button' | HTML button type |
| `variant` | string | 'primary' | Button style variant |
| `className` | string | '' | Additional CSS classes |
| `disabled` | boolean | false | Disabled state |

**Variants:**
- `primary` - Blue background (main actions)
- `secondary` - Gray background (secondary actions)
- `danger` - Red background (destructive actions)

**Usage:**
```jsx
import Button from './components/ui/Button';

// Primary button
<Button onClick={handleClick}>
  Save Changes
</Button>

// Secondary button
<Button variant="secondary" onClick={handleCancel}>
  Cancel
</Button>

// Danger button
<Button variant="danger" onClick={handleDelete}>
  Delete
</Button>

// Disabled button
<Button disabled>
  Processing...
</Button>
```

**Features:**
- Hover effects
- Focus ring
- Disabled state styling
- Smooth transitions

---

### `Input`

**Location:** `src/components/ui/Input.jsx`

**Description:** Form input component with optional icon.

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | string | 'text' | Input type (text, email, password, number, date, etc.) |
| `placeholder` | string | - | Placeholder text |
| `value` | string/number | - | Input value |
| `onChange` | function | - | Change handler |
| `name` | string | - | Input name attribute |
| `id` | string | - | Input id attribute |
| `icon` | Component | - | Lucide icon component |
| `className` | string | '' | Additional CSS classes |

**Usage:**
```jsx
import Input from './components/ui/Input';
import { Mail, Lock, Search } from 'lucide-react';

// Text input with icon
<Input
  type="text"
  name="email"
  placeholder="Enter email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  icon={Mail}
/>

// Password input
<Input
  type="password"
  name="password"
  placeholder="Enter password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  icon={Lock}
/>

// Number input
<Input
  type="number"
  name="quantity"
  placeholder="Enter quantity"
  value={quantity}
  onChange={(e) => setQuantity(e.target.value)}
/>

// Date input
<Input
  type="date"
  name="date"
  value={date}
  onChange={(e) => setDate(e.target.value)}
/>
```

**Features:**
- Icon support (left-aligned)
- Focus ring
- Border on focus
- Responsive design
- All HTML input attributes supported

---

### `Modal`

**Location:** `src/components/ui/Modal.jsx`

**Description:** Modal dialog component with backdrop.

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isOpen` | boolean | - | Modal visibility |
| `onClose` | function | - | Close handler |
| `title` | string | - | Modal title |
| `children` | ReactNode | - | Modal content |

**Usage:**
```jsx
import Modal from './components/ui/Modal';
import { useState } from 'react';

const [isModalOpen, setIsModalOpen] = useState(false);

<Modal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  title="Add New Product"
>
  <form>
    {/* Form fields here */}
  </form>
</Modal>
```

**Features:**
- Dark backdrop overlay
- Click backdrop to close
- Close button (X icon)
- Centered on screen
- Fixed positioning
- Scroll when content overflows
- Animation/transition support

**Best Practices:**
- Use for forms
- Use for confirmations
- Keep content concise
- Provide clear close actions

---

### `Table`

**Location:** `src/components/ui/Table.jsx`

**Description:** Data table component for displaying tabular data.

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columns` | array | - | Column definitions |
| `data` | array | - | Table data rows |

**Column Object:**
```javascript
{
  key: 'columnKey',    // Matches data object key
  label: 'Column Name' // Display name
}
```

**Data Object:**
```javascript
{
  columnKey: 'value' or <JSX element>
}
```

**Usage:**
```jsx
import Table from './components/ui/Table';

const columns = [
  { key: 'name', label: 'Product Name' },
  { key: 'price', label: 'Price' },
  { key: 'stock', label: 'Stock' },
  { key: 'actions', label: 'Actions' },
];

const data = [
  {
    name: 'Laptop',
    price: <span className="text-green-600">$1299.99</span>,
    stock: 45,
    actions: (
      <button>Edit</button>
    ),
  },
  // More rows...
];

<Table columns={columns} data={data} />
```

**Features:**
- Responsive (horizontal scroll on mobile)
- Hover row effects
- Striped rows (divide-y)
- Header styling
- Supports JSX in cells
- Uppercase headers

**Styling Tips:**
- Use colored text for prices
- Use badges for status
- Use buttons/icons for actions
- Keep cell content concise

---

### `Alert`

**Location:** `src/components/ui/Alert.jsx`

**Description:** Alert/notification component with multiple types.

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | string | 'info' | Alert type |
| `message` | string | - | Alert message |
| `onClose` | function | - | Close handler (optional) |
| `className` | string | '' | Additional CSS classes |

**Types:**
- `success` - Green (operation successful)
- `error` - Red (operation failed)
- `warning` - Orange (caution needed)
- `info` - Blue (informational)

**Usage:**
```jsx
import Alert from './components/ui/Alert';
import { useState } from 'react';

const [alert, setAlert] = useState(null);

// Show alert
setAlert({ 
  type: 'success', 
  message: 'Product added successfully!' 
});

// Render alert
{alert && (
  <Alert
    type={alert.type}
    message={alert.message}
    onClose={() => setAlert(null)}
  />
)}
```

**Features:**
- Auto icon based on type
- Dismissible (optional)
- Color-coded
- Border and background
- Rounded corners
- Icon + text layout

**Icons:**
- Success: CheckCircle ✓
- Error: AlertCircle ⚠
- Warning: AlertCircle ⚠
- Info: Info ℹ

**Best Practices:**
- Show after user actions
- Auto-dismiss after timeout (implement in parent)
- Clear, concise messages
- Use appropriate type

---

## 🎯 Common Patterns

### Form with Modal

```jsx
import { useState } from 'react';
import Modal from './components/ui/Modal';
import Input from './components/ui/Input';
import Button from './components/ui/Button';
import Alert from './components/ui/Alert';

function MyComponent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [alert, setAlert] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email) {
      setAlert({ 
        type: 'error', 
        message: 'All fields required' 
      });
      return;
    }

    // Save data...
    setAlert({ 
      type: 'success', 
      message: 'Saved successfully!' 
    });
    setIsModalOpen(false);
  };

  return (
    <>
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      <Button onClick={() => setIsModalOpen(true)}>
        Add New
      </Button>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Item"
      >
        <form onSubmit={handleSubmit}>
          <Input
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({
              ...prev,
              name: e.target.value
            }))}
          />
          
          <Input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData(prev => ({
              ...prev,
              email: e.target.value
            }))}
          />

          <Button type="submit">Save</Button>
        </form>
      </Modal>
    </>
  );
}
```

---

### Card with Stats

```jsx
import Card from './components/ui/Card';
import { TrendingUp } from 'lucide-react';

<Card className="bg-gradient-to-br from-green-50 to-green-100">
  <div className="flex items-center justify-between">
    <div>
      <p className="text-sm text-green-600 font-medium">
        Total Sales
      </p>
      <p className="text-3xl font-bold text-green-800 mt-2">
        $12,543
      </p>
      <p className="text-xs text-green-600 mt-1">
        ↑ 12% from last month
      </p>
    </div>
    <div className="p-4 bg-green-200 rounded-full">
      <TrendingUp size={28} className="text-green-600" />
    </div>
  </div>
</Card>
```

---

### Table with Actions

```jsx
import Table from './components/ui/Table';
import { Edit2, Trash2 } from 'lucide-react';

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'actions', label: 'Actions' },
];

const data = users.map(user => ({
  name: <span className="font-medium">{user.name}</span>,
  email: user.email,
  actions: (
    <div className="flex gap-2">
      <button
        onClick={() => handleEdit(user)}
        className="p-1 text-blue-600 hover:bg-blue-50 rounded"
      >
        <Edit2 size={16} />
      </button>
      <button
        onClick={() => handleDelete(user.id)}
        className="p-1 text-red-600 hover:bg-red-50 rounded"
      >
        <Trash2 size={16} />
      </button>
    </div>
  ),
}));

<Table columns={columns} data={data} />
```

---

## 📚 Additional Resources

### Icons
- All icons from **Lucide React**
- Browse icons: https://lucide.dev/icons
- Import: `import { IconName } from 'lucide-react';`

### Styling
- **TailwindCSS** utility classes
- Docs: https://tailwindcss.com/docs
- Custom classes in component files

### Routing
- **React Router v6**
- Docs: https://reactrouter.com
- Navigation in `App.jsx`

---

## 🔧 Customization

### Adding New Button Variant

```jsx
// In Button.jsx
const variants = {
  primary: '...',
  secondary: '...',
  danger: '...',
  success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500',
};
```

### Custom Card Styles

```jsx
<Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
  {/* Content */}
</Card>
```

### Custom Input Styling

```jsx
<Input
  className="border-2 border-blue-300 bg-blue-50"
  placeholder="Custom styled input"
/>
```

---

## ✅ Component Checklist

When creating new components:
- [ ] Props properly typed/documented
- [ ] Default values provided
- [ ] Responsive design
- [ ] Accessible (aria labels, keyboard nav)
- [ ] Consistent with design system
- [ ] Reusable and flexible
- [ ] Examples in documentation

---

**Happy Coding! 🚀**