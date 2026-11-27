import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  MdArrowBack,
  MdShoppingCart,
  MdRateReview,
  MdBlock,
  MdCheckCircle,
  MdEmail,
  MdPhone,
  MdLocationOn,
} from 'react-icons/md';

export const CustomerDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const customer = {
    id: id || 'CUST-1001',
    name: 'Mohammad Zeeshan',
    email: 'zeeshandivanextechnologies@gmail.com',
    phone: '+91 8290818632',
    tier: 'VIP Gold Member',
    status: 'Active',
    joinDate: '12 Jan 2026',
    totalSpent: '₹42,890',
    ordersCount: 14,
    savedAddressesCount: 3,
    defaultAddress: 'Flat 402, Elite Heights, Andheri West, Mumbai, Maharashtra - 400053',
    paymentPreference: 'UPI (AutoPay Enabled)',
  };

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div className="d-flex align-items-center gap-3">
          <button
            className="btn btn-light border rounded-3 p-2 d-flex align-items-center justify-content-center"
            onClick={() => navigate(-1)}
          >
            <MdArrowBack size={20} />
          </button>
          <div>
            <div className="d-flex align-items-center gap-2">
              <h2 className="fw-bold mb-0 text-dark">Customer Profile: {customer.name}</h2>
              <span className="badge bg-warning text-dark rounded-pill px-2 py-1">★ {customer.tier}</span>
            </div>
            <p className="text-muted mb-0">Customer ID: {customer.id} • Registered Member since {customer.joinDate}</p>
          </div>
        </div>
        <div className="d-flex gap-2">
          <Link to={`/customers/orders/${customer.id}`} className="btn btn-outline-primary rounded-3 px-3 fw-semibold">
            <MdShoppingCart className="me-1" /> View Order History ({customer.ordersCount})
          </Link>
          <Link to={`/customers/reviews/${customer.id}`} className="btn btn-outline-secondary rounded-3 px-3 fw-semibold">
            <MdRateReview className="me-1" /> Buyer Reviews
          </Link>
        </div>
      </div>

      <div className="row g-4">
        {/* Left Column: Personal info */}
        <div className="col-12 col-lg-5">
          <div className="admin-card p-4 mb-4 text-center">
            <div
              className="rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center fw-bold fs-2 shadow-sm mb-3"
              style={{ width: '80px', height: '80px' }}
            >
              {customer.name.charAt(0)}
            </div>
            <h4 className="fw-bold text-dark mb-1">{customer.name}</h4>
            <span className="badge bg-success-soft text-success px-3 py-1 rounded-pill mb-3">
              {customer.status} Account
            </span>

            <div className="d-flex flex-column gap-2 text-start pt-3 border-top">
              <div className="d-flex align-items-center gap-2 small text-secondary">
                <MdEmail size={18} color="#1E40AF" />
                <span>{customer.email}</span>
              </div>
              <div className="d-flex align-items-center gap-2 small text-secondary">
                <MdPhone size={18} color="#1E40AF" />
                <span>{customer.phone}</span>
              </div>
              <div className="d-flex align-items-start gap-2 small text-secondary mt-1">
                <MdLocationOn size={18} color="#EF4444" className="flex-shrink-0 mt-1" />
                <span>{customer.defaultAddress}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Lifetime Stats */}
        <div className="col-12 col-lg-7">
          <div className="row g-3 mb-4">
            <div className="col-6">
              <div className="stat-card">
                <span className="text-muted small fw-bold">TOTAL SPENT</span>
                <h3 className="fw-bold text-success mt-2 mb-0">{customer.totalSpent}</h3>
                <span className="text-muted small">Across {customer.ordersCount} completed orders</span>
              </div>
            </div>
            <div className="col-6">
              <div className="stat-card">
                <span className="text-muted small fw-bold">AVG. ORDER VALUE</span>
                <h3 className="fw-bold text-primary mt-2 mb-0">₹3,063</h3>
                <span className="text-muted small">High basket velocity</span>
              </div>
            </div>
          </div>

          <div className="admin-card p-4">
            <h5 className="fw-bold text-dark mb-3">Customer Account Actions</h5>
            <p className="text-muted small">
              Super Admin master controls for managing this account's access to checkout, returns and notifications.
            </p>

            <div className="d-flex flex-wrap gap-2 pt-2">
              <Link
                to={`/customers/block?id=${customer.id}`}
                className="btn btn-outline-danger rounded-3 px-3 fw-semibold"
              >
                <MdBlock className="me-1" /> Suspend / Block Account
              </Link>
              <button
                className="btn btn-light border rounded-3 px-3 fw-semibold text-secondary"
                onClick={() => alert('Password reset link sent to customer email!')}
              >
                Send Password Reset Email
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;
