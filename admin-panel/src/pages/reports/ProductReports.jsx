import React, { useState } from 'react';
import {
  MdInventory,
  MdDownload,
  MdStar,
  MdVisibility,
  MdSearch,
} from 'react-icons/md';

export const ProductReports = () => {
  const [topProducts] = useState([
    { name: 'Sony WH-1000XM5 Wireless Headphones', category: 'Electronics', unitsSold: 420, revenue: '₹1,25,95,800', rating: 4.8, stockLeft: 42 },
    { name: 'Nike Air Max 270 React Running Shoes', category: 'Footwear', unitsSold: 680, revenue: '₹64,59,320', rating: 4.7, stockLeft: 18 },
    { name: 'Boat Airdopes 441 TWS Earbuds', category: 'Electronics', unitsSold: 1240, revenue: '₹18,58,760', rating: 4.6, stockLeft: 120 },
    { name: 'Men Slim Fit Checked Formal Shirt', category: 'Fashion', unitsSold: 840, revenue: '₹15,95,160', rating: 4.5, stockLeft: 85 },
    { name: 'Organic Kashmiri Saffron 5g Box', category: 'Grocery', unitsSold: 390, revenue: '₹5,65,500', rating: 4.9, stockLeft: 15 },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Product Catalog Velocity Reports</h2>
          <p className="text-muted mb-0">Best-selling items, catalog turnover frequency, customer ratings and stock exhaustion speeds.</p>
        </div>
        <button className="btn btn-sm btn-primary rounded-3 d-flex align-items-center gap-1 fw-semibold" style={{ backgroundColor: '#1E40AF' }}>
          <MdDownload size={16} /> Export Product Performance
        </button>
      </div>

      {/* Products Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Total Units Sold</th>
                <th>Gross Revenue Generated</th>
                <th>Customer Rating</th>
                <th className="text-end">Stock Remaining</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((p, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{p.name}</td>
                  <td>
                    <span className="badge bg-light text-dark border">{p.category}</span>
                  </td>
                  <td className="fw-bold text-primary">{p.unitsSold} units</td>
                  <td className="fw-bold text-success">{p.revenue}</td>
                  <td>
                    <span className="text-warning fw-bold small">★ {p.rating}</span>
                  </td>
                  <td className="text-end">
                    <span className={`fw-bold ${p.stockLeft <= 20 ? 'text-danger' : 'text-dark'}`}>
                      {p.stockLeft} in stock
                    </span>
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

export default ProductReports;
