import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MdPeople,
  MdSearch,
  MdVisibility,
  MdBlock,
  MdCheckCircle,
  MdStar,
  MdShoppingCart,
  MdRateReview,
} from 'react-icons/md';

export const AllCustomers = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [tierFilter, setTierFilter] = useState('ALL');

  const [customers, setCustomers] = useState([
    {
      id: 'CUST-1001',
      name: 'Mohammad Zeeshan',
      email: 'zeeshandivanextechnologies@gmail.com',
      phone: '+91 8290818632',
      tier: 'VIP Gold',
      ordersCount: 14,
      totalSpent: '₹42,890',
      joinDate: '12 Jan 2026',
      status: 'Active',
      reviewsCount: 6,
    },
    {
      id: 'CUST-1002',
      name: 'Rahul Sharma',
      email: 'rahul.sharma@gmail.com',
      phone: '+91 9811223344',
      tier: 'Silver',
      ordersCount: 5,
      totalSpent: '₹14,200',
      joinDate: '15 Feb 2026',
      status: 'Active',
      reviewsCount: 3,
    },
    {
      id: 'CUST-1003',
      name: 'Priya Verma',
      email: 'priya.verma@gmail.com',
      phone: '+91 9722334455',
      tier: 'Silver',
      ordersCount: 4,
      totalSpent: '₹9,890',
      joinDate: '22 Mar 2026',
      status: 'Active',
      reviewsCount: 2,
    },
    {
      id: 'CUST-1004',
      name: 'Aman Gupta',
      email: 'aman.gupta@gmail.com',
      phone: '+91 9633445566',
      tier: 'Regular',
      ordersCount: 1,
      totalSpent: '₹1,299',
      joinDate: '10 Nov 2026',
      status: 'Active',
      reviewsCount: 0,
    },
    {
      id: 'CUST-1005',
      name: 'Vikram Joshi',
      email: 'vikram.j@gmail.com',
      phone: '+91 9455667788',
      tier: 'Regular',
      ordersCount: 3,
      totalSpent: '₹5,400',
      joinDate: '01 Jun 2026',
      status: 'Blocked',
      reviewsCount: 1,
    },
  ]);

  const toggleBlock = (id) => {
    setCustomers(
      customers.map((c) => {
        if (c.id === id) {
          const nextStatus = c.status === 'Active' ? 'Blocked' : 'Active';
          return { ...c, status: nextStatus };
        }
        return c;
      })
    );
  };

  const filtered = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone.includes(searchTerm);
    const matchesTier = tierFilter === 'ALL' || c.tier === tierFilter;
    return matchesSearch && matchesTier;
  });

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <div className="d-flex align-items-center gap-2">
            <h2 className="fw-bold mb-0 text-dark">Customer Directory</h2>
            <span className="badge bg-primary-soft text-primary rounded-pill px-3 py-1 fw-bold">
              {filtered.length} Users
            </span>
          </div>
          <p className="text-muted mb-0">Browse registered customer profiles, order frequency, loyalty tier and account privileges.</p>
        </div>
      </div>

      {/* Filter Row */}
      <div className="admin-card p-3 mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-6">
            <div className="d-flex align-items-center bg-light rounded-3 px-3 py-2 border">
              <MdSearch size={18} color="#64748B" className="me-2" />
              <input
                type="text"
                className="form-control form-control-sm bg-transparent border-0 p-0 shadow-none"
                placeholder="Search by customer name, email or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-6 col-md-3">
            <select
              className="form-select form-select-sm border rounded-3 py-2"
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value)}
            >
              <option value="ALL">All Loyalty Tiers</option>
              <option value="VIP Gold">VIP Gold</option>
              <option value="Silver">Silver</option>
              <option value="Regular">Regular</option>
            </select>
          </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="admin-card p-4">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Contact Info</th>
                <th>Tier</th>
                <th>Orders</th>
                <th>Total Spent</th>
                <th>Reviews</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold shadow-xs"
                        style={{
                          width: '36px',
                          height: '36px',
                          backgroundColor: c.status === 'Blocked' ? '#EF4444' : '#1E40AF',
                          fontSize: '13px',
                        }}
                      >
                        {c.name.charAt(0)}
                      </div>
                      <div>
                        <Link
                          to={`/customers/details/${c.id}`}
                          className="fw-bold text-dark text-decoration-none"
                        >
                          {c.name}
                        </Link>
                        <div className="text-muted small" style={{ fontSize: '11px' }}>Joined {c.joinDate}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="text-dark small">{c.email}</div>
                    <div className="text-muted small">{c.phone}</div>
                  </td>
                  <td>
                    <span className={`badge-pill-soft ${c.tier.includes('VIP') ? 'badge-warning-soft' : 'badge-primary-soft'}`}>
                      ★ {c.tier}
                    </span>
                  </td>
                  <td className="fw-bold text-dark">{c.ordersCount} orders</td>
                  <td className="fw-bold text-success">{c.totalSpent}</td>
                  <td>
                    <Link to={`/customers/reviews/${c.id}`} className="text-decoration-none small text-secondary">
                      {c.reviewsCount} reviews ➔
                    </Link>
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
                  <td className="text-end">
                    <div className="d-flex justify-content-end gap-1">
                      <button
                        className="btn btn-sm btn-light border p-1 rounded-2"
                        title="View Full Profile"
                        onClick={() => navigate(`/customers/details/${c.id}`)}
                      >
                        <MdVisibility size={16} color="#1E40AF" />
                      </button>
                      <button
                        className={`btn btn-sm rounded-2 px-2 py-1 small fw-semibold ${
                          c.status === 'Active' ? 'btn-outline-danger' : 'btn-outline-success'
                        }`}
                        title={c.status === 'Active' ? 'Block Customer' : 'Unblock Customer'}
                        onClick={() => toggleBlock(c.id)}
                      >
                        {c.status === 'Active' ? 'Block' : 'Unblock'}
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

export default AllCustomers;
