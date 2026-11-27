import React, { useState } from 'react';
import {
  MdAttachMoney,
  MdCheckCircle,
  MdHourglassTop,
  MdCancel,
  MdSearch,
  MdAccountBalance,
} from 'react-icons/md';

export const RefundManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [refunds, setRefunds] = useState([
    {
      id: 'REF-801',
      orderId: 'ORD-89205',
      customer: 'Vikram Joshi',
      amount: '₹1,450',
      reason: 'Cancelled before courier pickup',
      mode: 'Original Source (UPI)',
      status: 'Processed & Settled',
      date: '20 Nov 2026',
      arnNumber: 'ARN-908123049182',
    },
    {
      id: 'REF-802',
      orderId: 'ORD-89204',
      customer: 'Kavita Sundaram',
      amount: '₹2,499',
      reason: 'Returned item received at warehouse',
      mode: 'Bank Account Transfer',
      status: 'Processing (T+1)',
      date: '21 Nov 2026',
      arnNumber: 'Pending Bank ACK',
    },
    {
      id: 'REF-803',
      orderId: 'ORD-89182',
      customer: 'Ananya Roy',
      amount: '₹3,200',
      reason: 'Damaged item reported by buyer',
      mode: 'ShopKart Wallet Credit',
      status: 'Processed & Settled',
      date: '19 Nov 2026',
      arnNumber: 'WAL-CREDIT-78192',
    },
  ]);

  const handleApproveRefund = (id) => {
    setRefunds(
      refunds.map((r) =>
        r.id === id ? { ...r, status: 'Processed & Settled', arnNumber: 'ARN-' + Math.floor(100000000000 + Math.random() * 900000000000) } : r
      )
    );
  };

  const filtered = refunds.filter((r) =>
    r.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <div className="d-flex align-items-center gap-2">
            <h2 className="fw-bold mb-0 text-dark">Refund & Reversal Settlements</h2>
            <span className="badge bg-success-soft text-success rounded-pill px-3 py-1 fw-bold">
              Instant Bank Processing
            </span>
          </div>
          <p className="text-muted mb-0">Track customer refund claims, reverse payment gateway transactions and bank ARN tracking.</p>
        </div>
      </div>

      {/* 3 Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL REFUNDS PROCESSED</span>
            <h3 className="fw-bold text-dark mt-2 mb-1">₹7,149</h3>
            <span className="small text-success fw-bold">100% SLA Disbursed</span>
          </div>
        </div>
        <div className="col-12 col-sm-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">PENDING GATEWAY SETTLEMENT</span>
            <h3 className="fw-bold text-warning mt-2 mb-1">₹2,499</h3>
            <span className="small text-warning fw-bold">Under Bank clearing cycle</span>
          </div>
        </div>
        <div className="col-12 col-sm-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">AVG. REFUND VELOCITY</span>
            <h3 className="fw-bold text-primary mt-2 mb-1">4.2 Hours</h3>
            <span className="small text-primary fw-bold">Instant UPI Source Credit</span>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="admin-card p-4">
        <div className="d-flex align-items-center bg-light rounded-3 px-3 py-2 border mb-3" style={{ maxWidth: '420px' }}>
          <MdSearch size={18} color="#64748B" className="me-2" />
          <input
            type="text"
            className="form-control form-control-sm bg-transparent border-0 p-0 shadow-none"
            placeholder="Search refund ID, order ID, customer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Refund ID & Date</th>
                <th>Order ID & Customer</th>
                <th>Refund Amount</th>
                <th>Reason</th>
                <th>Credit Destination</th>
                <th>Status</th>
                <th>Bank ARN Reference</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td>
                    <div className="fw-bold text-primary">{r.id}</div>
                    <div className="text-muted small">{r.date}</div>
                  </td>
                  <td>
                    <div className="fw-bold text-dark">{r.orderId}</div>
                    <div className="text-secondary small">{r.customer}</div>
                  </td>
                  <td className="fw-bold text-danger fs-6">{r.amount}</td>
                  <td className="text-secondary small" style={{ maxWidth: '180px' }}>{r.reason}</td>
                  <td><span className="badge bg-light text-dark border small">{r.mode}</span></td>
                  <td>
                    <span
                      className={`badge-pill-soft ${
                        r.status.includes('Settled')
                          ? 'badge-success-soft'
                          : 'badge-warning-soft'
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="font-monospace text-muted small">{r.arnNumber}</td>
                  <td className="text-end">
                    {r.status.includes('Processing') ? (
                      <button
                        className="btn btn-sm btn-primary rounded-2 px-3 fw-bold"
                        onClick={() => handleApproveRefund(r.id)}
                      >
                        Authorize Disbursal
                      </button>
                    ) : (
                      <span className="badge bg-success-soft text-success small">Done ✓</span>
                    )}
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

export default RefundManagement;
