import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  MdStorefront,
  MdArrowBack,
  MdVerified,
  MdLocationOn,
  MdPhone,
  MdEmail,
  MdCheckCircle,
  MdBlock,
  MdAttachMoney,
  MdInventory,
  MdShoppingCart,
  MdEdit,
  MdStar,
  MdAccountBalance,
} from 'react-icons/md';

export const SellerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const seller = {
    id: id || 'SLR-801',
    storeName: 'Apex Tech Hub',
    legalName: 'Apex Technologies LLP',
    ownerName: 'Vikas Sharma',
    email: 'vikas@apextech.in',
    phone: '+91 98765 43210',
    joinedDate: '12 Jan 2026',
    status: 'Active',
    kycStatus: 'Verified',
    commissionRate: '8.0%',
    rating: 4.8,
    reviewsCount: 320,
    address: 'Plot No. 42, Electronics City Phase 1, Near Metro Station',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560100',
    gstin: '29AAAAA0000A1Z5',
    pan: 'AAAAA0000A',
    bank: {
      accountName: 'Apex Technologies LLP',
      accountNumber: '91202008892144',
      bankName: 'HDFC Bank Ltd',
      ifsc: 'HDFC0001234',
    },
    metrics: {
      totalRevenue: '₹18,45,900',
      totalOrders: '1,420',
      activeProducts: '142',
      payoutSettled: '₹16,98,228',
      pendingPayout: '₹1,47,672',
    },
    topProducts: [
      { id: 'PRD-101', name: 'Sony WH-1000XM5 Wireless Headphones', price: '₹29,990', stock: 42, orders: 180 },
      { id: 'PRD-104', name: 'Boat Airdopes 441 TWS Earbuds', price: '₹1,499', stock: 120, orders: 490 },
      { id: 'PRD-107', name: 'Logitech MX Master 3S Wireless Mouse', price: '₹8,995', stock: 15, orders: 84 },
    ],
  };

  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="btn btn-sm btn-light border rounded-pill px-3 py-1 mb-2 d-inline-flex align-items-center gap-1"
          >
            <MdArrowBack size={16} /> Back to Sellers
          </button>
          <div className="d-flex align-items-center gap-2">
            <h2 className="fw-bold mb-0 text-dark">{seller.storeName}</h2>
            <span className="badge bg-success-soft text-success px-2 py-1 rounded-pill">
              <MdVerified size={14} className="me-1" /> {seller.status}
            </span>
          </div>
          <p className="text-muted mb-0 small mt-1">
            Vendor ID: <strong>{seller.id}</strong> • Member since {seller.joinedDate}
          </p>
        </div>

        <div className="d-flex gap-2">
          <Link to={`/sellers/kyc/${seller.id}`} className="btn btn-outline-primary rounded-3 fw-semibold">
            KYC Verification
          </Link>
          <Link to="/sellers/commission" className="btn btn-primary rounded-3 fw-semibold" style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}>
            Manage Commission
          </Link>
        </div>
      </div>

      {/* 4 Metric Stats */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL GROSS REVENUE</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">{seller.metrics.totalRevenue}</h3>
            <span className="small text-success fw-semibold mt-1 d-block">+14.2% growth</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">FULFILLED ORDERS</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">{seller.metrics.totalOrders}</h3>
            <span className="small text-muted mt-1 d-block">99.1% on-time dispatch</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">ACTIVE PRODUCTS</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">{seller.metrics.activeProducts} Items</h3>
            <span className="small text-muted mt-1 d-block">Across Electronics & Audio</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">PENDING ESCROW PAYOUT</span>
            <h3 className="fw-bold text-warning mt-2 mb-0">{seller.metrics.pendingPayout}</h3>
            <Link to="/sellers/payments" className="small text-primary fw-semibold mt-1 d-block text-decoration-none">
              View Settlements ➔
            </Link>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Left Column: Vendor Profile & Tax Info */}
        <div className="col-12 col-lg-4">
          <div className="admin-card p-4 mb-4">
            <div className="text-center pb-3 border-bottom mb-3">
              <div
                className="rounded-circle text-white fw-bold d-inline-flex align-items-center justify-content-center mb-2 shadow"
                style={{ width: '70px', height: '70px', backgroundColor: '#1E40AF', fontSize: '24px' }}
              >
                {seller.storeName.substring(0, 2).toUpperCase()}
              </div>
              <h5 className="fw-bold text-dark mb-0">{seller.storeName}</h5>
              <span className="text-muted small">{seller.legalName}</span>
              <div className="d-flex align-items-center justify-content-center gap-1 mt-2 text-warning fw-bold">
                <MdStar size={18} /> {seller.rating} <span className="text-muted fw-normal small">({seller.reviewsCount} customer reviews)</span>
              </div>
            </div>

            <div className="d-flex flex-column gap-3">
              <div>
                <span className="text-muted small d-block">Authorized Signatory</span>
                <span className="fw-semibold text-dark">{seller.ownerName}</span>
              </div>
              <div>
                <span className="text-muted small d-block">Email Address</span>
                <span className="fw-semibold text-dark">{seller.email}</span>
              </div>
              <div>
                <span className="text-muted small d-block">Phone Number</span>
                <span className="fw-semibold text-dark">{seller.phone}</span>
              </div>
              <div>
                <span className="text-muted small d-block">Warehouse Location</span>
                <span className="text-secondary small">{seller.address}, {seller.city}, {seller.state} - {seller.pincode}</span>
              </div>
            </div>
          </div>

          {/* Tax & Bank Card */}
          <div className="admin-card p-4">
            <h6 className="fw-bold text-dark mb-3">Tax & Bank Information</h6>
            <div className="d-flex flex-column gap-2 small">
              <div className="d-flex justify-content-between py-1 border-bottom">
                <span className="text-muted">GSTIN:</span>
                <span className="fw-bold text-dark">{seller.gstin}</span>
              </div>
              <div className="d-flex justify-content-between py-1 border-bottom">
                <span className="text-muted">PAN:</span>
                <span className="fw-bold text-dark">{seller.pan}</span>
              </div>
              <div className="d-flex justify-content-between py-1 border-bottom">
                <span className="text-muted">Bank Name:</span>
                <span className="fw-semibold text-dark">{seller.bank.bankName}</span>
              </div>
              <div className="d-flex justify-content-between py-1 border-bottom">
                <span className="text-muted">Account No:</span>
                <span className="fw-semibold text-dark">{seller.bank.accountNumber}</span>
              </div>
              <div className="d-flex justify-content-between py-1">
                <span className="text-muted">IFSC Code:</span>
                <span className="fw-semibold text-dark">{seller.bank.ifsc}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Top Products & Catalog Feed */}
        <div className="col-12 col-lg-8">
          <div className="admin-card p-4 mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h5 className="fw-bold text-dark mb-0">Top Performing Catalog Items</h5>
                <p className="text-muted small mb-0">Highest order volume items listed by this seller.</p>
              </div>
              <Link to="/products/all" className="btn btn-sm btn-light border fw-semibold">
                Full Catalog ➔
              </Link>
            </div>

            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Product Title</th>
                    <th>Price</th>
                    <th>Available Stock</th>
                    <th>Units Sold</th>
                    <th className="text-end">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {seller.topProducts.map((p) => (
                    <tr key={p.id}>
                      <td className="fw-semibold text-dark">{p.name}</td>
                      <td className="fw-bold text-dark">{p.price}</td>
                      <td>{p.stock} in stock</td>
                      <td className="fw-bold text-primary">{p.orders} sold</td>
                      <td className="text-end">
                        <span className="badge-pill-soft badge-success-soft">Live</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Platform Performance Rating */}
          <div className="admin-card p-4">
            <h5 className="fw-bold text-dark mb-2">Merchant SLA & Fulfillment Record</h5>
            <div className="row g-3 text-center mt-1">
              <div className="col-4">
                <div className="p-3 bg-light rounded-3">
                  <h4 className="fw-bold text-success mb-0">99.1%</h4>
                  <span className="text-muted small">On-Time Dispatch</span>
                </div>
              </div>
              <div className="col-4">
                <div className="p-3 bg-light rounded-3">
                  <h4 className="fw-bold text-primary mb-0">0.4%</h4>
                  <span className="text-muted small">Return Cancellation</span>
                </div>
              </div>
              <div className="col-4">
                <div className="p-3 bg-light rounded-3">
                  <h4 className="fw-bold text-dark mb-0">4.8 / 5</h4>
                  <span className="text-muted small">Customer Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDetails;
