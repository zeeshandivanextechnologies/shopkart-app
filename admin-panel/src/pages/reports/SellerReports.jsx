import React, { useState } from 'react';
import {
  MdStorefront,
  MdDownload,
  MdStar,
  MdCheckCircle,
} from 'react-icons/md';

export const SellerReports = () => {
  const [sellerStats] = useState([
    { storeName: 'Apex Tech Hub', category: 'Electronics', totalProducts: 142, fulfilledOrders: 1420, gmv: '₹18,45,900', commissionPaid: '₹1,47,672', rating: 4.8 },
    { storeName: 'Zara Elite Fashion Hub', category: 'Fashion', totalProducts: 310, fulfilledOrders: 980, gmv: '₹12,80,500', commissionPaid: '₹1,28,050', rating: 4.7 },
    { storeName: 'Puma Sports Outlet', category: 'Footwear', totalProducts: 88, fulfilledOrders: 420, gmv: '₹9,40,000', commissionPaid: '₹84,600', rating: 4.6 },
    { storeName: 'Himalayan Organic Spices', category: 'Grocery', totalProducts: 48, fulfilledOrders: 310, gmv: '₹4,12,000', commissionPaid: '₹26,780', rating: 4.9 },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Seller Performance & Monetization Reports</h2>
          <p className="text-muted mb-0">Vendor GMV bookings, platform commission yield and customer fulfillment ratings.</p>
        </div>
        <button className="btn btn-sm btn-primary rounded-3 d-flex align-items-center gap-1 fw-semibold" style={{ backgroundColor: '#1E40AF' }}>
          <MdDownload size={16} /> Export Seller Performance
        </button>
      </div>

      {/* Seller Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Store / Vendor Name</th>
                <th>Category</th>
                <th>Active Catalog</th>
                <th>Fulfilled Orders</th>
                <th>Gross GMV</th>
                <th>Commission Paid</th>
                <th className="text-end">Seller Rating</th>
              </tr>
            </thead>
            <tbody>
              {sellerStats.map((s, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{s.storeName}</td>
                  <td>
                    <span className="badge bg-light text-dark border">{s.category}</span>
                  </td>
                  <td>{s.totalProducts} items</td>
                  <td className="fw-bold text-primary">{s.fulfilledOrders} orders</td>
                  <td className="fw-bold text-dark">{s.gmv}</td>
                  <td className="fw-bold text-success">{s.commissionPaid}</td>
                  <td className="text-end text-warning fw-bold small">★ {s.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SellerReports;
