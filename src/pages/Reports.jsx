import { useState } from 'react';
import { FileText, Download, Filter, Calendar } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Table from '../components/ui/Table';

// Empty initial data - will be populated from Supabase
const salesReportData = [];
const stockReportData = [];

export default function Reports() {
  const [reportType, setReportType] = useState('sales');
  const [dateRange, setDateRange] = useState({
    startDate: '2024-01-01',
    endDate: '2024-10-04',
  });
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Filter data based on category
  const getFilteredData = (data) => {
    if (categoryFilter === 'All') return data;
    return data.filter(item => item.category === categoryFilter);
  };

  // Sales Report Columns
  const salesColumns = [
    { key: 'product', label: 'Product' },
    { key: 'category', label: 'Category' },
    { key: 'unitsSold', label: 'Units Sold' },
    { key: 'revenue', label: 'Revenue' },
    { key: 'profit', label: 'Profit' },
  ];

  // Stock Report Columns
  const stockColumns = [
    { key: 'product', label: 'Product' },
    { key: 'category', label: 'Category' },
    { key: 'currentStock', label: 'Current Stock' },
    { key: 'reorderLevel', label: 'Reorder Level' },
    { key: 'status', label: 'Status' },
  ];

  // Format Sales Table Data
  const salesTableData = getFilteredData(salesReportData).map(item => ({
    product: <span className="font-medium">{item.product}</span>,
    category: item.category,
    unitsSold: <span className="font-semibold">{item.unitsSold}</span>,
    revenue: <span className="font-bold text-green-600">${item.revenue.toFixed(2)}</span>,
    profit: <span className="font-bold text-blue-600">${item.profit.toFixed(2)}</span>,
  }));

  // Format Stock Table Data
  const stockTableData = getFilteredData(stockReportData).map(item => ({
    product: <span className="font-medium">{item.product}</span>,
    category: item.category,
    currentStock: <span className="font-semibold">{item.currentStock}</span>,
    reorderLevel: item.reorderLevel,
    status: (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        item.status === 'Low' 
          ? 'bg-orange-100 text-orange-800' 
          : 'bg-green-100 text-green-800'
      }`}>
        {item.status}
      </span>
    ),
  }));

  // Calculate summary stats
  const totalRevenue = salesReportData.reduce((sum, item) => sum + item.revenue, 0);
  const totalProfit = salesReportData.reduce((sum, item) => sum + item.profit, 0);
  const totalUnitsSold = salesReportData.reduce((sum, item) => sum + item.unitsSold, 0);
  const lowStockCount = stockReportData.filter(item => item.status === 'Low').length;

  // Handle export
  const handleExport = (format) => {
    alert(`Exporting ${reportType} report as ${format}... (Feature to be implemented with backend)`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Reports</h1>
        <p className="text-gray-600 text-sm mt-1">Generate and export detailed business reports</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Total Revenue</p>
              <p className="text-2xl font-bold text-green-800 mt-1">${totalRevenue.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-green-200 rounded-full">
              <FileText size={24} className="text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Total Profit</p>
              <p className="text-2xl font-bold text-blue-800 mt-1">${totalProfit.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-blue-200 rounded-full">
              <FileText size={24} className="text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-600 font-medium">Units Sold</p>
              <p className="text-2xl font-bold text-purple-800 mt-1">{totalUnitsSold}</p>
            </div>
            <div className="p-3 bg-purple-200 rounded-full">
              <FileText size={24} className="text-purple-600" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-orange-600 font-medium">Low Stock Items</p>
              <p className="text-2xl font-bold text-orange-800 mt-1">{lowStockCount}</p>
            </div>
            <div className="p-3 bg-orange-200 rounded-full">
              <FileText size={24} className="text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters and Export */}
      <Card>
        <div className="space-y-4">
          {/* Report Type Selection */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Report Type
              </label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="sales">Sales Report</option>
                <option value="stock">Stock Report</option>
                <option value="profit">Profit Analysis</option>
                <option value="purchase">Purchase Report</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category Filter
              </label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Cosmetics">Cosmetics</option>
                <option value="Food">Food</option>
                <option value="Clothing">Clothing</option>
              </select>
            </div>
          </div>

          {/* Date Range */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <Input
                type="date"
                value={dateRange.startDate}
                onChange={(e) => setDateRange(prev => ({ ...prev, startDate: e.target.value }))}
                icon={Calendar}
              />
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Date
              </label>
              <Input
                type="date"
                value={dateRange.endDate}
                onChange={(e) => setDateRange(prev => ({ ...prev, endDate: e.target.value }))}
                icon={Calendar}
              />
            </div>
          </div>

          {/* Export Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              onClick={() => handleExport('PDF')}
              className="flex items-center gap-2"
            >
              <Download size={18} />
              Export to PDF
            </Button>
            <Button
              variant="secondary"
              onClick={() => handleExport('Excel')}
              className="flex items-center gap-2"
            >
              <Download size={18} />
              Export to Excel
            </Button>
            <Button
              variant="secondary"
              onClick={() => handleExport('CSV')}
              className="flex items-center gap-2"
            >
              <Download size={18} />
              Export to CSV
            </Button>
          </div>
        </div>
      </Card>

      {/* Report Table */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">
            {reportType === 'sales' ? 'Sales Report' : 'Stock Report'}
          </h2>
          <span className="text-sm text-gray-600">
            {dateRange.startDate} to {dateRange.endDate}
          </span>
        </div>

        {reportType === 'sales' ? (
          <Table columns={salesColumns} data={salesTableData} />
        ) : (
          <Table columns={stockColumns} data={stockTableData} />
        )}

        {/* Summary Footer */}
        {reportType === 'sales' && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-sm text-gray-600">Total Units</p>
                <p className="text-xl font-bold text-gray-800">{totalUnitsSold}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-xl font-bold text-green-600">${totalRevenue.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Profit</p>
                <p className="text-xl font-bold text-blue-600">${totalProfit.toFixed(2)}</p>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
