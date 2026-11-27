import React, { useState } from 'react';
import {
  MdLocalShipping,
  MdDownload,
  MdSpeed,
  MdCheckCircle,
} from 'react-icons/md';

export const DeliveryReports = () => {
  const [courierStats] = useState([
    { carrier: 'BlueDart Express Core', shipmentsHandled: '1,42,800', onTimeRate: '99.2%', avgTransitDays: '1.4 Days', damagedLostRatio: '0.04%' },
    { carrier: 'Delhivery Surface & Air', shipmentsHandled: '2,90,500', onTimeRate: '98.5%', avgTransitDays: '2.1 Days', damagedLostRatio: '0.06%' },
    { carrier: 'ShopKart HyperLocal Fleet - BLR', shipmentsHandled: '14,200', onTimeRate: '99.6%', avgTransitDays: '55 Mins', damagedLostRatio: '0.01%' },
    { carrier: 'Shadowfax Quick Delivery', shipmentsHandled: '58,400', onTimeRate: '97.8%', avgTransitDays: '2.8 Hours', damagedLostRatio: '0.08%' },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Logistics Courier SLA & Delivery Reports</h2>
          <p className="text-muted mb-0">Carrier on-time performance comparisons, average transit speeds and shipment loss ratios.</p>
        </div>
        <button className="btn btn-sm btn-primary rounded-3 d-flex align-items-center gap-1 fw-semibold" style={{ backgroundColor: '#1E40AF' }}>
          <MdDownload size={16} /> Export Courier Reports
        </button>
      </div>

      {/* Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Courier Carrier Partner</th>
                <th>Total Shipments Handled</th>
                <th>On-Time SLA Delivery</th>
                <th>Average Transit Speed</th>
                <th className="text-end">RTO / Loss Ratio</th>
              </tr>
            </thead>
            <tbody>
              {courierStats.map((c, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{c.carrier}</td>
                  <td className="fw-bold text-primary">{c.shipmentsHandled}</td>
                  <td className="fw-bold text-success">{c.onTimeRate}</td>
                  <td className="text-secondary small fw-semibold">{c.avgTransitDays}</td>
                  <td className="text-end text-muted small">{c.damagedLostRatio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DeliveryReports;
