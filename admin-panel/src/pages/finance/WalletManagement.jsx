import React, { useState } from 'react';
import {
  MdAccountBalanceWallet,
  MdSearch,
  MdAdd,
  MdCheckCircle,
  MdCardGiftcard,
  MdHistory,
  MdAttachMoney,
} from 'react-icons/md';

export const WalletManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const [wallets, setWallets] = useState([
    {
      userId: 'CST-201',
      userName: 'Aman Gupta',
      phone: '+91 98110 23456',
      balance: '₹1,450',
      totalCashbackEarned: '₹3,200',
      totalSpent: '₹1,750',
      status: 'Active',
      lastTransaction: '21 Nov 2026 (Referral Bonus +₹100)',
    },
    {
      userId: 'CST-202',
      userName: 'Priya Verma',
      phone: '+91 98450 78901',
      balance: '₹890',
      totalCashbackEarned: '₹2,400',
      totalSpent: '₹1,510',
      status: 'Active',
      lastTransaction: '20 Nov 2026 (Order Checkout -₹500)',
    },
    {
      userId: 'CST-203',
      userName: 'Mohammad Zeeshan',
      phone: '+91 97410 88990',
      balance: '₹2,100',
      totalCashbackEarned: '₹4,500',
      totalSpent: '₹2,400',
      status: 'Active',
      lastTransaction: '18 Nov 2026 (Return Refund +₹850)',
    },
    {
      userId: 'CST-204',
      userName: 'Rahul Sharma',
      phone: '+91 98111 22334',
      balance: '₹350',
      totalCashbackEarned: '₹1,100',
      totalSpent: '₹750',
      status: 'Active',
      lastTransaction: '15 Nov 2026 (Festive Scratch Card +₹50)',
    },
  ]);

  const [showCreditModal, setShowCreditModal] = useState(false);
  const [targetUser, setTargetUser] = useState('Aman Gupta');
  const [creditAmount, setCreditAmount] = useState('200');
  const [creditReason, setCreditReason] = useState('Promotional Goodwill Credit');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddCredit = (e) => {
    e.preventDefault();
    setSuccessMsg(`Successfully credited ₹${creditAmount} to ${targetUser}'s ShopKart Wallet!`);
    setShowCreditModal(false);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const filtered = wallets.filter(
    (w) =>
      w.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.userId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Customer Wallet & Store Credits</h2>
          <p className="text-muted mb-0">Manage customer store cash, instant refund credits and promotional wallet airdrops.</p>
        </div>
        <button
          onClick={() => setShowCreditModal(true)}
          className="btn btn-primary rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdAdd size={20} /> Credit Customer Wallet
        </button>
      </div>

      {successMsg && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Top 3 Stat Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL OUTSTANDING WALLET ESCROW</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">₹4,79,800</h3>
            <span className="small text-muted mt-1 d-block">Held across 8,420 user accounts</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">WALLET CHECKOUT USAGE</span>
            <h3 className="fw-bold text-success mt-2 mb-0">34.2% Carts</h3>
            <span className="small text-success fw-semibold mt-1 d-block">Zero gateway fee incurred</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">INSTANT REFUND ACCEPTANCE</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">94.8% Users</h3>
            <span className="small text-muted mt-1 d-block">Prefer wallet over 5-day bank delay</span>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="admin-card p-3 mb-4">
        <div className="input-group">
          <span className="input-group-text bg-light border-end-0">
            <MdSearch size={19} color="#64748B" />
          </span>
          <input
            type="text"
            className="form-control border-start-0 shadow-none ps-0"
            placeholder="Search wallet ledger by customer name, mobile phone or User ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Wallets Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Customer / User</th>
                <th>Mobile Number</th>
                <th>Current Balance</th>
                <th>Lifetime Cashback</th>
                <th>Redeemed on Orders</th>
                <th>Recent Activity</th>
                <th className="text-end">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((w) => (
                <tr key={w.userId}>
                  <td>
                    <div className="fw-bold text-dark">{w.userName}</div>
                    <span className="text-muted small" style={{ fontSize: '11px' }}>ID: {w.userId}</span>
                  </td>
                  <td className="text-muted small">{w.phone}</td>
                  <td>
                    <span className="fw-bold text-success fs-6">{w.balance}</span>
                  </td>
                  <td className="fw-semibold text-primary">{w.totalCashbackEarned}</td>
                  <td className="fw-semibold text-secondary">{w.totalSpent}</td>
                  <td className="text-muted small">{w.lastTransaction}</td>
                  <td className="text-end">
                    <span className="badge-pill-soft badge-success-soft">{w.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Credit Modal */}
      {showCreditModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(3px)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
              <div className="modal-header text-white p-3" style={{ background: 'linear-gradient(135deg, #1E40AF, #3B82F6)' }}>
                <h5 className="modal-title fw-bold">Manual Wallet Credit</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowCreditModal(false)} />
              </div>
              <form onSubmit={handleAddCredit}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Target Customer *</label>
                    <select
                      className="form-select"
                      value={targetUser}
                      onChange={(e) => setTargetUser(e.target.value)}
                    >
                      <option value="Aman Gupta">Aman Gupta (+91 98110 23456)</option>
                      <option value="Priya Verma">Priya Verma (+91 98450 78901)</option>
                      <option value="Mohammad Zeeshan">Mohammad Zeeshan (+91 97410 88990)</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Credit Amount (₹) *</label>
                    <input
                      type="number"
                      required
                      className="form-control fw-bold text-success fs-5"
                      value={creditAmount}
                      onChange={(e) => setCreditAmount(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Credit Reason / Ledger Audit Note</label>
                    <input
                      type="text"
                      className="form-control"
                      value={creditReason}
                      onChange={(e) => setCreditReason(e.target.value)}
                    />
                  </div>
                </div>
                <div className="modal-footer bg-light p-3">
                  <button type="button" className="btn btn-outline-secondary rounded-3" onClick={() => setShowCreditModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary rounded-3 fw-bold" style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}>
                    Credit Wallet Now
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WalletManagement;
