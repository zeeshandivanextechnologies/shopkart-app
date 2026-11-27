import React, { useState } from 'react';
import {
  MdPeople,
  MdDownload,
  MdStar,
  MdShoppingCart,
  MdLocationOn,
} from 'react-icons/md';

export const CustomerReports = () => {
  const [topCustomers] = useState([
    { name: 'Mohammad Zeeshan', city: 'Bengaluru, KA', totalOrders: 28, totalSpend: '₹1,42,800', walletCashback: '₹2,100', tier: 'Diamond VIP' },
    { name: 'Rahul Sharma', city: 'Mumbai, MH', totalOrders: 22, totalSpend: '₹98,400', walletCashback: '₹1,400', tier: 'Gold Elite' },
    { name: 'Priya Verma', city: 'Delhi NCR', totalOrders: 19, totalSpend: '₹74,200', walletCashback: '₹980', tier: 'Gold Elite' },
    { name: 'Aman Gupta', city: 'Hyderabad, TS', totalOrders: 15, totalSpend: '₹52,000', walletCashback: '₹650', tier: 'Silver' },
    { name: 'Sneha Patel', city: 'Ahmedabad, GJ', totalOrders: 12, totalSpend: '₹41,500', walletCashback: '₹420', tier: 'Silver' },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Customer Lifetime Value (LTV) Reports</h2>
          <p className="text-muted mb-0">Shopper retention frequencies, high-spend VIPs and loyalty program engagement.</p>
        </div>
        <button className="btn btn-sm btn-primary rounded-3 d-flex align-items-center gap-1 fw-semibold" style={{ backgroundColor: '#1E40AF' }}>
          <MdDownload size={16} /> Export Customer Data CSV
        </button>
      </div>

      {/* Customer Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Location</th>
                <th>Lifetime Orders</th>
                <th>Total GMV Spend</th>
                <th>Loyalty Tier</th>
                <th className="text-end">Wallet Cashback</th>
              </tr>
            </thead>
            <tbody>
              {topCustomers.map((c, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{c.name}</td>
                  <td className="text-secondary small">{c.city}</td>
                  <td className="fw-semibold text-primary">{c.totalOrders} Orders</td>
                  <td className="fw-bold text-success fs-6">{c.totalSpend}</td>
                  <td>
                    <span className={`badge rounded-pill px-2 py-1 ${
                      c.tier === 'Diamond VIP' ? 'bg-primary' : c.tier === 'Gold Elite' ? 'bg-warning text-dark' : 'bg-secondary'
                    }`}>
                      {c.tier}
                    </span>
                  </td>
                  <td className="text-end fw-semibold text-dark">{c.walletCashback}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CustomerReports;
