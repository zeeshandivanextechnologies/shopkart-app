import React, { useState } from 'react';
import {
  MdPercent,
  MdDownload,
  MdFilterList,
  MdTrendingUp,
  MdStorefront,
  MdCategory,
} from 'react-icons/md';

export const CommissionReports = () => {
  const [period, setPeriod] = useState('Nov 2026');

  const [categoryBreakdown] = useState([
    { category: 'Electronics & Audio', grossGMV: '₹18,42,000', takeRate: '8.0%', commissionEarned: '₹1,47,360', margin: 'High' },
    { category: 'Fashion & Apparel', grossGMV: '₹12,80,500', takeRate: '10.0%', commissionEarned: '₹1,28,050', margin: 'Highest' },
    { category: 'Home & Kitchen', grossGMV: '₹8,24,000', takeRate: '11.0%', commissionEarned: '₹90,640', margin: 'Highest' },
    { category: 'Daily Grocery & Essentials', grossGMV: '₹5,14,000', takeRate: '6.5%', commissionEarned: '₹33,410', margin: 'Volume Driver' },
    { category: 'Beauty & Personal Care', grossGMV: '₹3,64,990', takeRate: '8.5%', commissionEarned: '₹31,024', margin: 'High' },
  ]);

  const [topSellersByCommission] = useState([
    { seller: 'Apex Tech Hub', category: 'Electronics', totalOrders: 1420, gmv: '₹18,45,900', commissionContributed: '₹1,47,672' },
    { seller: 'Zara Elite Fashion Hub', category: 'Fashion', totalOrders: 980, gmv: '₹12,80,500', commissionContributed: '₹1,28,050' },
    { seller: 'Puma Sports Outlet', category: 'Footwear', totalOrders: 420, gmv: '₹9,40,000', commissionContributed: '₹84,600' },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Platform Commission Audit & Reports</h2>
          <p className="text-muted mb-0">Detailed breakdown of marketplace monetisation by catalog verticals and vendor contribution.</p>
        </div>
        <div className="d-flex gap-2">
          <select className="form-select form-select-sm rounded-3 shadow-none border" value={period} onChange={(e) => setPeriod(e.target.value)}>
            <option value="Nov 2026">November 2026 (Current Cycle)</option>
            <option value="Oct 2026">October 2026</option>
            <option value="Q3 2026">Q3 FY2026-27</option>
          </select>
          <button className="btn btn-sm btn-outline-primary rounded-3 d-flex align-items-center gap-1 fw-semibold">
            <MdDownload size={16} /> Export Commission Report
          </button>
        </div>
      </div>

      {/* 3 Metric Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL COMMISSION ACCRUED</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">₹4,10,166</h3>
            <span className="small text-success fw-semibold mt-1 d-block">+14.6% vs previous month</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">BLENDED AVERAGE TAKE-RATE</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">8.42%</h3>
            <span className="small text-muted mt-1 d-block">Optimised across 6 categories</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOP CONTRIBUTING CATEGORY</span>
            <h3 className="fw-bold text-success mt-2 mb-0">Electronics (36%)</h3>
            <span className="small text-muted mt-1 d-block">₹1.47 Lakhs contributed</span>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Category-Wise Commission Table */}
        <div className="col-12 col-lg-7">
          <div className="admin-card p-4">
            <h5 className="fw-bold text-dark mb-1">Category Vertical Yield</h5>
            <p className="text-muted small mb-3">Gross bookings vs net commission revenue by business sector.</p>

            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Gross GMV</th>
                    <th>Take Rate</th>
                    <th>Earned Fee</th>
                    <th className="text-end">Margin</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryBreakdown.map((c, i) => (
                    <tr key={i}>
                      <td className="fw-semibold text-dark">{c.category}</td>
                      <td>{c.grossGMV}</td>
                      <td>
                        <span className="badge bg-primary-soft text-primary fw-bold px-2 py-1">{c.takeRate}</span>
                      </td>
                      <td className="fw-bold text-dark">{c.commissionEarned}</td>
                      <td className="text-end">
                        <span className="badge-pill-soft badge-success-soft small">{c.margin}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Top Vendor Contributors */}
        <div className="col-12 col-lg-5">
          <div className="admin-card p-4">
            <h5 className="fw-bold text-dark mb-1">Top Vendor Yield</h5>
            <p className="text-muted small mb-3">Vendors contributing the highest platform fees.</p>

            <div className="d-flex flex-column gap-3">
              {topSellersByCommission.map((s, idx) => (
                <div key={idx} className="p-3 bg-light rounded-3 border">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <h6 className="fw-bold text-dark mb-0">{s.seller}</h6>
                    <span className="badge bg-success-soft text-success fw-bold">{s.commissionContributed}</span>
                  </div>
                  <div className="d-flex justify-content-between text-muted small mt-1">
                    <span>{s.category} ({s.totalOrders} Orders)</span>
                    <span>GMV: {s.gmv}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommissionReports;
