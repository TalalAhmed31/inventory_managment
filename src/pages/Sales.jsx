import { useState } from 'react';
import { Plus, ShoppingCart } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Table from '../components/ui/Table';
import Alert from '../components/ui/Alert';

// Empty initial data - will be populated from Supabase
const availableProducts = [];
const initialSales = [];

export default function Sales() {
  const [sales, setSales] = useState(initialSales);
  const [alert, setAlert] = useState(null);
  
  // Sale form state
  const [saleForm, setSaleForm] = useState({
    productId: '',
    quantity: '',
    customer: '',
  });

  const [selectedProduct, setSelectedProduct] = useState(null);

  // Handle form changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSaleForm(prev => ({ ...prev, [name]: value }));

    // If product changes, update selected product
    if (name === 'productId') {
      const product = availableProducts.find(p => p.id === parseInt(value));
      setSelectedProduct(product || null);
    }
  };

  // Calculate remaining stock
  const getRemainingStock = () => {
    if (!selectedProduct || !saleForm.quantity) return null;
    return selectedProduct.stock - parseInt(saleForm.quantity);
  };

  // Calculate total
  const getTotal = () => {
    if (!selectedProduct || !saleForm.quantity) return 0;
    return (selectedProduct.price * parseInt(saleForm.quantity)).toFixed(2);
  };

  // Handle sale submission
  const handleSubmitSale = (e) => {
    e.preventDefault();

    // Validation
    if (!saleForm.productId || !saleForm.quantity || !saleForm.customer) {
      setAlert({ type: 'error', message: 'Please fill in all fields' });
      return;
    }

    const quantity = parseInt(saleForm.quantity);
    
    if (quantity <= 0) {
      setAlert({ type: 'error', message: 'Quantity must be greater than 0' });
      return;
    }

    if (quantity > selectedProduct.stock) {
      setAlert({ type: 'error', message: 'Insufficient stock available' });
      return;
    }

    // Create new sale record
    const newSale = {
      id: Math.max(...sales.map(s => s.id)) + 1,
      date: new Date().toISOString().split('T')[0],
      product: selectedProduct.name,
      quantity: quantity,
      price: selectedProduct.price,
      total: parseFloat(getTotal()),
      customer: saleForm.customer,
    };

    setSales([newSale, ...sales]);
    setAlert({ type: 'success', message: 'Sale recorded successfully!' });

    // Reset form
    setSaleForm({ productId: '', quantity: '', customer: '' });
    setSelectedProduct(null);
  };

  // Table columns
  const columns = [
    { key: 'date', label: 'Date' },
    { key: 'product', label: 'Product' },
    { key: 'customer', label: 'Customer' },
    { key: 'quantity', label: 'Quantity' },
    { key: 'price', label: 'Unit Price' },
    { key: 'total', label: 'Total' },
  ];

  // Format table data
  const tableData = sales.map(sale => ({
    date: sale.date,
    product: <span className="font-medium">{sale.product}</span>,
    customer: sale.customer,
    quantity: sale.quantity,
    price: <span className="text-gray-600">${sale.price.toFixed(2)}</span>,
    total: <span className="font-bold text-green-600">${sale.total.toFixed(2)}</span>,
  }));

  // Calculate today's stats
  const today = new Date().toISOString().split('T')[0];
  const todaySales = sales.filter(s => s.date === today);
  const todayRevenue = todaySales.reduce((sum, sale) => sum + sale.total, 0);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Sales Entry</h1>
        <p className="text-gray-600 text-sm mt-1">Record new sales and view history</p>
      </div>

      {/* Alert */}
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Today's Sales</p>
              <p className="text-2xl font-bold text-green-800 mt-1">{todaySales.length}</p>
            </div>
            <div className="p-3 bg-green-200 rounded-full">
              <ShoppingCart size={24} className="text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Today's Revenue</p>
              <p className="text-2xl font-bold text-blue-800 mt-1">${todayRevenue.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-blue-200 rounded-full">
              <ShoppingCart size={24} className="text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-600 font-medium">Total Sales</p>
              <p className="text-2xl font-bold text-purple-800 mt-1">{sales.length}</p>
            </div>
            <div className="p-3 bg-purple-200 rounded-full">
              <ShoppingCart size={24} className="text-purple-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Sales Entry Form */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Plus size={20} />
          Record New Sale
        </h2>
        
        <form onSubmit={handleSubmitSale} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Product Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Product *
              </label>
              <select
                name="productId"
                value={saleForm.productId}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Choose a product...</option>
                {availableProducts.map(product => (
                  <option key={product.id} value={product.id}>
                    {product.name} - ${product.price} (Stock: {product.stock})
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity *
              </label>
              <Input
                name="quantity"
                type="number"
                min="1"
                placeholder="Enter quantity"
                value={saleForm.quantity}
                onChange={handleInputChange}
              />
            </div>

            {/* Customer Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Customer Name *
              </label>
              <Input
                name="customer"
                type="text"
                placeholder="Enter customer name"
                value={saleForm.customer}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Sale Summary */}
          {selectedProduct && saleForm.quantity && (
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Unit Price</p>
                  <p className="font-bold text-lg text-gray-800">${selectedProduct.price.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-gray-600">Remaining Stock</p>
                  <p className={`font-bold text-lg ${getRemainingStock() < 10 ? 'text-orange-600' : 'text-gray-800'}`}>
                    {getRemainingStock()}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Total Amount</p>
                  <p className="font-bold text-lg text-green-600">${getTotal()}</p>
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button type="submit" className="w-full md:w-auto">
            Record Sale
          </Button>
        </form>
      </Card>

      {/* Recent Sales Table */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Sales</h2>
        <Table columns={columns} data={tableData} />
      </Card>
    </div>
  );
}
