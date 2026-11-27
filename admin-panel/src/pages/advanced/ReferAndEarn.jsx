import React, { useState } from 'react';
import {
  MdShare,
  MdPeople,
  MdCheckCircle,
  MdAttachMoney,
  MdDownload,
} from 'react-icons/md';

export const ReferAndEarn = () => {
  const [stats] = useState({
    activeReferrals: 3420,
    totalWalletCashbackDisbursed: '₹3,42,000',
    avgReferralsPerUser: '2.4',
    conversionRate: '28.4%',
  });

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Refer & Earn Viral Engine</h2>
          <p className="text-muted mb-0">Viral invitation links, friend-invitation cashback wallet economics and referral tracking.</p>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL SUCCESSFUL REFERRALS</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">{stats.activeReferrals} Users</h3>
            <span className="small text-success fw-semibold mt-1 d-block">+24% month-over-month</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">WALLET CASHBACK DISTRIBUTED</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">{stats.totalWalletCashbackDisbursed}</h3>
            <span className="small text-muted mt-1 d-block">Instant wallet balance</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">INVITATION CONVERSION</span>
            <h3 className="fw-bold text-success mt-2 mb-0">{stats.conversionRate}</h3>
            <span className="small text-muted mt-1 d-block">Click-to-install efficiency</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">AVG INVITES PER ADVOCATE</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">{stats.avgReferralsPerUser} Friends</h3>
            <span className="small text-muted mt-1 d-block">High viral coefficient</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferAndEarn;
