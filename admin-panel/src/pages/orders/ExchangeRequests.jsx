import React, { useState } from 'react';
import {
  MdAutorenew,
  MdCheckCircle,
  MdCancel,
  MdSearch,
  MdStorefront,
} from 'react-icons/md';

export const ExchangeRequests = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [exchanges, setExchanges] = useState([
    {
      id: 'EXC-301',
      orderId: 'ORD-89209',
      customer: 'Rahul Sharma',
      phone: '+91 9811223344',
      product: 'Men Slim Fit Checked Formal Shirt (Navy)',
      seller: 'Zara Elite Fashion',
      requestedExchange: 'Size 40 (M) ➔ Size 42 (L)',
      reason: 'Chest fit is slightly tight, need 1 size larger',
      date: '21 Nov 2026',
      status: 'Pending Vendor Approval',
    },
    {
      id: 'EXC-302',
      orderId: 'ORD-89198',
      customer: 'Priya Verma',
      phone: '+91 9722334455',
      product: 'Nike Air Max 270 React Running Shoes',
      seller: 'Nike Official Store',
      requestedExchange: 'Color: Blue ➔ Color: Triple Black',
      reason: 'Color preference mismatch with gym gear',
      date: '20 Nov 2026',
      status: 'Replacement Dispatched',
    },
  ]);

  const handleAction = (id, newStatus) => {
    setExchanges(
      exchanges.map((e) => (e.id === id ? { ...e, status: newStatus } : e))
    );
  };

  const filtered = exchanges.filter((e) =>
    e.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.product.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <div className="d-flex align-items-center gap-2">
            <h2 className="fw-bold mb-0 text-dark">Customer Exchange Requests</h2>
            <span className="badge bg-warning text-dark rounded-pill px-3 py-1 fw-bold">
              {filtered.length} Requests
            </span>
          </div>
          <p className="text-muted mb-0">Oversee size, color and variant replacement requests between customers and sellers.</p>
        </div>
      </div>

      <div className="admin-card p-3 mb-4">
        <div className="d-flex align-items-center bg-light rounded-3 px-3 py-2 border" style={{ maxWidth: '420px' }}>
          <MdSearch size={18} color="#64748B" className="me-2" />
          <input
            type="text"
            className="form-control form-control-sm bg-transparent border-0 p-0 shadow-none"
            placeholder="Search exchange ID, order ID, customer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="admin-card p-4">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Exchange ID & Date</th>
                <th>Order ID & Customer</th>
                <th>Purchased Product</th>
                <th>Requested Swap</th>
                <th>Merchant</th>
                <th>Status</th>
                <th className="text-end">Admin Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="fw-bold text-primary">{item.id}</div>
                    <div className="text-muted small">{item.date}</div>
                  </td>
                  <td>
                    <div className="fw-bold text-dark">{item.orderId}</div>
                    <div className="text-secondary small">{item.customer}</div>
                  </td>
                  <td style={{ maxWidth: '200px' }}>
                    <div className="fw-semibold text-dark text-truncate">{item.product}</div>
                    <div className="text-muted small"><em>"{item.reason}"</em></div>
                  </td>
                  <td>
                    <span className="badge bg-primary-soft text-primary fw-bold">
                      {item.requestedExchange}
                    </span>
                  </td>
                  <td className="text-secondary small">{item.seller}</td>
                  <td>
                    <span
                      className={`badge-pill-soft ${
                        item.status.includes('Dispatched')
                          ? 'badge-success-soft'
                          : 'badge-warning-soft'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="text-end">
                    <div className="d-flex justify-content-end gap-1">
                      <button
                        className="btn btn-sm btn-success rounded-2 px-2 py-1 fw-bold"
                        onClick={() => handleAction(item.id, 'Approved & Dispatched')}
                      >
                        Approve
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger rounded-2 px-2 py-1 fw-semibold"
                        onClick={() => handleAction(item.id, 'Rejected by Admin')}
                      >
                        Reject
                      </button>
                    </div>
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

export default ExchangeRequests;
