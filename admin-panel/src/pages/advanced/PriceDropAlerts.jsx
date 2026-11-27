import React, { useState } from 'react';
import {
  MdNotificationsActive,
  MdTrendingDown,
  MdCheckCircle,
} from 'react-icons/md';

export const PriceDropAlerts = () => {
  const [alerts] = useState([
    {
      product: 'Sony WH-1000XM5 Wireless Headphones',
      originalPrice: '₹29,990',
      droppedPrice: '₹24,990 (Flat ₹5,000 Off)',
      subscribersAlerted: 1420,
      purchasesTriggered: 310,
      status: 'Sent Broadcast',
    },
    {
      product: 'Nike Air Max 270 React Running Shoes',
      originalPrice: '₹9,499',
      droppedPrice: '₹7,999 (Flat ₹1,500 Off)',
      subscribersAlerted: 890,
      purchasesTriggered: 180,
      status: 'Sent Broadcast',
    },
    {
      product: 'Boat Airdopes 441 TWS Earbuds',
      originalPrice: '₹1,499',
      droppedPrice: '₹999 (Special Midnight Deal)',
      subscribersAlerted: 3400,
      purchasesTriggered: 920,
      status: 'Sent Broadcast',
    },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Automated Price Drop Alerts Engine</h2>
          <p className="text-muted mb-0">Automated push & SMS notifications triggered when wishlisted products experience a seller price drop.</p>
        </div>
      </div>

      {/* Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product Item</th>
                <th>Standard Price</th>
                <th>Price Drop Trigger</th>
                <th>Customers Alerted</th>
                <th>Instant Checkout Orders</th>
                <th className="text-end">Status</th>
              </tr>
            </thead>
            <tbody>
              {alerts.map((a, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{a.product}</td>
                  <td className="text-muted text-decoration-line-through small">{a.originalPrice}</td>
                  <td className="fw-bold text-success">{a.droppedPrice}</td>
                  <td className="fw-semibold text-primary">{a.subscribersAlerted} users</td>
                  <td className="fw-bold text-dark">{a.purchasesTriggered} bought</td>
                  <td className="text-end">
                    <span className="badge-pill-soft badge-success-soft">{a.status}</span>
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

export default PriceDropAlerts;
