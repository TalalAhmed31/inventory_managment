import { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Filter } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import Table from '../components/ui/Table';
import Alert from '../components/ui/Alert';

// Empty initial data - will be populated from Supabase
const initialProducts = [];

const categories = ['All', 'Electronics', 'Cosmetics', 'Food', 'Clothing'];

export default function Products() {
  const [products, setProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [alert, setAlert] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: 'Electronics',
    price: '',
    stock: '',
    reorderLevel: '',
  });

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Open modal for adding new product
  const handleAddProduct = () => {
    setEditingProduct(null);
    setFormData({ name: '', sku: '', category: 'Electronics', price: '', stock: '', reorderLevel: '' });
    setIsModalOpen(true);
  };

  // Open modal for editing product
  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setFormData(product);
    setIsModalOpen(true);
  };

  // Save product (add or update)
  const handleSaveProduct = () => {
    // Validation
    if (!formData.name || !formData.sku || !formData.price || !formData.stock) {
      setAlert({ type: 'error', message: 'Please fill in all required fields' });
      return;
    }

    if (editingProduct) {
      // Update existing product
      setProducts(products.map(p => 
        p.id === editingProduct.id ? { ...formData, id: p.id } : p
      ));
      setAlert({ type: 'success', message: 'Product updated successfully!' });
    } else {
      // Add new product
      const newProduct = {
        ...formData,
        id: Math.max(...products.map(p => p.id)) + 1,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        reorderLevel: parseInt(formData.reorderLevel),
      };
      setProducts([...products, newProduct]);
      setAlert({ type: 'success', message: 'Product added successfully!' });
    }

    setIsModalOpen(false);
  };

  // Delete product
  const handleDeleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== productId));
      setAlert({ type: 'success', message: 'Product deleted successfully!' });
    }
  };

  // Get stock status badge
  const getStockBadge = (stock, reorderLevel) => {
    if (stock === 0) return <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">Out of Stock</span>;
    if (stock <= reorderLevel) return <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-medium">Low Stock</span>;
    return <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">In Stock</span>;
  };

  // Table columns
  const columns = [
    { key: 'sku', label: 'SKU' },
    { key: 'name', label: 'Product Name' },
    { key: 'category', label: 'Category' },
    { key: 'price', label: 'Price' },
    { key: 'stock', label: 'Stock' },
    { key: 'status', label: 'Status' },
    { key: 'actions', label: 'Actions' },
  ];

  // Format table data
  const tableData = filteredProducts.map(product => ({
    sku: <span className="font-mono text-sm">{product.sku}</span>,
    name: <span className="font-medium">{product.name}</span>,
    category: product.category,
    price: <span className="font-semibold text-green-600">${product.price.toFixed(2)}</span>,
    stock: <span className="font-medium">{product.stock}</span>,
    status: getStockBadge(product.stock, product.reorderLevel),
    actions: (
      <div className="flex gap-2">
        <button
          onClick={() => handleEditProduct(product)}
          className="p-1 text-blue-600 hover:bg-blue-50 rounded"
          title="Edit product"
        >
          <Edit2 size={16} />
        </button>
        <button
          onClick={() => handleDeleteProduct(product.id)}
          className="p-1 text-red-600 hover:bg-red-50 rounded"
          title="Delete product"
        >
          <Trash2 size={16} />
        </button>
      </div>
    ),
  }));

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Product Management</h1>
          <p className="text-gray-600 text-sm mt-1">Manage your inventory and products</p>
        </div>
        <Button onClick={handleAddProduct} className="flex items-center gap-2">
          <Plus size={18} />
          Add Product
        </Button>
      </div>

      {/* Alert */}
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              icon={Search}
              placeholder="Search by name or SKU..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Filter className="text-gray-400 mt-2" size={20} />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Products Table */}
      <Card>
        <Table columns={columns} data={tableData} />
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No products found matching your criteria
          </div>
        )}
      </Card>

      {/* Add/Edit Product Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
              <Input
                name="name"
                placeholder="Enter product name"
                value={formData.name}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">SKU *</label>
              <Input
                name="sku"
                placeholder="Enter SKU"
                value={formData.sku}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Electronics">Electronics</option>
              <option value="Cosmetics">Cosmetics</option>
              <option value="Food">Food</option>
              <option value="Clothing">Clothing</option>
            </select>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price *</label>
              <Input
                name="price"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.price}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Stock *</label>
              <Input
                name="stock"
                type="number"
                placeholder="0"
                value={formData.stock}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reorder Level</label>
              <Input
                name="reorderLevel"
                type="number"
                placeholder="0"
                value={formData.reorderLevel}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={handleSaveProduct} className="flex-1">
              {editingProduct ? 'Update Product' : 'Add Product'}
            </Button>
            <Button
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
