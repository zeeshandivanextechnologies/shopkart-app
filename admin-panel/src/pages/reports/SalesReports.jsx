import React, { useState } from 'react';
import {
  MdTrendingUp,
  MdDownload,
  MdCalendarToday,
  MdAttachMoney,
  MdShoppingCart,
  MdSearch,
} from 'react-icons/md';

export const SalesReports = () => {
  const [dateRange, setDateRange] = useState('monthly');

  const salesData = [
    { period: '21 Nov 2026 (Today)', grossSales: '₹1,48,900', netRevenue: '₹12,656', ordersCount: 142, avgOrderValue: '₹1,048', refunds: '₹2,499' },
    { period: '20 Nov 2026 (Yesterday)', grossSales: '₹2,10,400', netRevenue: '₹17,884', ordersCount: 198, avgOrderValue: '₹1,062', refunds: '₹1,899' },
    { period: '19 Nov 2026', grossSales: '₹1,85,200', netRevenue: '₹15,742', ordersCount: 165, avgOrderValue: '₹1,122', refunds: '₹0' },
    { period: '18 Nov 2026', grossSales: '₹2,40,000', netRevenue: '₹20,400', ordersCount: 210, avgOrderValue: '₹1,142', refunds: '₹4,200' },
    { period: '17 Nov 2026', grossSales: '₹1,95,600', netRevenue: '₹16,626', ordersCount: 178, avgOrderValue: '₹1,098', refunds: '₹1,450' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Gross Sales & Volume Audit Reports</h2>
          <p className="text-muted mb-0">Daily gross booking value (GMV), net retained revenue margins and average order values.</p>
        </div>
        <div className="d-flex gap-2">
          <select
            className="form-select form-select-sm border shadow-none"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="weekly">This Week</option>
            <option value="monthly">This Month (Nov 2026)</option>
            <option value="quarterly">Q3 FY26</option>
          </select>
          <button className="btn btn-sm btn-primary rounded-3 d-flex align-items-center gap-1 fw-semibold" style={{ backgroundColor: '#1E40AF' }}>
            <MdDownload size={16} /> Export Sales CSV
          </button>
        </div>
      </div>

      {/* 4 Stat Strips */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL GROSS SALES</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">₹48,25,490</h3>
            <span className="small text-success fw-semibold mt-1 d-block">+18.4% monthly velocity</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL PLATFORM ORDERS</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">3,842 Orders</h3>
            <span className="small text-muted mt-1 d-block">98.2% fulfillment rate</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">AVERAGE BASKET SIZE</span>
            <h3 className="fw-bold text-success mt-2 mb-0">₹1,256</h3>
            <span className="small text-muted mt-1 d-block">2.6 items per checkout</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">NET ADMIN TAKE RATE</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">₹4,10,166</h3>
            <span className="small text-muted mt-1 d-block">8.5% blended commission</span>
          </div>
        </div>
      </div>

      {/* Sales Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Timeline / Date</th>
                <th>Gross GMV Sales</th>
                <th>Orders Booked</th>
                <th>Avg Order Value</th>
                <th>Refunds Deducted</th>
                <th className="text-end">Net Commission Profit</th>
              </tr>
            </thead>
            <tbody>
              {salesData.map((row, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{row.period}</td>
                  <td className="fw-bold text-success">{row.grossSales}</td>
                  <td>{row.ordersCount} orders</td>
                  <td className="fw-semibold text-secondary">{row.avgOrderValue}</td>
                  <td className="text-danger small">{row.refunds}</td>
                  <td className="text-end fw-bold text-primary">{row.netRevenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SalesReports;
