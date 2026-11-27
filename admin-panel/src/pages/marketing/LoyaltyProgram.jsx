import React, { useState } from 'react';
import {
  MdMilitaryTech,
  MdSave,
  MdCheckCircle,
  MdStars,
  MdCardGiftcard,
  MdLoyalty,
} from 'react-icons/md';

export const LoyaltyProgram = () => {
  const [tiers, setTiers] = useState([
    {
      tierName: 'Silver Member',
      minSpend: '₹0 - ₹4,999',
      multiplier: '1x Points (₹100 = 1 Coin)',
      perks: 'Standard Customer Support, Birthday Special Discount',
      activeUsers: 9420,
      badgeColor: 'bg-secondary',
    },
    {
      tierName: 'Gold Elite',
      minSpend: '₹5,000 - ₹19,999',
      multiplier: '2x Points (₹100 = 2 Coins)',
      perks: 'Free Delivery on all orders, Priority Support, Early Access to Flash Sales',
      activeUsers: 3840,
      badgeColor: 'bg-warning text-dark',
    },
    {
      tierName: 'Diamond VIP',
      minSpend: '₹20,000+ Lifetime Spend',
      multiplier: '3x Points (₹100 = 3 Coins)',
      perks: 'Dedicated Account Concierge, Instant No-Questions Returns, VIP Member Lounge',
      activeUsers: 1630,
      badgeColor: 'bg-primary',
    },
  ]);

  const [coinValue, setCoinValue] = useState(1); // 1 Coin = ₹1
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
          <h2 className="fw-bold mb-1 text-dark">Customer Loyalty Program ("ShopKart Coins")</h2>
          <p className="text-muted mb-0">Reward repeat purchases with loyalty coins, tier privileges and redeemable wallet cash.</p>
        </div>
        <button
          onClick={handleSave}
          className="btn btn-primary rounded-3 fw-semibold px-4 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdSave size={18} /> Save Tier Privileges
        </button>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Loyalty rules and coin conversion parameters updated successfully!</span>
        </div>
      )}

      {/* Top Stat Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL REWARD COINS CIRCULATING</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">1.84 Lakh Coins</h3>
            <span className="small text-muted mt-1 d-block">1 Coin = ₹1 redemption value</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">COINS REDEEMED AT CHECKOUT</span>
            <h3 className="fw-bold text-success mt-2 mb-0">₹1,42,800</h3>
            <span className="small text-muted mt-1 d-block">Saved by customers on purchases</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">VIP RETENTION RATE</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">89.4%</h3>
            <span className="small text-success fw-semibold mt-1 d-block">Highest customer lifetime spend</span>
          </div>
        </div>
      </div>

      {/* Loyalty Tiers Grid */}
      <div className="row g-4">
        {tiers.map((t, idx) => (
          <div key={idx} className="col-12 col-lg-4">
            <div className="admin-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className={`badge ${t.badgeColor} rounded-pill px-3 py-1 fw-bold fs-6`}>
                    {t.tierName}
                  </span>
                  <span className="text-muted small">{t.activeUsers.toLocaleString()} Members</span>
                </div>

                <div className="text-muted small mb-1">Qualifying Spend:</div>
                <h5 className="fw-bold text-dark mb-3">{t.minSpend}</h5>

                <div className="p-3 bg-light rounded-3 mb-3 border">
                  <div className="small fw-semibold text-primary mb-1">Coin Multiplier:</div>
                  <div className="fw-bold text-dark small">{t.multiplier}</div>
                </div>

                <div className="small fw-semibold text-dark mb-1">Exclusive Privileges:</div>
                <p className="text-muted small">{t.perks}</p>
              </div>

              <div className="pt-3 border-top text-end">
                <span className="badge-pill-soft badge-success-soft small">Active Tier</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoyaltyProgram;
