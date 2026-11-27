import React, { useState } from 'react';
import {
  MdAttachMoney,
  MdAccountBalance,
  MdSearch,
  MdCheckCircle,
  MdHourglassTop,
  MdPayment,
  MdArrowUpward,
  MdFilterList,
  MdDownload,
} from 'react-icons/md';

export const SellerPayments = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const [settlements, setSettlements] = useState([
    {
      id: 'PAY-8901',
      seller: 'Apex Tech Hub',
      sellerId: 'SLR-801',
      period: '01 Nov - 15 Nov 2026',
      grossGMV: '₹4,80,000',
      commission: '₹38,400',
      logisticsFee: '₹12,400',
      netPayout: '₹4,29,200',
      bankRef: 'UTR98124018240',
      date: '17 Nov 2026',
      status: 'Settled',
    },
    {
      id: 'PAY-8902',
      seller: 'Zara Elite Fashion Hub',
      sellerId: 'SLR-802',
      period: '01 Nov - 15 Nov 2026',
      grossGMV: '₹2,60,000',
      commission: '₹26,000',
      logisticsFee: '₹8,200',
      netPayout: '₹2,25,800',
      bankRef: 'UTR98124018241',
      date: '17 Nov 2026',
      status: 'Settled',
    },
    {
      id: 'PAY-8903',
      seller: 'Puma Sports Outlet',
      sellerId: 'SLR-804',
      period: '01 Nov - 15 Nov 2026',
      grossGMV: '₹1,95,000',
      commission: '₹17,550',
      logisticsFee: '₹6,100',
      netPayout: '₹1,71,350',
      bankRef: 'Processing ACH Batch',
      date: '21 Nov 2026',
      status: 'Processing',
    },
    {
      id: 'PAY-8904',
      seller: 'Bella Organic Cosmetics',
      sellerId: 'SLR-806',
      period: '01 Nov - 15 Nov 2026',
      grossGMV: '₹1,20,000',
      commission: '₹10,200',
      logisticsFee: '₹4,100',
      netPayout: '₹1,05,700',
      bankRef: 'Hold (Bank Verification)',
      date: '21 Nov 2026',
      status: 'Pending',
    },
  ]);

  const [actionSuccess, setActionSuccess] = useState('');

  const handleReleasePayout = (id, seller) => {
    setSettlements(
      settlements.map((s) => (s.id === id ? { ...s, status: 'Settled', bankRef: 'UTR' + Math.floor(100000000000 + Math.random() * 900000000000) } : s))
    );
    setActionSuccess(`Settlement for "${seller}" released and UTR generated!`);
    setTimeout(() => setActionSuccess(''), 3000);
  };

  const filtered = settlements.filter((s) => {
    const matchesSearch =
      s.seller.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.sellerId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      {/* Page Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Seller Payouts & Settlements</h2>
          <p className="text-muted mb-0">Bi-weekly escrow release, net settlement disbursement and bank UTR tracking.</p>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-primary rounded-3 d-flex align-items-center gap-1 fw-semibold">
            <MdDownload size={16} /> Export Bank CSV
          </button>
          <button className="btn btn-primary rounded-3 fw-semibold" style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}>
            ⚡ Initiate Bulk Transfer
          </button>
        </div>
      </div>

      {actionSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* 4 Settlement Stat Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL DISBURSED TO SELLERS</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">₹41,79,824</h3>
            <span className="small text-success fw-semibold mt-1 d-block">100% on-time T+2 cycle</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">PROCESSING CURRENT BATCH</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">₹1,71,350</h3>
            <span className="small text-muted mt-1 d-block">Clearing via NEFT/RTGS</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">ON HOLD (RETURN WINDOW)</span>
            <h3 className="fw-bold text-warning mt-2 mb-0">₹1,05,700</h3>
            <span className="small text-muted mt-1 d-block">1 store verification pending</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">ADMIN COMMISSION RETAINED</span>
            <h3 className="fw-bold text-success mt-2 mb-0">₹4,10,166</h3>
            <span className="small text-muted mt-1 d-block">Net platform profit</span>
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
                placeholder="Search by vendor name, Payout ID or Seller ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-12 col-sm-6 col-md-3 col-lg-3">
            <select
              className="form-select shadow-none"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Settlement Status</option>
              <option value="Settled">Settled (Transferred)</option>
              <option value="Processing">Processing in Bank</option>
              <option value="Pending">Pending / On Hold</option>
            </select>
          </div>
          <div className="col-12 col-sm-6 col-md-3 col-lg-2 text-end">
            <span className="text-muted small fw-semibold">
              Showing <strong>{filtered.length}</strong> settlements
            </span>
          </div>
        </div>
      </div>

      {/* Settlements Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Payout Batch ID</th>
                <th>Merchant / Store</th>
                <th>Settlement Cycle</th>
                <th>Gross GMV</th>
                <th>Commission</th>
                <th>Logistics Fee</th>
                <th>Net Payout</th>
                <th>Bank UTR Ref</th>
                <th>Status</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td className="fw-bold text-primary">{s.id}</td>
                  <td>
                    <div className="fw-bold text-dark">{s.seller}</div>
                    <span className="text-muted small" style={{ fontSize: '11px' }}>{s.sellerId}</span>
                  </td>
                  <td className="text-muted small">{s.period}</td>
                  <td className="fw-bold text-dark">{s.grossGMV}</td>
                  <td className="text-primary fw-semibold">{s.commission}</td>
                  <td className="text-secondary small">{s.logisticsFee}</td>
                  <td className="fw-bold text-success" style={{ fontSize: '14.5px' }}>{s.netPayout}</td>
                  <td className="text-muted small" style={{ fontFamily: 'monospace' }}>{s.bankRef}</td>
                  <td>
                    <span
                      className={`badge-pill-soft ${
                        s.status === 'Settled'
                          ? 'badge-success-soft'
                          : s.status === 'Processing'
                          ? 'badge-primary-soft'
                          : 'badge-warning-soft'
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="text-end">
                    {s.status !== 'Settled' ? (
                      <button
                        onClick={() => handleReleasePayout(s.id, s.seller)}
                        className="btn btn-sm btn-primary rounded-2 px-2 py-1 fw-semibold"
                        style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF', fontSize: '12px' }}
                      >
                        Release UTR
                      </button>
                    ) : (
                      <span className="text-success small fw-semibold">✓ Paid</span>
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

export default SellerPayments;
