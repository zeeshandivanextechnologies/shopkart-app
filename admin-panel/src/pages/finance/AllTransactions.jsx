import React, { useState } from 'react';
import {
  MdAccountBalanceWallet,
  MdSearch,
  MdDownload,
  MdArrowUpward,
  MdArrowDownward,
  MdFilterList,
  MdReceipt,
  MdCreditCard,
} from 'react-icons/md';

export const AllTransactions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');

  const [transactions, setTransactions] = useState([
    {
      id: 'TXN-90214',
      orderId: 'ORD-89210',
      user: 'Mohammad Zeeshan',
      method: 'UPI (Google Pay)',
      amount: '₹14,999',
      type: 'Customer Payment',
      flow: 'INFLOW',
      gatewayRef: 'pay_Nz9K4L1a0bc',
      date: '21 Nov 2026, 02:40 PM',
      status: 'Success',
    },
    {
      id: 'TXN-90213',
      orderId: 'ORD-89209',
      user: 'Rahul Sharma',
      method: 'Credit Card (HDFC Visa)',
      amount: '₹3,450',
      type: 'Customer Payment',
      flow: 'INFLOW',
      gatewayRef: 'pay_Nz8J3K9z9ya',
      date: '21 Nov 2026, 01:15 PM',
      status: 'Success',
    },
    {
      id: 'TXN-90212',
      orderId: 'REF-4012',
      user: 'Sneha Patel',
      method: 'Direct Bank NEFT',
      amount: '₹8,990',
      type: 'Customer Refund',
      flow: 'OUTFLOW',
      gatewayRef: 'ref_Mz2K1L0a8qa',
      date: '21 Nov 2026, 11:20 AM',
      status: 'Processed',
    },
    {
      id: 'TXN-90211',
      orderId: 'SETTLE-801',
      user: 'Apex Tech Hub (Vendor)',
      method: 'Razorpay Route (NEFT)',
      amount: '₹4,29,200',
      type: 'Seller Settlement',
      flow: 'OUTFLOW',
      gatewayRef: 'pout_Kz7L9O1q4mn',
      date: '20 Nov 2026, 05:45 PM',
      status: 'Success',
    },
    {
      id: 'TXN-90210',
      orderId: 'ORD-89208',
      user: 'Priya Verma',
      method: 'ShopKart Wallet Credit',
      amount: '₹2,899',
      type: 'Wallet Debit',
      flow: 'INFLOW',
      gatewayRef: 'wal_77819203112',
      date: '20 Nov 2026, 03:10 PM',
      status: 'Success',
    },
  ]);

  const filtered = transactions.filter((t) => {
    const matchesSearch =
      t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.gatewayRef.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'ALL' || t.flow === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">All Financial Transactions & Cash Flow</h2>
          <p className="text-muted mb-0">Master audit ledger of gross customer deposits, gateway authorizations and vendor disbursements.</p>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-primary rounded-3 d-flex align-items-center gap-1 fw-semibold">
            <MdDownload size={16} /> Export Financial Ledger CSV
          </button>
        </div>
      </div>

      {/* 4 Stat Strips */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL GROSS INFLOW (GMV)</span>
            <h3 className="fw-bold text-success mt-2 mb-0">₹48,25,490</h3>
            <span className="small text-success fw-semibold mt-1 d-block">+18.4% month-over-month</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">SETTLEMENT OUTFLOW</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">₹41,79,824</h3>
            <span className="small text-muted mt-1 d-block">Vendor disbursements T+2</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL REFUND DEBITS</span>
            <h3 className="fw-bold text-danger mt-2 mb-0">₹82,400</h3>
            <span className="small text-muted mt-1 d-block">1.7% refund dispute rate</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">NET RETAINED ADMIN PROFIT</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">₹5,63,266</h3>
            <span className="small text-success fw-semibold mt-1 d-block">Commissions + Delivery Margins</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="admin-card p-3 mb-4">
        <div className="row g-2 align-items-center">
          <div className="col-12 col-md-6 col-lg-7">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <MdSearch size={19} color="#64748B" />
              </span>
              <input
                type="text"
                className="form-control border-start-0 shadow-none ps-0"
                placeholder="Search by Transaction ID, Order Reference, Gateway UTR or Party..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-12 col-sm-6 col-md-3 col-lg-3">
            <select
              className="form-select shadow-none"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="ALL">All Cash Flows</option>
              <option value="INFLOW">Inflows (Customer Purchases)</option>
              <option value="OUTFLOW">Outflows (Payouts & Refunds)</option>
            </select>
          </div>
          <div className="col-12 col-sm-6 col-md-3 col-lg-2 text-end">
            <span className="text-muted small fw-semibold">
              Showing <strong>{filtered.length}</strong> records
            </span>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Transaction Ref</th>
                <th>Order / Context</th>
                <th>Party / Counterpart</th>
                <th>Payment Mode</th>
                <th>Gateway Reference</th>
                <th>Amount</th>
                <th>Timing</th>
                <th className="text-end">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td className="fw-bold text-primary">{t.id}</td>
                  <td>
                    <span className="badge bg-light text-dark border">{t.orderId}</span>
                    <div className="text-muted small" style={{ fontSize: '11px' }}>{t.type}</div>
                  </td>
                  <td className="fw-semibold text-dark">{t.user}</td>
                  <td>
                    <div className="d-flex align-items-center gap-1 small text-secondary">
                      <MdCreditCard size={15} color="#1E40AF" /> {t.method}
                    </div>
                  </td>
                  <td className="text-muted small font-monospace">{t.gatewayRef}</td>
                  <td>
                    <span
                      className={`fw-bold fs-6 ${
                        t.flow === 'INFLOW' ? 'text-success' : 'text-danger'
                      }`}
                    >
                      {t.flow === 'INFLOW' ? '+' : '-'}{t.amount}
                    </span>
                  </td>
                  <td className="text-muted small">{t.date}</td>
                  <td className="text-end">
                    <span className="badge-pill-soft badge-success-soft">
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllTransactions;
