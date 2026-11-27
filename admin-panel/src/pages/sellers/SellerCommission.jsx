import React, { useState } from 'react';
import {
  MdPercent,
  MdEdit,
  MdSave,
  MdCheckCircle,
  MdCategory,
  MdStorefront,
  MdTrendingUp,
  MdInfoOutline,
} from 'react-icons/md';

export const SellerCommission = () => {
  const [categoryCommissions, setCategoryCommissions] = useState([
    { id: 1, category: 'Electronics & Audio', standardRate: 8.0, minFee: '₹25', maxFee: '₹1,500' },
    { id: 2, category: 'Fashion & Apparel', standardRate: 10.0, minFee: '₹15', maxFee: '₹800' },
    { id: 3, category: 'Footwear & Sports', standardRate: 9.0, minFee: '₹20', maxFee: '₹900' },
    { id: 4, category: 'Grocery & Essentials', standardRate: 6.5, minFee: '₹5', maxFee: '₹300' },
    { id: 5, category: 'Home & Kitchen', standardRate: 11.0, minFee: '₹20', maxFee: '₹1,200' },
    { id: 6, category: 'Beauty & Personal Care', standardRate: 8.5, minFee: '₹10', maxFee: '₹600' },
  ]);

  const [vendorTiers, setVendorTiers] = useState([
    { tier: 'Diamond Partners (GMV > ₹25L/mo)', discount: '-1.5% off standard', activeSellers: 8, badgeColor: 'bg-primary' },
    { tier: 'Gold Sellers (GMV ₹10L - ₹25L/mo)', discount: '-0.75% off standard', activeSellers: 24, badgeColor: 'bg-warning text-dark' },
    { tier: 'Silver Regular Sellers (< ₹10L/mo)', discount: 'Standard category rate', activeSellers: 80, badgeColor: 'bg-secondary' },
  ]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleRateChange = (id, newRate) => {
    setCategoryCommissions(
      categoryCommissions.map((c) => (c.id === id ? { ...c, standardRate: parseFloat(newRate) || 0 } : c))
    );
  };

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Marketplace Commission Engine</h2>
          <p className="text-muted mb-0">Configure category-level take rates, vendor discount tiers and minimum deduction caps.</p>
        </div>
        <button
          onClick={handleSave}
          className="btn btn-primary rounded-3 fw-semibold px-4 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdSave size={18} /> Save Rate Rules
        </button>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Commission policies and deduction rules updated successfully across marketplace checkout engine!</span>
        </div>
      )}

      {/* Top 3 Stat Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">BLENDED TAKE RATE</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">8.42%</h3>
            <span className="small text-success fw-semibold mt-1 d-block">+0.3% vs last quarter</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">ESTIMATED MONTHLY COMMISSION</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">₹4,10,166</h3>
            <span className="small text-muted mt-1 d-block">On gross GMV of ₹48.25 Lakhs</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TIERED SELLERS</span>
            <h3 className="fw-bold text-warning mt-2 mb-0">32 High-Volume</h3>
            <span className="small text-muted mt-1 d-block">Enjoying loyalty take-rate rebates</span>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Category Commission Rates Table */}
        <div className="col-12 col-lg-8">
          <div className="admin-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h5 className="fw-bold text-dark mb-0">Category Take-Rate Structure</h5>
                <p className="text-muted small mb-0">Base commission percentage charged on successful delivered items.</p>
              </div>
            </div>

            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Category Vertical</th>
                    <th>Standard Rate (%)</th>
                    <th>Min Floor Fee</th>
                    <th>Max Cap Fee</th>
                    <th className="text-end">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryCommissions.map((cat) => (
                    <tr key={cat.id}>
                      <td className="fw-semibold text-dark">
                        <div className="d-flex align-items-center gap-2">
                          <MdCategory size={16} color="#1E40AF" />
                          {cat.category}
                        </div>
                      </td>
                      <td>
                        <div className="input-group input-group-sm" style={{ width: '110px' }}>
                          <input
                            type="number"
                            step="0.1"
                            className="form-control text-center fw-bold text-primary"
                            value={cat.standardRate}
                            onChange={(e) => handleRateChange(cat.id, e.target.value)}
                          />
                          <span className="input-group-text bg-light fw-bold">%</span>
                        </div>
                      </td>
                      <td className="text-muted small">{cat.minFee}</td>
                      <td className="text-muted small">{cat.maxFee}</td>
                      <td className="text-end">
                        <span className="badge-pill-soft badge-success-soft">Active Rule</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Vendor Volume Discount Tiers */}
        <div className="col-12 col-lg-4">
          <div className="admin-card p-4 mb-4">
            <h5 className="fw-bold text-dark mb-1">Volume Tier Incentive Tiers</h5>
            <p className="text-muted small mb-3">Encourages top sellers with volume-based commission discounts.</p>

            <div className="d-flex flex-column gap-3">
              {vendorTiers.map((t, idx) => (
                <div key={idx} className="p-3 bg-light rounded-3 border">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <h6 className="fw-bold text-dark mb-0" style={{ fontSize: '13px' }}>{t.tier}</h6>
                    <span className={`badge ${t.badgeColor} rounded-pill px-2`}>
                      {t.activeSellers} Stores
                    </span>
                  </div>
                  <div className="text-primary small fw-semibold mt-1">
                    {t.discount}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="admin-card p-4">
            <h6 className="fw-bold text-dark mb-2 d-flex align-items-center gap-1">
              <MdInfoOutline color="#1E40AF" /> Automated Calculation Policy
            </h6>
            <p className="text-muted small mb-0">
              When an order is placed, commission is computed immediately. If the customer initiates a valid refund or return within 7 days, commission is automatically credited back to the seller payout ledger.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerCommission;
