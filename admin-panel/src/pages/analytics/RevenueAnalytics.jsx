import React from 'react';
import {
  MdAttachMoney,
  MdAccountBalance,
  MdPercent,
  MdArrowUpward,
  MdReceipt,
  MdTrendingUp,
} from 'react-icons/md';

export const RevenueAnalytics = () => {
  const revenueBreakdown = [
    { title: 'Platform Marketplace Commission (Avg 8.5%)', amount: '₹4,10,166', share: '64%', color: '#1E40AF' },
    { title: 'Logistics & Doorstep Delivery Fees', amount: '₹1,24,500', share: '19%', color: '#10B981' },
    { title: 'Sponsored Product Ads & Seller Tiers', amount: '₹72,800', share: '11%', color: '#F59E0B' },
    { title: 'Payment Gateway Convenience Fees', amount: '₹38,200', share: '6%', color: '#8B5CF6' },
  ];

  const payoutSettlements = [
    { vendor: 'Apex Tech Hub', gmv: '₹4,80,000', fee: '₹40,800', payout: '₹4,39,200', status: 'Settled', date: '21 Nov 2026' },
    { vendor: 'Zara Elite Fashion Store', gmv: '₹2,60,000', fee: '₹26,000', payout: '₹2,34,000', status: 'Settled', date: '20 Nov 2026' },
    { vendor: 'Puma Sports Official', gmv: '₹1,95,000', fee: '₹19,500', payout: '₹1,75,500', status: 'Processing', date: 'Today' },
    { vendor: 'Himalayan Organic Spices', gmv: '₹84,000', fee: '₹6,720', payout: '₹77,280', status: 'Pending Review', date: 'Today' },
  ];

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Revenue & Commission Analytics</h2>
          <p className="text-muted mb-0">Platform monetization metrics, take rate margins, seller payouts and net revenue.</p>
        </div>
        <div className="d-flex gap-2">
          <span className="badge bg-success-soft text-success px-3 py-2 rounded-pill fw-bold">
            Take Rate: 8.5%
          </span>
        </div>
      </div>

      {/* Top 4 Revenue Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">NET ADMIN REVENUE</span>
            <h3 className="fw-bold text-dark mt-2 mb-1">₹6,45,666</h3>
            <span className="small text-success fw-bold d-flex align-items-center gap-1">
              <MdArrowUpward /> +21.3% Net Growth
            </span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">COMMISSION EARNED</span>
            <h3 className="fw-bold text-dark mt-2 mb-1">₹4,10,166</h3>
            <span className="small text-primary fw-bold d-flex align-items-center gap-1">
              <MdPercent /> 8.5% blended commission
            </span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">SETTLED TO SELLERS</span>
            <h3 className="fw-bold text-dark mt-2 mb-1">₹41,79,824</h3>
            <span className="small text-muted" style={{ fontSize: '12px' }}>
              Instant T+2 Bank Transfer
            </span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">PENDING ESCROW HOLD</span>
            <h3 className="fw-bold text-dark mt-2 mb-1">₹2,52,780</h3>
            <span className="small text-warning fw-bold d-flex align-items-center gap-1">
              Under 7-Day Return Window
            </span>
          </div>
        </div>
      </div>

      {/* Revenue Streams Breakdown */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-lg-5">
          <div className="admin-card p-4 h-100">
            <h5 className="fw-bold text-dark mb-1">Revenue Monetization Streams</h5>
            <p className="text-muted small mb-4">How ShopKart generates income as a platform</p>

            <div className="d-flex flex-column gap-3">
              {revenueBreakdown.map((rev, idx) => (
                <div key={idx} className="p-3 bg-light rounded-3 border">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="fw-semibold text-dark small">{rev.title}</span>
                    <span className="fw-bold text-dark small">{rev.amount}</span>
                  </div>
                  <div className="d-flex align-items-center justify-content-between text-muted small mt-1">
                    <span>Contribution</span>
                    <span className="badge bg-primary text-white rounded-pill px-2">{rev.share}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Payout Settlements Table */}
        <div className="col-12 col-lg-7">
          <div className="admin-card p-4 h-100">
            <h5 className="fw-bold text-dark mb-1">Recent Seller Settlements</h5>
            <p className="text-muted small mb-3">Gross bookings vs platform fee deduction & net vendor disbursement</p>

            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Vendor / Merchant</th>
                    <th>Gross GMV</th>
                    <th>Admin Fee</th>
                    <th>Net Payout</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payoutSettlements.map((p, idx) => (
                    <tr key={idx}>
                      <td className="fw-semibold text-dark">{p.vendor}</td>
                      <td>{p.gmv}</td>
                      <td className="text-primary fw-bold">{p.fee}</td>
                      <td className="fw-bold text-dark">{p.payout}</td>
                      <td>
                        <span className={`badge-pill-soft ${
                          p.status === 'Settled' ? 'badge-success-soft' :
                          p.status === 'Processing' ? 'badge-primary-soft' : 'badge-warning-soft'
                        }`}>
                          {p.status}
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

export default RevenueAnalytics;
