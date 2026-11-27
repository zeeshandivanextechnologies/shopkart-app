import React, { useState } from 'react';
import {
  MdInventory,
  MdCheckCircle,
  MdNotificationsActive,
} from 'react-icons/md';

export const BackInStockAlerts = () => {
  const [stockAlerts] = useState([
    {
      product: 'Organic Kashmiri Saffron 5g Box',
      seller: 'Himalayan Organic Spices',
      waitlistShoppers: 340,
      restockedUnits: 100,
      notifiedStatus: 'Auto-Notified via Push & SMS',
      claimedRate: '82% Claimed',
    },
    {
      product: 'Logitech MX Master 3S Wireless Mouse',
      seller: 'Apex Tech Hub',
      waitlistShoppers: 210,
      restockedUnits: 45,
      notifiedStatus: 'Auto-Notified',
      claimedRate: '95% Claimed (Sold Out)',
    },
    {
      product: 'Men Slim Fit Checked Formal Shirt (Size L)',
      seller: 'Zara Elite Fashion Hub',
      waitlistShoppers: 180,
      restockedUnits: 80,
      notifiedStatus: 'Auto-Notified',
      claimedRate: '64% Claimed',
    },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Back-in-Stock Restock Notifications</h2>
          <p className="text-muted mb-0">Waitlists for out-of-stock items, automatic replenishment notifications and customer claim speeds.</p>
        </div>
      </div>

      {/* Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product Restocked</th>
                <th>Merchant Store</th>
                <th>Waitlisted Shoppers</th>
                <th>Replenished Units</th>
                <th>Notification Channel</th>
                <th className="text-end">Claim Rate</th>
              </tr>
            </thead>
            <tbody>
              {stockAlerts.map((s, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{s.product}</td>
                  <td className="text-secondary small">{s.seller}</td>
                  <td className="fw-bold text-primary">{s.waitlistShoppers} waiting</td>
                  <td className="fw-bold text-dark">{s.restockedUnits} units</td>
                  <td className="text-muted small">{s.notifiedStatus}</td>
                  <td className="text-end fw-bold text-success">{s.claimedRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BackInStockAlerts;
