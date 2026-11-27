import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  MdBlock,
  MdCheckCircle,
  MdSearch,
  MdShield,
  MdWarning,
} from 'react-icons/md';

export const BlockUnblockCustomer = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const targetId = searchParams.get('id');

  const [searchTerm, setSearchTerm] = useState('');
  const [customers, setCustomers] = useState([
    { id: 'CUST-1001', name: 'Mohammad Zeeshan', email: 'zeeshandivanextechnologies@gmail.com', phone: '+91 8290818632', status: 'Active', reason: 'N/A' },
    { id: 'CUST-1002', name: 'Rahul Sharma', email: 'rahul.sharma@gmail.com', phone: '+91 9811223344', status: 'Active', reason: 'N/A' },
    { id: 'CUST-1003', name: 'Priya Verma', email: 'priya.verma@gmail.com', phone: '+91 9722334455', status: 'Active', reason: 'N/A' },
    { id: 'CUST-1004', name: 'Aman Gupta', email: 'aman.gupta@gmail.com', phone: '+91 9633445566', status: 'Active', reason: 'N/A' },
    { id: 'CUST-1005', name: 'Vikram Joshi', email: 'vikram.j@gmail.com', phone: '+91 9455667788', status: 'Blocked', reason: 'Repeated COD refusal at delivery doorstep' },
  ]);

  const toggleStatus = (id) => {
    const cust = customers.find((c) => c.id === id);
    if (!cust) return;

    if (cust.status === 'Active') {
      const reason = prompt('Please enter the reason for blocking this customer account:', 'Suspicious COD cancellations or policy violation');
      if (reason) {
        setCustomers(
          customers.map((c) => (c.id === id ? { ...c, status: 'Blocked', reason } : c))
        );
      }
    } else {
      if (window.confirm(`Unblock customer ${cust.name}? They will be able to log in and order again.`)) {
        setCustomers(
          customers.map((c) => (c.id === id ? { ...c, status: 'Active', reason: 'N/A' } : c))
        );
      }
    }
  };

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm)
  );

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <div className="d-flex align-items-center gap-2">
            <h2 className="fw-bold mb-0 text-dark">Customer Account Moderation</h2>
            <span className="badge bg-danger text-white rounded-pill px-3 py-1 fw-bold">
              Fraud & Risk Control
            </span>
          </div>
          <p className="text-muted mb-0">Suspend or restore customer access to checkout, returns, and wallet transactions.</p>
        </div>
      </div>

      <div className="admin-card p-3 mb-4">
        <div className="d-flex align-items-center bg-light rounded-3 px-3 py-2 border" style={{ maxWidth: '420px' }}>
          <MdSearch size={18} color="#64748B" className="me-2" />
          <input
            type="text"
            className="form-control form-control-sm bg-transparent border-0 p-0 shadow-none"
            placeholder="Search customer name or phone..."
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
                <th>Customer Name</th>
                <th>Email & Phone</th>
                <th>Account Status</th>
                <th>Block Justification / Reason</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="fw-bold text-dark">{c.name}</div>
                    <span className="text-muted small" style={{ fontSize: '11px' }}>ID: {c.id}</span>
                  </td>
                  <td>
                    <div className="text-dark small">{c.email}</div>
                    <div className="text-muted small">{c.phone}</div>
                  </td>
                  <td>
                    <span
                      className={`badge-pill-soft ${
                        c.status === 'Active' ? 'badge-success-soft' : 'badge-danger-soft'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="text-muted small" style={{ maxWidth: '240px' }}>
                    {c.reason}
                  </td>
                  <td className="text-end">
                    <button
                      className={`btn btn-sm rounded-2 px-3 fw-bold ${
                        c.status === 'Active' ? 'btn-outline-danger' : 'btn-success'
                      }`}
                      onClick={() => toggleStatus(c.id)}
                    >
                      {c.status === 'Active' ? 'Block Account' : 'Unblock Account'}
                    </button>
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

export default BlockUnblockCustomer;
