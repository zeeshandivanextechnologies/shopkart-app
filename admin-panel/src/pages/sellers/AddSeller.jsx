import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MdStorefront,
  MdArrowBack,
  MdSave,
  MdBusiness,
  MdLocationOn,
  MdPhone,
  MdEmail,
  MdAccountBalance,
  MdAttachMoney,
  MdCheckCircle,
} from 'react-icons/md';

export const AddSeller = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    storeName: '',
    legalBusinessName: '',
    ownerName: '',
    email: '',
    phone: '',
    panNumber: '',
    gstNumber: '',
    category: 'Electronics',
    commissionRate: '8.5',
    address: '',
    city: '',
    state: '',
    pincode: '',
    bankAccountName: '',
    bankAccountNumber: '',
    bankIFSC: '',
    bankName: '',
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => {
      navigate('/sellers/all');
    }, 1200);
  };

  return (
    <div>
      {/* Top Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="btn btn-sm btn-light border rounded-pill px-3 py-1 mb-2 d-inline-flex align-items-center gap-1"
          >
            <MdArrowBack size={16} /> Back to Sellers
          </button>
          <h2 className="fw-bold mb-1 text-dark">Register New Marketplace Vendor</h2>
          <p className="text-muted mb-0">Onboard a merchant store with GST, bank account and default commission rate.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={22} color="#10B981" />
          <div>
            <strong>Vendor Registered Successfully!</strong> Store has been added in pending KYC verification state.
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          {/* Left Column: Business & Store Info */}
          <div className="col-12 col-lg-8">
            {/* Store & Business Information */}
            <div className="admin-card p-4 mb-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdStorefront size={22} color="#1E40AF" /> Business & Store Profile
              </h5>
              <p className="text-muted small mb-4">Merchant brand name and owner legal identification.</p>

              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Public Store Name *</label>
                  <input
                    type="text"
                    name="storeName"
                    required
                    placeholder="e.g. Apex Tech Store"
                    className="form-control"
                    value={formData.storeName}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Legal Registered Business Name *</label>
                  <input
                    type="text"
                    name="legalBusinessName"
                    required
                    placeholder="e.g. Apex Technologies LLP"
                    className="form-control"
                    value={formData.legalBusinessName}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Primary Owner Name *</label>
                  <input
                    type="text"
                    name="ownerName"
                    required
                    placeholder="e.g. Vikas Sharma"
                    className="form-control"
                    value={formData.ownerName}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Primary Category Vertical *</label>
                  <select name="category" className="form-select" value={formData.category} onChange={handleChange}>
                    <option value="Electronics">Electronics & Audio</option>
                    <option value="Fashion">Fashion & Apparel</option>
                    <option value="Footwear">Footwear & Sports</option>
                    <option value="Grocery">Daily Grocery & Essentials</option>
                    <option value="Home & Kitchen">Home & Kitchen</option>
                    <option value="Beauty">Beauty & Skincare</option>
                  </select>
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Official Contact Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="seller@apextech.in"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Official Mobile Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+91 98765 43210"
                    className="form-control"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">GSTIN Number (15 Digits) *</label>
                  <input
                    type="text"
                    name="gstNumber"
                    required
                    maxLength="15"
                    placeholder="29AAAAA0000A1Z5"
                    className="form-control text-uppercase"
                    value={formData.gstNumber}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Business PAN Number *</label>
                  <input
                    type="text"
                    name="panNumber"
                    required
                    maxLength="10"
                    placeholder="AAAAA0000A"
                    className="form-control text-uppercase"
                    value={formData.panNumber}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Warehouse & Pickup Address */}
            <div className="admin-card p-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdLocationOn size={22} color="#1E40AF" /> Warehouse & Pickup Address
              </h5>
              <p className="text-muted small mb-4">Location where courier logistics will pick up packaged orders.</p>

              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">Street / Industrial Estate Address *</label>
                  <textarea
                    rows="2"
                    name="address"
                    required
                    placeholder="Plot No. 42, Sector 8, Electronics City"
                    className="form-control"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12 col-sm-4">
                  <label className="form-label small fw-semibold text-secondary">City / District *</label>
                  <input
                    type="text"
                    name="city"
                    required
                    placeholder="Bengaluru"
                    className="form-control"
                    value={formData.city}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12 col-sm-4">
                  <label className="form-label small fw-semibold text-secondary">State *</label>
                  <input
                    type="text"
                    name="state"
                    required
                    placeholder="Karnataka"
                    className="form-control"
                    value={formData.state}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12 col-sm-4">
                  <label className="form-label small fw-semibold text-secondary">Postal PIN Code *</label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    maxLength="6"
                    placeholder="560100"
                    className="form-control"
                    value={formData.pincode}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bank Details & Commission Settings */}
          <div className="col-12 col-lg-4">
            {/* Commission Settings */}
            <div className="admin-card p-4 mb-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdAttachMoney size={22} color="#1E40AF" /> Commission Take-Rate
              </h5>
              <p className="text-muted small mb-3">Super admin cut percentage applied to every delivered item.</p>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Platform Commission Rate (%) *</label>
                <div className="input-group">
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="50"
                    name="commissionRate"
                    required
                    className="form-control"
                    value={formData.commissionRate}
                    onChange={handleChange}
                  />
                  <span className="input-group-text bg-light fw-bold">%</span>
                </div>
                <span className="text-muted small mt-1 d-block" style={{ fontSize: '11px' }}>
                  Standard Electronics rate is 8.0% - 10.0%.
                </span>
              </div>
            </div>

            {/* Bank Payout Account */}
            <div className="admin-card p-4 mb-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdAccountBalance size={22} color="#1E40AF" /> Bank Payout Details
              </h5>
              <p className="text-muted small mb-3">Escrow settlements are transferred to this account.</p>

              <div className="d-flex flex-column gap-3">
                <div>
                  <label className="form-label small fw-semibold text-secondary">Account Holder Name *</label>
                  <input
                    type="text"
                    name="bankAccountName"
                    required
                    placeholder="Apex Technologies LLP"
                    className="form-control"
                    value={formData.bankAccountName}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="form-label small fw-semibold text-secondary">Bank Account Number *</label>
                  <input
                    type="text"
                    name="bankAccountNumber"
                    required
                    placeholder="912020000000"
                    className="form-control"
                    value={formData.bankAccountNumber}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="form-label small fw-semibold text-secondary">Bank Name *</label>
                  <input
                    type="text"
                    name="bankName"
                    required
                    placeholder="HDFC Bank"
                    className="form-control"
                    value={formData.bankName}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="form-label small fw-semibold text-secondary">IFSC Code *</label>
                  <input
                    type="text"
                    name="bankIFSC"
                    required
                    maxLength="11"
                    placeholder="HDFC0001234"
                    className="form-control text-uppercase"
                    value={formData.bankIFSC}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="admin-card p-3">
              <button
                type="submit"
                className="btn btn-primary w-100 py-2 rounded-3 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2"
                style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
              >
                <MdSave size={18} /> Register & Approve Seller
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddSeller;
