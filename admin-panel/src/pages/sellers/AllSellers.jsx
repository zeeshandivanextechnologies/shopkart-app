import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MdStorefront,
  MdAdd,
  MdSearch,
  MdFilterList,
  MdCheckCircle,
  MdHourglassTop,
  MdBlock,
  MdVisibility,
  MdEdit,
  MdVerified,
  MdLocationOn,
  MdStar,
  MdPhone,
  MdEmail,
  MdPercent,
} from 'react-icons/md';

export const AllSellers = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const [sellers, setSellers] = useState([
    {
      id: 'SLR-801',
      storeName: 'Apex Tech Hub',
      ownerName: 'Vikas Sharma',
      email: 'vikas@apextech.in',
      phone: '+91 98765 43210',
      city: 'Bengaluru, KA',
      category: 'Electronics & Audio',
      rating: 4.8,
      totalProducts: 142,
      totalSales: '₹18,45,900',
      commissionRate: '8.0%',
      kycStatus: 'Verified',
      status: 'Active',
      joinedDate: '12 Jan 2026',
    },
    {
      id: 'SLR-802',
      storeName: 'Zara Elite Fashion Hub',
      ownerName: 'Sunita Mehra',
      email: 'contact@zarafashionhub.in',
      phone: '+91 98111 22334',
      city: 'Mumbai, MH',
      category: 'Fashion & Apparel',
      rating: 4.7,
      totalProducts: 310,
      totalSales: '₹12,80,500',
      commissionRate: '10.0%',
      kycStatus: 'Verified',
      status: 'Active',
      joinedDate: '04 Feb 2026',
    },
    {
      id: 'SLR-803',
      storeName: 'Himalayan Organic Spices',
      ownerName: 'Mohit Rawat',
      email: 'mohit@himalayanspices.com',
      phone: '+91 97654 32198',
      city: 'Dehradun, UK',
      category: 'Grocery & Gourmet',
      rating: 4.9,
      totalProducts: 48,
      totalSales: '₹4,12,000',
      commissionRate: '6.5%',
      kycStatus: 'Pending',
      status: 'Pending Approval',
      joinedDate: '18 Nov 2026',
    },
    {
      id: 'SLR-804',
      storeName: 'Puma Sports Outlet',
      ownerName: 'Kunal Malhotra',
      email: 'sales@pumasportsdelhi.in',
      phone: '+91 98123 45678',
      city: 'New Delhi, DL',
      category: 'Footwear & Sportswear',
      rating: 4.6,
      totalProducts: 88,
      totalSales: '₹9,40,000',
      commissionRate: '9.0%',
      kycStatus: 'Verified',
      status: 'Active',
      joinedDate: '25 Mar 2026',
    },
    {
      id: 'SLR-805',
      storeName: 'Royal Furniture Works',
      ownerName: 'Imran Khan',
      email: 'imran@royalfurniture.com',
      phone: '+91 99887 76655',
      city: 'Jaipur, RJ',
      category: 'Home & Furniture',
      rating: 3.9,
      totalProducts: 35,
      totalSales: '₹3,20,000',
      commissionRate: '12.0%',
      kycStatus: 'Rejected',
      status: 'Suspended',
      joinedDate: '10 May 2026',
    },
    {
      id: 'SLR-806',
      storeName: 'Bella Organic Cosmetics',
      ownerName: 'Ananya Roy',
      email: 'ananya@bellanaturals.in',
      phone: '+91 97123 88990',
      city: 'Kolkata, WB',
      category: 'Beauty & Skincare',
      rating: 4.5,
      totalProducts: 64,
      totalSales: '₹5,60,000',
      commissionRate: '8.5%',
      kycStatus: 'Verified',
      status: 'Active',
      joinedDate: '15 Aug 2026',
    },
  ]);

  const filtered = sellers.filter((s) => {
    const matchesSearch =
      s.storeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      {/* Page Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">All Marketplace Sellers</h2>
          <p className="text-muted mb-0">
            Monitor verified vendors, active stores, commission tier rates and store status.
          </p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/sellers/add" className="btn btn-primary rounded-3 d-flex align-items-center gap-2 fw-semibold px-3 py-2">
            <MdAdd size={20} /> Register New Seller
          </Link>
        </div>
      </div>

      {/* Top Stat Metrics */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL REGISTERED SELLERS</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">124 Stores</h3>
            <span className="small text-success fw-semibold mt-1 d-block">+8 new this month</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">ACTIVE & OPERATIONAL</span>
            <h3 className="fw-bold text-success mt-2 mb-0">112 Verified</h3>
            <span className="small text-muted mt-1 d-block">Serving nationwide orders</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">KYC / APPROVAL PENDING</span>
            <h3 className="fw-bold text-warning mt-2 mb-0">9 In Review</h3>
            <Link to="/sellers/approval" className="small text-primary fw-semibold mt-1 d-block text-decoration-none">
              Take action now ➔
            </Link>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">AVG. PLATFORM COMMISSION</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">8.4% Rate</h3>
            <span className="small text-muted mt-1 d-block">Tiered by category vertical</span>
          </div>
        </div>
      </div>

      {/* Filters and Search Bar */}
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
                placeholder="Search by store name, owner, city or Seller ID..."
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
              <option value="ALL">All Store Status</option>
              <option value="Active">Active Stores</option>
              <option value="Pending Approval">Pending Approval</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>
          <div className="col-12 col-sm-6 col-md-3 col-lg-2 text-end">
            <span className="text-muted small fw-semibold">
              Showing <strong>{filtered.length}</strong> sellers
            </span>
          </div>
        </div>
      </div>

      {/* Sellers Data Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Seller / Store Name</th>
                <th>Owner & Contact</th>
                <th>Location</th>
                <th>Category</th>
                <th>Catalog</th>
                <th>Gross GMV</th>
                <th>Commission</th>
                <th>KYC</th>
                <th>Status</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className="rounded-3 d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0"
                        style={{ width: '40px', height: '40px', backgroundColor: '#1E40AF', fontSize: '13px' }}
                      >
                        {s.storeName.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="fw-bold text-dark d-flex align-items-center gap-1">
                          {s.storeName}
                          {s.kycStatus === 'Verified' && <MdVerified size={15} color="#3B82F6" title="Verified Vendor" />}
                        </div>
                        <span className="text-muted small" style={{ fontSize: '11px' }}>ID: {s.id}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="fw-semibold text-dark">{s.ownerName}</div>
                    <div className="text-muted small" style={{ fontSize: '11.5px' }}>{s.phone}</div>
                  </td>
                  <td>
                    <span className="text-secondary small d-flex align-items-center gap-1">
                      <MdLocationOn size={14} color="#64748B" /> {s.city}
                    </span>
                  </td>
                  <td>
                    <span className="badge bg-light text-dark border">{s.category}</span>
                  </td>
                  <td>
                    <span className="fw-bold text-dark">{s.totalProducts}</span>
                    <span className="text-muted small"> items</span>
                  </td>
                  <td className="fw-bold text-dark">{s.totalSales}</td>
                  <td>
                    <span className="badge bg-primary-soft text-primary fw-bold px-2 py-1">
                      {s.commissionRate}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`badge-pill-soft ${
                        s.kycStatus === 'Verified'
                          ? 'badge-success-soft'
                          : s.kycStatus === 'Pending'
                          ? 'badge-warning-soft'
                          : 'badge-danger-soft'
                      }`}
                    >
                      {s.kycStatus}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`badge-pill-soft ${
                        s.status === 'Active'
                          ? 'badge-success-soft'
                          : s.status === 'Pending Approval'
                          ? 'badge-warning-soft'
                          : 'badge-danger-soft'
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="text-end">
                    <div className="d-flex justify-content-end gap-1">
                      <button
                        className="btn btn-sm btn-light border p-1 rounded-2"
                        title="View Details"
                        onClick={() => navigate(`/sellers/details/${s.id}`)}
                      >
                        <MdVisibility size={16} color="#1E40AF" />
                      </button>
                      <button
                        className="btn btn-sm btn-light border p-1 rounded-2"
                        title="KYC Documents"
                        onClick={() => navigate(`/sellers/kyc/${s.id}`)}
                      >
                        <MdCheckCircle size={16} color="#10B981" />
                      </button>
                      <button
                        className="btn btn-sm btn-light border p-1 rounded-2"
                        title="Commission Rates"
                        onClick={() => navigate('/sellers/commission')}
                      >
                        <MdPercent size={16} color="#F59E0B" />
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

export default AllSellers;
