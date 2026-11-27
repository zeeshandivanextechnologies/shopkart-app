import React, { useState } from 'react';
import {
  MdShoppingCart,
  MdDownload,
  MdCheckCircle,
  MdCancel,
  MdHourglassTop,
  MdLocalShipping,
  MdSearch,
} from 'react-icons/md';

export const OrderReports = () => {
  const [statusFilter, setStatusFilter] = useState('ALL');

  const orderStats = [
    { status: 'Delivered Successfully', count: '3,210', percentage: '83.5%', color: 'badge-success-soft' },
    { status: 'Shipped & In Transit', count: '342', percentage: '8.9%', color: 'badge-primary-soft' },
    { status: 'Order Processing', count: '148', percentage: '3.8%', color: 'badge-warning-soft' },
    { status: 'Cancelled by User', count: '92', percentage: '2.4%', color: 'badge-danger-soft' },
    { status: 'Returned & Refunded', count: '50', percentage: '1.4%', color: 'badge-danger-soft' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Order Fulfillment & Delivery Reports</h2>
          <p className="text-muted mb-0">End-to-end breakdown of marketplace order status, SLA performance and cancellation ratios.</p>
        </div>
        <button className="btn btn-sm btn-primary rounded-3 d-flex align-items-center gap-1 fw-semibold" style={{ backgroundColor: '#1E40AF' }}>
          <MdDownload size={16} /> Export Orders Report
        </button>
      </div>

      {/* 4 Stat Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL RECEIVED ORDERS</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">3,842</h3>
            <span className="small text-muted mt-1 d-block">Current billing period</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">DELIVERED ON-TIME RATE</span>
            <h3 className="fw-bold text-success mt-2 mb-0">98.2%</h3>
            <span className="small text-success fw-semibold mt-1 d-block">Industry benchmark &gt; 95%</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">CANCELLED ORDER LOSS</span>
            <h3 className="fw-bold text-danger mt-2 mb-0">2.4%</h3>
            <span className="small text-muted mt-1 d-block">92 orders cancelled</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">RETURN & REPLACEMENT RATE</span>
            <h3 className="fw-bold text-warning mt-2 mb-0">1.4%</h3>
            <span className="small text-muted mt-1 d-block">50 total return requests</span>
          </div>
        </div>
      </div>

      {/* Status Breakdown Table */}
      <div className="admin-card p-4">
        <h5 className="fw-bold text-dark mb-1">Order Status Lifecycle Distribution</h5>
        <p className="text-muted small mb-4">SLA dispatch compliance across nationwide delivery hubs.</p>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Lifecycle Fulfillment State</th>
                <th>Volume of Orders</th>
                <th>Share Percentage</th>
                <th className="text-end">Status Indicator</th>
              </tr>
            </thead>
            <tbody>
              {orderStats.map((row, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{row.status}</td>
                  <td className="fw-semibold text-primary">{row.count} Orders</td>
                  <td className="fw-bold text-dark">{row.percentage}</td>
                  <td className="text-end">
                    <span className={`badge-pill-soft ${row.color}`}>
                      {row.status.split(' ')[0]}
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

export default OrderReports;
