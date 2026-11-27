import React, { useState } from 'react';
import {
  MdInventory,
  MdWarning,
  MdCheckCircle,
  MdEdit,
  MdSearch,
  MdSave,
  MdArrowUpward,
} from 'react-icons/md';

export const ProductStock = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [stockLevelFilter, setStockLevelFilter] = useState('ALL');

  const [stockItems, setStockItems] = useState([
    { id: 'PRD-101', title: 'Sony WH-1000XM5 Headphones', sku: 'SNY-WH-1000XM5', seller: 'Apex Tech Hub', currentStock: 42, safetyStock: 10, status: 'Healthy' },
    { id: 'PRD-102', title: 'Nike Air Max 270 React Running Shoes', sku: 'NKE-AM270-BLU', seller: 'Nike Official Store', currentStock: 18, safetyStock: 15, status: 'Healthy' },
    { id: 'PRD-103', title: 'Men Slim Fit Checked Formal Shirt', sku: 'RYM-SLM-CHK', seller: 'Zara Elite Fashion', currentStock: 85, safetyStock: 20, status: 'Healthy' },
    { id: 'PRD-104', title: 'Boat Airdopes 141 True Wireless', sku: 'BOT-AD141-BLK', seller: 'Boat Lifestyle', currentStock: 4, safetyStock: 10, status: 'Low Stock' },
    { id: 'PRD-105', title: 'Organic Kashmiri Saffron 5g', sku: 'HIM-SAF-5G', seller: 'Himalayan Organics', currentStock: 26, safetyStock: 5, status: 'Healthy' },
    { id: 'PRD-106', title: 'Apple iPhone 16 Pro Max 256GB', sku: 'APL-IP16P-256', seller: 'Imagine Apple Reseller', currentStock: 0, safetyStock: 8, status: 'Out of Stock' },
  ]);

  const [editingId, setEditingId] = useState(null);
  const [tempStock, setTempStock] = useState('');

  const handleStartEdit = (item) => {
    setEditingId(item.id);
    setTempStock(item.currentStock.toString());
  };

  const handleSaveStock = (id) => {
    const updatedQty = Math.max(0, parseInt(tempStock, 10) || 0);
    setStockItems(
      stockItems.map((item) => {
        if (item.id === id) {
          const newStatus =
            updatedQty === 0
              ? 'Out of Stock'
              : updatedQty <= item.safetyStock
              ? 'Low Stock'
              : 'Healthy';
          return { ...item, currentStock: updatedQty, status: newStatus };
        }
        return item;
      })
    );
    setEditingId(null);
  };

  const filtered = stockItems.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.seller.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = stockLevelFilter === 'ALL' || item.status === stockLevelFilter;
    return matchesSearch && matchesLevel;
  });

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Real-Time Inventory & Stock Management</h2>
          <p className="text-muted mb-0">Live stock counts across sellers, out-of-stock prevention and instant quantity replenishment.</p>
        </div>
      </div>

      {/* Stock Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL UNITS IN WAREHOUSE</span>
            <h3 className="fw-bold text-dark mt-2 mb-1">175 Units</h3>
            <span className="small text-success fw-bold d-flex align-items-center gap-1">
              Across 6 verified merchants
            </span>
          </div>
        </div>
        <div className="col-12 col-sm-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">LOW STOCK ALERTS (&lt; 10)</span>
            <h3 className="fw-bold text-warning mt-2 mb-1">1 Product</h3>
            <span className="small text-warning fw-bold">Replenishment required</span>
          </div>
        </div>
        <div className="col-12 col-sm-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">OUT OF STOCK</span>
            <h3 className="fw-bold text-danger mt-2 mb-1">1 Product</h3>
            <span className="small text-danger fw-bold">Unavailable for buyer checkout</span>
          </div>
        </div>
      </div>

      {/* Stock Table Card */}
      <div className="admin-card p-4">
        <div className="row g-3 align-items-center mb-3">
          <div className="col-12 col-md-6">
            <div className="d-flex align-items-center bg-light rounded-3 px-3 py-2 border">
              <MdSearch size={18} color="#64748B" className="me-2" />
              <input
                type="text"
                className="form-control form-control-sm bg-transparent border-0 p-0 shadow-none"
                placeholder="Search by product title or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-6 col-md-3">
            <select
              className="form-select form-select-sm border rounded-3 py-2"
              value={stockLevelFilter}
              onChange={(e) => setStockLevelFilter(e.target.value)}
            >
              <option value="ALL">All Stock Levels</option>
              <option value="Healthy">Healthy Stock</option>
              <option value="Low Stock">Low Stock Alerts</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product Title & SKU</th>
                <th>Merchant Store</th>
                <th>Safety Threshold</th>
                <th>Current Stock</th>
                <th>Inventory Health</th>
                <th className="text-end">Adjust Quantity</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="fw-bold text-dark">{item.title}</div>
                    <div className="text-muted small">SKU: {item.sku}</div>
                  </td>
                  <td className="text-secondary small fw-semibold">{item.seller}</td>
                  <td className="text-muted small">{item.safetyStock} units</td>
                  <td>
                    {editingId === item.id ? (
                      <input
                        type="number"
                        className="form-control form-control-sm rounded-2 d-inline-block shadow-none"
                        style={{ width: '80px' }}
                        value={tempStock}
                        onChange={(e) => setTempStock(e.target.value)}
                        autoFocus
                      />
                    ) : (
                      <span className="fw-bold fs-6 text-dark">{item.currentStock} units</span>
                    )}
                  </td>
                  <td>
                    <span
                      className={`badge-pill-soft ${
                        item.status === 'Healthy'
                          ? 'badge-success-soft'
                          : item.status === 'Low Stock'
                          ? 'badge-warning-soft'
                          : 'badge-danger-soft'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="text-end">
                    {editingId === item.id ? (
                      <button
                        className="btn btn-sm btn-primary rounded-2 px-3 fw-bold"
                        onClick={() => handleSaveStock(item.id)}
                      >
                        <MdSave className="me-1" /> Save
                      </button>
                    ) : (
                      <button
                        className="btn btn-sm btn-light border rounded-2 px-3 fw-semibold"
                        onClick={() => handleStartEdit(item)}
                      >
                        <MdEdit size={14} className="me-1 text-primary" /> Edit
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductStock;
