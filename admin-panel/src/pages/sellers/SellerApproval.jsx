import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MdFactCheck,
  MdCheckCircle,
  MdCancel,
  MdStorefront,
  MdLocationOn,
  MdEmail,
  MdPhone,
  MdDescription,
  MdVisibility,
} from 'react-icons/md';

export const SellerApproval = () => {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([
    {
      id: 'APP-921',
      sellerId: 'SLR-803',
      storeName: 'Himalayan Organic Spices',
      legalName: 'Himalayan Bio Agro Products',
      owner: 'Mohit Rawat',
      email: 'mohit@himalayanspices.com',
      phone: '+91 97654 32198',
      city: 'Dehradun, Uttarakhand',
      category: 'Grocery & Gourmet',
      appliedDate: '18 Nov 2026',
      gstin: '05AABCH1234D1Z8',
      catalogPlan: '48 SKUs (Organic Spices, Honey & Tea)',
      docsAttached: 4,
    },
    {
      id: 'APP-922',
      sellerId: 'SLR-807',
      storeName: 'Urban Loom Handcrafted Rugs',
      legalName: 'Urban Loom Exports Pvt Ltd',
      owner: 'Rajesh Singhania',
      email: 'rajesh@urbanloom.in',
      phone: '+91 99234 56789',
      city: 'Varanasi, Uttar Pradesh',
      category: 'Home & Living',
      appliedDate: '20 Nov 2026',
      gstin: '09AAACU9876E1Z2',
      catalogPlan: '120 SKUs (Handmade carpets & rugs)',
      docsAttached: 4,
    },
    {
      id: 'APP-923',
      sellerId: 'SLR-808',
      storeName: 'Kavita Jewellers & Gems',
      legalName: 'Kavita Gemstones Enterprise',
      owner: 'Kavita Mehta',
      email: 'kavita@kavitagems.com',
      phone: '+91 98334 11223',
      city: 'Surat, Gujarat',
      category: 'Jewellery & Accessories',
      appliedDate: '21 Nov 2026',
      gstin: '24AAECK4432F1Z6',
      catalogPlan: '65 SKUs (925 Silver jewellery)',
      docsAttached: 3,
    },
  ]);

  const [actionSuccess, setActionSuccess] = useState('');

  const handleApprove = (id, name) => {
    setApplications(applications.filter((a) => a.id !== id));
    setActionSuccess(`Store "${name}" approved successfully! Merchant can now upload live products.`);
    setTimeout(() => setActionSuccess(''), 3000);
  };

  const handleReject = (id, name) => {
    setApplications(applications.filter((a) => a.id !== id));
    setActionSuccess(`Application for "${name}" rejected.`);
    setTimeout(() => setActionSuccess(''), 3000);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Seller Onboarding Approvals</h2>
          <p className="text-muted mb-0">Review pending store verification requests, KYC status and activate merchant stores.</p>
        </div>
        <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold">
          {applications.length} Requests Pending
        </span>
      </div>

      {actionSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {applications.length === 0 ? (
        <div className="admin-card p-5 text-center">
          <div
            className="rounded-circle bg-success-soft text-success d-inline-flex align-items-center justify-content-center mb-3"
            style={{ width: '64px', height: '64px' }}
          >
            <MdCheckCircle size={36} />
          </div>
          <h5 className="fw-bold text-dark">All Onboarding Applications Cleared</h5>
          <p className="text-muted small">No pending seller registration requests requiring review.</p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {applications.map((app) => (
            <div key={app.id} className="admin-card p-4">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3 pb-3 border-bottom mb-3">
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="rounded-3 d-flex align-items-center justify-content-center text-white fw-bold"
                    style={{ width: '48px', height: '48px', backgroundColor: '#1E40AF', fontSize: '16px' }}
                  >
                    {app.storeName.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h5 className="fw-bold text-dark mb-0">{app.storeName}</h5>
                    <div className="text-muted small">
                      {app.legalName} • ID: <strong>{app.sellerId}</strong>
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <span className="badge bg-primary-soft text-primary px-3 py-2 rounded-pill fw-bold">
                    {app.category}
                  </span>
                  <span className="badge bg-light text-dark border px-2 py-2 rounded-pill">
                    Applied: {app.appliedDate}
                  </span>
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-12 col-sm-6 col-md-3">
                  <span className="text-muted small d-block">Authorized Owner</span>
                  <span className="fw-semibold text-dark">{app.owner}</span>
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <span className="text-muted small d-block">Contact Phone & Email</span>
                  <span className="fw-semibold text-dark d-block">{app.phone}</span>
                  <span className="text-muted small">{app.email}</span>
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <span className="text-muted small d-block">Location / Warehouse</span>
                  <span className="fw-semibold text-dark">{app.city}</span>
                </div>
                <div className="col-12 col-sm-6 col-md-3">
                  <span className="text-muted small d-block">GSTIN Number</span>
                  <span className="fw-bold text-dark">{app.gstin}</span>
                </div>
              </div>

              <div className="p-3 bg-light rounded-3 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
                <div className="text-muted small">
                  Planned Catalog: <strong>{app.catalogPlan}</strong> • <strong>{app.docsAttached} verification documents</strong> attached.
                </div>
                <button
                  onClick={() => navigate(`/sellers/kyc/${app.sellerId}`)}
                  className="btn btn-sm btn-outline-primary fw-semibold rounded-2 d-inline-flex align-items-center gap-1"
                >
                  <MdVisibility size={16} /> Inspect KYC Documents
                </button>
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  onClick={() => handleReject(app.id, app.storeName)}
                  className="btn btn-outline-danger px-4 rounded-3 fw-semibold d-flex align-items-center gap-1"
                >
                  <MdCancel size={18} /> Reject Store
                </button>
                <button
                  onClick={() => handleApprove(app.id, app.storeName)}
                  className="btn btn-success px-4 rounded-3 fw-semibold d-flex align-items-center gap-1"
                >
                  <MdCheckCircle size={18} /> Approve & Onboard Store
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SellerApproval;
