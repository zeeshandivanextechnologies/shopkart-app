import React, { useState } from 'react';
import {
  MdStars,
  MdCheckCircle,
  MdAccountBalanceWallet,
  MdShoppingBag,
} from 'react-icons/md';

export const RewardPoints = () => {
  const [rewardStats] = useState({
    coinsInCirculation: '1,84,200 Coins',
    coinsRedeemed: '1,42,800 Coins',
    monetaryValue: '₹1,42,800',
    activeParticipants: '8,420 Shoppers',
  });

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Reward Coins & Loyalty Ledger</h2>
          <p className="text-muted mb-0">Customer coin earnings on completed purchases, redemption ratios and point expiry management.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">CIRCULATING COIN BALANCE</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">{rewardStats.coinsInCirculation}</h3>
            <span className="small text-muted mt-1 d-block">Held in user app wallets</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">REDEEMED ON PURCHASES</span>
            <h3 className="fw-bold text-success mt-2 mb-0">{rewardStats.monetaryValue}</h3>
            <span className="small text-muted mt-1 d-block">Saved by customers</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">ENGAGED CUSTOMERS</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">{rewardStats.activeParticipants}</h3>
            <span className="small text-success fw-semibold mt-1 d-block">Active coin earners</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">COIN VALUE EXCHANGE</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">1 Coin = ₹1</h3>
            <span className="small text-muted mt-1 d-block">Fixed redemption parity</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RewardPoints;
