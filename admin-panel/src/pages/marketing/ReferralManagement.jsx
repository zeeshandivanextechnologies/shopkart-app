import React, { useState } from 'react';
import {
  MdShare,
  MdAttachMoney,
  MdCheckCircle,
  MdSave,
  MdPeople,
  MdCardGiftcard,
} from 'react-icons/md';

export const ReferralManagement = () => {
  const [settings, setSettings] = useState({
    referrerBonus: 100,
    refereeBonus: 100,
    minOrderValue: 499,
    rewardType: 'ShopKart Wallet Credit',
    expiryDays: 30,
    status: 'Active',
  });

  const [topReferrers] = useState([
    { rank: 1, name: 'Amit Sharma', referralsCount: 84, earnings: '₹8,400', city: 'Bengaluru' },
    { rank: 2, name: 'Pooja Verma', referralsCount: 62, earnings: '₹6,200', city: 'Mumbai' },
    { rank: 3, name: 'Rohan Mehra', referralsCount: 45, earnings: '₹4,500', city: 'Delhi' },
    { rank: 4, name: 'Siddharth Roy', referralsCount: 38, earnings: '₹3,800', city: 'Hyderabad' },
  ]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Customer Referral Program ("Refer & Earn")</h2>
          <p className="text-muted mb-0">Configure referral wallet cashback, invite link rewards and viral growth tracking.</p>
        </div>
        <button
          onClick={handleSave}
          className="btn btn-primary rounded-3 fw-semibold px-4 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdSave size={18} /> Update Program Rules
        </button>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Refer & Earn reward rules synchronized with mobile app referral engine!</span>
        </div>
      )}

      {/* Top 3 Referral Metrics */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL SUCCESSFUL REFERRALS</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">3,420 Users</h3>
            <span className="small text-success fw-semibold mt-1 d-block">+24% viral referral rate</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL WALLET REWARDS CREDITED</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">₹3,42,000</h3>
            <span className="small text-muted mt-1 d-block">Instant wallet balance</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">REPEAT PURCHASES FROM REFERRED</span>
            <h3 className="fw-bold text-success mt-2 mb-0">68.2%</h3>
            <span className="small text-muted mt-1 d-block">High retention lifetime value</span>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Referral Configuration Rules */}
        <div className="col-12 col-lg-6">
          <div className="admin-card p-4">
            <h5 className="fw-bold text-dark mb-1">Referral Reward Economics</h5>
            <p className="text-muted small mb-4">Amount given to inviter (referrer) and new sign-up friend (referee).</p>

            <div className="row g-3">
              <div className="col-12 col-sm-6">
                <label className="form-label small fw-semibold text-secondary">Referrer Cash Reward (₹) *</label>
                <div className="input-group">
                  <span className="input-group-text bg-light">₹</span>
                  <input
                    type="number"
                    className="form-control fw-bold text-primary"
                    value={settings.referrerBonus}
                    onChange={(e) => setSettings({ ...settings, referrerBonus: e.target.value })}
                  />
                </div>
                <span className="text-muted small">Credited after friend's 1st delivered order.</span>
              </div>

              <div className="col-12 col-sm-6">
                <label className="form-label small fw-semibold text-secondary">Referee (Friend) Discount (₹) *</label>
                <div className="input-group">
                  <span className="input-group-text bg-light">₹</span>
                  <input
                    type="number"
                    className="form-control fw-bold text-success"
                    value={settings.refereeBonus}
                    onChange={(e) => setSettings({ ...settings, refereeBonus: e.target.value })}
                  />
                </div>
                <span className="text-muted small">Instant sign-up voucher for first order.</span>
              </div>

              <div className="col-12 col-sm-6">
                <label className="form-label small fw-semibold text-secondary">Min Qualifying Order Value (₹) *</label>
                <div className="input-group">
                  <span className="input-group-text bg-light">₹</span>
                  <input
                    type="number"
                    className="form-control"
                    value={settings.minOrderValue}
                    onChange={(e) => setSettings({ ...settings, minOrderValue: e.target.value })}
                  />
                </div>
              </div>

              <div className="col-12 col-sm-6">
                <label className="form-label small fw-semibold text-secondary">Wallet Credit Expiry (Days)</label>
                <input
                  type="number"
                  className="form-control"
                  value={settings.expiryDays}
                  onChange={(e) => setSettings({ ...settings, expiryDays: e.target.value })}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Top Community Referrers */}
        <div className="col-12 col-lg-6">
          <div className="admin-card p-4">
            <h5 className="fw-bold text-dark mb-3">Top Referral Champions</h5>
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Customer Name</th>
                    <th>Successful Invites</th>
                    <th className="text-end">Wallet Earned</th>
                  </tr>
                </thead>
                <tbody>
                  {topReferrers.map((ref) => (
                    <tr key={ref.rank}>
                      <td className="fw-bold text-primary">#{ref.rank}</td>
                      <td>
                        <div className="fw-bold text-dark">{ref.name}</div>
                        <span className="text-muted small">{ref.city}</span>
                      </td>
                      <td className="fw-semibold text-dark">{ref.referralsCount} friends</td>
                      <td className="text-end fw-bold text-success">{ref.earnings}</td>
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

export default ReferralManagement;
