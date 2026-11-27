import React, { useState } from 'react';
import {
  MdLayers,
  MdDownload,
  MdWarning,
  MdCheckCircle,
} from 'react-icons/md';

export const InventoryReports = () => {
  const [stockSummary] = useState([
    { category: 'Electronics & Audio', totalSKUs: 420, inStockSKUs: 395, lowStockSKUs: 18, outOfStockSKUs: 7, totalAssetValue: '₹84,20,000' },
    { category: 'Fashion & Apparel', totalSKUs: 890, inStockSKUs: 820, lowStockSKUs: 45, outOfStockSKUs: 25, totalAssetValue: '₹42,50,000' },
    { category: 'Footwear & Sports', totalSKUs: 280, inStockSKUs: 260, lowStockSKUs: 12, outOfStockSKUs: 8, totalAssetValue: '₹28,40,000' },
    { category: 'Grocery & Essentials', totalSKUs: 340, inStockSKUs: 330, lowStockSKUs: 8, outOfStockSKUs: 2, totalAssetValue: '₹9,80,000' },
    { category: 'Home & Kitchen', totalSKUs: 195, inStockSKUs: 180, lowStockSKUs: 10, outOfStockSKUs: 5, totalAssetValue: '₹18,20,000' },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Inventory & Warehouse Valuation Reports</h2>
          <p className="text-muted mb-0">Total active SKUs, out-of-stock risk alerts, safety stock buffers and total asset values.</p>
        </div>
        <button className="btn btn-sm btn-primary rounded-3 d-flex align-items-center gap-1 fw-semibold" style={{ backgroundColor: '#1E40AF' }}>
          <MdDownload size={16} /> Export Inventory Valuation
        </button>
      </div>

      {/* Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Category Vertical</th>
                <th>Total Catalog SKUs</th>
                <th>Healthy In-Stock</th>
                <th>Low Stock Warning (&lt; 5)</th>
                <th>Out of Stock</th>
                <th className="text-end">Asset Valuation</th>
              </tr>
            </thead>
            <tbody>
              {stockSummary.map((s, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{s.category}</td>
                  <td>{s.totalSKUs} SKUs</td>
                  <td className="text-success fw-bold">{s.inStockSKUs}</td>
                  <td className="text-warning fw-bold">{s.lowStockSKUs}</td>
                  <td className="text-danger fw-bold">{s.outOfStockSKUs}</td>
                  <td className="text-end fw-bold text-primary">{s.totalAssetValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InventoryReports;
