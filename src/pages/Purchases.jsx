import { useState } from 'react';
import { Plus, TrendingUp } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Table from '../components/ui/Table';
import Alert from '../components/ui/Alert';

// Empty initial data - will be populated from Supabase
const availableProducts = [];
const initialPurchases = [];

export default function Purchases() {
  const [purchases, setPurchases] = useState(initialPurchases);
  const [alert, setAlert] = useState(null);
  
  // Purchase form state
  const [purchaseForm, setPurchaseForm] = useState({
    productId: '',
    supplier: '',
    quantity: '',
    unitCost: '',
    date: new Date().toISOString().split('T')[0],
  });

  const [selectedProduct, setSelectedProduct] = useState(null);

  // Handle form changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPurchaseForm(prev => ({ ...prev, [name]: value }));

    // If product changes, update selected product
    if (name === 'productId') {
      const product = availableProducts.find(p => p.id === parseInt(value));
      setSelectedProduct(product || null);
    }
  };

  // Calculate new stock level
  const getNewStock = () => {
    if (!selectedProduct || !purchaseForm.quantity) return null;
    return selectedProduct.currentStock + parseInt(purchaseForm.quantity);
  };

  // Calculate total cost
  const getTotalCost = () => {
    if (!purchaseForm.quantity || !purchaseForm.unitCost) return 0;
    return (parseFloat(purchaseForm.unitCost) * parseInt(purchaseForm.quantity)).toFixed(2);
  };

  // Handle purchase submission
  const handleSubmitPurchase = (e) => {
    e.preventDefault();

    // Validation
    if (!purchaseForm.productId || !purchaseForm.supplier || !purchaseForm.quantity || !purchaseForm.unitCost || !purchaseForm.date) {
      setAlert({ type: 'error', message: 'Please fill in all fields' });
      return;
    }

    const quantity = parseInt(purchaseForm.quantity);
    const unitCost = parseFloat(purchaseForm.unitCost);
    
    if (quantity <= 0) {
      setAlert({ type: 'error', message: 'Quantity must be greater than 0' });
      return;
    }

    if (unitCost <= 0) {
      setAlert({ type: 'error', message: 'Unit cost must be greater than 0' });
      return;
    }

    // Create new purchase record
    const newPurchase = {
      id: Math.max(...purchases.map(p => p.id)) + 1,
      date: purchaseForm.date,
      product: selectedProduct.name,
      supplier: purchaseForm.supplier,
      quantity: quantity,
      unitCost: unitCost,
      total: parseFloat(getTotalCost()),
    };

    setPurchases([newPurchase, ...purchases]);
    setAlert({ type: 'success', message: 'Purchase recorded successfully!' });

    // Reset form
    setPurchaseForm({
      productId: '',
      supplier: '',
      quantity: '',
      unitCost: '',
      date: new Date().toISOString().split('T')[0],
    });
    setSelectedProduct(null);
  };

  // Table columns
  const columns = [
    { key: 'date', label: 'Date' },
    { key: 'product', label: 'Product' },
    { key: 'supplier', label: 'Supplier' },
    { key: 'quantity', label: 'Quantity' },
    { key: 'unitCost', label: 'Unit Cost' },
    { key: 'total', label: 'Total Cost' },
  ];

  // Format table data
  const tableData = purchases.map(purchase => ({
    date: purchase.date,
    product: <span className="font-medium">{purchase.product}</span>,
    supplier: purchase.supplier,
    quantity: purchase.quantity,
    unitCost: <span className="text-gray-600">${purchase.unitCost.toFixed(2)}</span>,
    total: <span className="font-bold text-blue-600">${purchase.total.toFixed(2)}</span>,
  }));

  // Calculate stats
  const today = new Date().toISOString().split('T')[0];
  const todayPurchases = purchases.filter(p => p.date === today);
  const todayTotal = todayPurchases.reduce((sum, purchase) => sum + purchase.total, 0);
  const totalPurchaseValue = purchases.reduce((sum, purchase) => sum + purchase.total, 0);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Purchase Entry</h1>
        <p className="text-gray-600 text-sm mt-1">Record new purchases and manage stock replenishment</p>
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
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Today's Purchases</p>
              <p className="text-2xl font-bold text-blue-800 mt-1">{todayPurchases.length}</p>
            </div>
            <div className="p-3 bg-blue-200 rounded-full">
              <TrendingUp size={24} className="text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-600 font-medium">Today's Spending</p>
              <p className="text-2xl font-bold text-purple-800 mt-1">${todayTotal.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-purple-200 rounded-full">
              <TrendingUp size={24} className="text-purple-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Total Purchase Value</p>
              <p className="text-2xl font-bold text-green-800 mt-1">${totalPurchaseValue.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-green-200 rounded-full">
              <TrendingUp size={24} className="text-green-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Purchase Entry Form */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Plus size={20} />
          Record New Purchase
        </h2>
        
        <form onSubmit={handleSubmitPurchase} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Product Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Product *
              </label>
              <select
                name="productId"
                value={purchaseForm.productId}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Choose a product...</option>
                {availableProducts.map(product => (
                  <option key={product.id} value={product.id}>
                    {product.name} (Current Stock: {product.currentStock})
                  </option>
                ))}
              </select>
            </div>

            {/* Supplier Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Supplier Name *
              </label>
              <Input
                name="supplier"
                type="text"
                placeholder="Enter supplier name"
                value={purchaseForm.supplier}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                value={purchaseForm.quantity}
                onChange={handleInputChange}
              />
            </div>

            {/* Unit Cost */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Unit Cost *
              </label>
              <Input
                name="unitCost"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0.00"
                value={purchaseForm.unitCost}
                onChange={handleInputChange}
              />
            </div>

            {/* Purchase Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Purchase Date *
              </label>
              <Input
                name="date"
                type="date"
                value={purchaseForm.date}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Purchase Summary */}
          {selectedProduct && purchaseForm.quantity && purchaseForm.unitCost && (
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Current Stock</p>
                  <p className="font-bold text-lg text-gray-800">{selectedProduct.currentStock}</p>
                </div>
                <div>
                  <p className="text-gray-600">New Stock Level</p>
                  <p className="font-bold text-lg text-green-600">{getNewStock()}</p>
                </div>
                <div>
                  <p className="text-gray-600">Total Cost</p>
                  <p className="font-bold text-lg text-blue-600">${getTotalCost()}</p>
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button type="submit" className="w-full md:w-auto">
            Record Purchase
          </Button>
        </form>
      </Card>

      {/* Purchase History Table */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Purchase History</h2>
        <Table columns={columns} data={tableData} />
      </Card>
    </div>
  );
}
