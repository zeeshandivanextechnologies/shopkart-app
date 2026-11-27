import React, { useState } from 'react';
import {
  MdInventory,
  MdCheckCircle,
  MdHourglassTop,
  MdWarning,
  MdStar,
  MdSearch,
} from 'react-icons/md';

export const ProductAnalytics = () => {
  const [filterCategory, setFilterCategory] = useState('ALL');

  const productKpis = [
    { title: 'TOTAL CATALOG PRODUCTS', count: '1,420', sub: 'Across 124 sellers', color: '#1E40AF', bg: '#EFF6FF' },
    { title: 'APPROVED & LIVE ON APP', count: '1,385', sub: '97.5% approval rate', color: '#10B981', bg: '#ECFDF5' },
    { title: 'PENDING SELLER APPROVAL', count: '18', sub: 'Action required by admin', color: '#F59E0B', bg: '#FFFBEB' },
    { title: 'LOW STOCK ALERTS', count: '17', sub: 'Stock below 5 units', color: '#EF4444', bg: '#FEF2F2' },
  ];

  const topProducts = [
    { title: 'Sony WH-1000XM5 Wireless Headphones', sku: 'SNY-WH-1000XM5', category: 'Electronics', seller: 'Apex Tech Hub', price: '₹29,990', sold: 340, stock: 42, rating: 4.8, status: 'Active' },
    { title: 'Nike Air Max 270 React Running Shoes', sku: 'NKE-AM270-BLU', category: 'Footwear', seller: 'Nike Official Store', price: '₹9,499', sold: 280, stock: 15, rating: 4.9, status: 'Active' },
    { title: 'Men Slim Fit Checked Formal Shirt', sku: 'RYM-SLM-CHK', category: 'Fashion', seller: 'Zara Elite Fashion', price: '₹1,899', sold: 420, stock: 80, rating: 4.6, status: 'Active' },
    { title: 'Boat Airdopes 141 True Wireless Earbuds', sku: 'BOT-AD141-BLK', category: 'Electronics', seller: 'Boat Lifestyle', price: '₹1,299', sold: 890, stock: 4, rating: 4.5, status: 'Low Stock' },
    { title: 'Organic Kashmiri Saffron 5g Luxury Box', sku: 'HIM-SAF-5G', category: 'Grocery', seller: 'Himalayan Organic', price: '₹1,450', sold: 195, stock: 26, rating: 4.9, status: 'Active' },
  ];

  const filteredProducts = filterCategory === 'ALL'
    ? topProducts
    : topProducts.filter(p => p.category.toUpperCase() === filterCategory);

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Product Analytics & Catalog Health</h2>
          <p className="text-muted mb-0">Multi-vendor catalog approval rates, stock runout velocities and bestseller rankings.</p>
        </div>
      </div>

      {/* 4 KPIs */}
      <div className="row g-3 mb-4">
        {productKpis.map((kpi, idx) => (
          <div key={idx} className="col-12 col-sm-6 col-xl-3">
            <div className="stat-card h-100">
              <span className="text-muted small fw-bold">{kpi.title}</span>
              <div className="d-flex justify-content-between align-items-baseline mt-2 mb-1">
                <h3 className="fw-bold text-dark mb-0">{kpi.count}</h3>
                <span className="badge rounded-pill px-2 py-1 small fw-bold" style={{ backgroundColor: kpi.bg, color: kpi.color }}>
                  LIVE
                </span>
              </div>
              <span className="text-muted small">{kpi.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Product Catalog Table */}
      <div className="admin-card p-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3">
          <div className="d-flex flex-wrap gap-2">
            {['ALL', 'ELECTRONICS', 'FOOTWEAR', 'FASHION', 'GROCERY'].map((cat) => (
              <button
                key={cat}
                className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold ${
                  filterCategory === cat ? 'btn-primary' : 'btn-light border'
                }`}
                onClick={() => setFilterCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="text-muted small">Showing {filteredProducts.length} items</span>
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product Title & SKU</th>
                <th>Category</th>
                <th>Merchant / Store</th>
                <th>Listing Price</th>
                <th>Units Sold</th>
                <th>Stock Left</th>
                <th>Rating</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p, idx) => (
                <tr key={idx}>
                  <td>
                    <div className="fw-bold text-dark text-truncate" style={{ maxWidth: '240px' }}>{p.title}</div>
                    <div className="text-muted small" style={{ fontSize: '11px' }}>SKU: {p.sku}</div>
                  </td>
                  <td><span className="badge bg-light text-secondary border">{p.category}</span></td>
                  <td className="text-secondary">{p.seller}</td>
                  <td className="fw-bold text-dark">{p.price}</td>
                  <td className="fw-bold text-success">{p.sold}</td>
                  <td>
                    <span className={`fw-bold ${p.stock <= 5 ? 'text-danger' : 'text-dark'}`}>
                      {p.stock} units {p.stock <= 5 && '⚠️'}
                    </span>
                  </td>
                  <td>
                    <span className="d-flex align-items-center gap-1 text-warning fw-bold small">
                      <MdStar /> {p.rating}
                    </span>
                  </td>
                  <td>
                    <span className={`badge-pill-soft ${
                      p.status === 'Active' ? 'badge-success-soft' : 'badge-danger-soft'
                    }`}>
                      {p.status}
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

export default ProductAnalytics;
