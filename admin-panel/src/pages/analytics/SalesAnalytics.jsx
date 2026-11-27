import React, { useState } from 'react';
import {
  MdTrendingUp,
  MdCalendarToday,
  MdDownload,
  MdArrowUpward,
  MdShoppingBag,
  MdStorefront,
  MdFilterList,
} from 'react-icons/md';

export const SalesAnalytics = () => {
  const [filterPeriod, setFilterPeriod] = useState('monthly');

  const topCategories = [
    { name: 'Electronics & Audio', sales: '₹18,42,000', units: '1,240 sold', percentage: '38%' },
    { name: 'Fashion & Apparel', sales: '₹12,80,500', units: '2,980 sold', percentage: '26%' },
    { name: 'Home & Kitchen', sales: '₹8,24,000', units: '940 sold', percentage: '17%' },
    { name: 'Daily Groceries & Essentials', sales: '₹5,14,000', units: '4,100 sold', percentage: '11%' },
    { name: 'Beauty & Personal Care', sales: '₹3,64,990', units: '820 sold', percentage: '8%' },
  ];

  const regionalSales = [
    { state: 'Maharashtra (Mumbai/Pune)', orders: '1,280', revenue: '₹14,20,000', share: '29.4%' },
    { state: 'Karnataka (Bengaluru)', orders: '990', revenue: '₹11,40,000', share: '23.6%' },
    { state: 'Delhi NCR', orders: '840', revenue: '₹9,80,000', share: '20.3%' },
    { state: 'Tamil Nadu (Chennai)', orders: '420', revenue: '₹5,10,000', share: '10.5%' },
    { state: 'Telangana (Hyderabad)', orders: '312', revenue: '₹4,75,490', share: '9.8%' },
    { state: 'Other Regions', orders: '200', revenue: '₹3,00,000', share: '6.4%' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Sales Analytics & Trends</h2>
          <p className="text-muted mb-0">In-depth breakdown of gross volume, category performance and regional sales density.</p>
        </div>
        <div className="d-flex gap-2">
          <select
            className="form-select form-select-sm rounded-3 shadow-none border"
            value={filterPeriod}
            onChange={(e) => setFilterPeriod(e.target.value)}
            style={{ width: '150px' }}
          >
            <option value="today">Today</option>
            <option value="weekly">This Week</option>
            <option value="monthly">This Month</option>
            <option value="quarterly">Quarterly (Q4)</option>
          </select>
          <button className="btn btn-sm btn-outline-primary rounded-3 d-flex align-items-center gap-1">
            <MdDownload size={16} /> Export CSV
          </button>
        </div>
      </div>

      {/* 3 Overview Stat Strips */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL GROSS SALES</span>
            <h3 className="fw-bold text-dark mt-2 mb-1">₹48,25,490</h3>
            <span className="small text-success fw-bold d-flex align-items-center gap-1">
              <MdArrowUpward /> +18.4% vs previous cycle
            </span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL ITEMS SOLD</span>
            <h3 className="fw-bold text-dark mt-2 mb-1">10,080 Units</h3>
            <span className="small text-success fw-bold d-flex align-items-center gap-1">
              <MdArrowUpward /> +14.2% unit velocity
            </span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">AVG. BASKET SIZE</span>
            <h3 className="fw-bold text-dark mt-2 mb-1">2.6 Items / Cart</h3>
            <span className="small text-primary fw-bold d-flex align-items-center gap-1">
              <MdTrendingUp /> Steady cart density
            </span>
          </div>
        </div>
      </div>

      {/* Category Performance & Regional Sales */}
      <div className="row g-4">
        {/* Categories Bar Breakdown */}
        <div className="col-12 col-lg-6">
          <div className="admin-card p-4 h-100">
            <h5 className="fw-bold text-dark mb-1">Top Performing Categories</h5>
            <p className="text-muted small mb-4">GMV distribution across marketplace catalog verticals</p>

            <div className="d-flex flex-column gap-3">
              {topCategories.map((cat, idx) => (
                <div key={idx}>
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="fw-semibold text-dark small">{cat.name}</span>
                    <span className="fw-bold text-dark small">{cat.sales} <span className="text-muted fw-normal">({cat.percentage})</span></span>
                  </div>
                  <div className="progress rounded-pill" style={{ height: '8px' }}>
                    <div
                      className="progress-bar rounded-pill"
                      style={{
                        width: cat.percentage,
                        backgroundColor: idx === 0 ? '#1E40AF' : idx === 1 ? '#3B82F6' : idx === 2 ? '#10B981' : '#F59E0B',
                      }}
                    />
                  </div>
                  <div className="text-muted small mt-1" style={{ fontSize: '11px' }}>{cat.units}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Regional Performance Table */}
        <div className="col-12 col-lg-6">
          <div className="admin-card p-4 h-100">
            <h5 className="fw-bold text-dark mb-1">Regional Sales Distribution</h5>
            <p className="text-muted small mb-3">State-wise order density & generated customer spend</p>

            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Region / Hub</th>
                    <th>Orders</th>
                    <th>Sales</th>
                    <th className="text-end">Share</th>
                  </tr>
                </thead>
                <tbody>
                  {regionalSales.map((reg, idx) => (
                    <tr key={idx}>
                      <td className="fw-semibold text-dark">{reg.state}</td>
                      <td>{reg.orders}</td>
                      <td className="fw-bold text-dark">{reg.revenue}</td>
                      <td className="text-end">
                        <span className="badge bg-primary-soft text-primary rounded-pill px-2 py-1">
                          {reg.share}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesAnalytics;
