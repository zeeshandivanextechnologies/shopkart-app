import React, { useState } from 'react';
import {
  MdContactPhone,
  MdEmail,
  MdLocationOn,
  MdPhone,
  MdSave,
  MdCheckCircle,
  MdHeadsetMic,
} from 'react-icons/md';

export const ContactInformation = () => {
  const [contactData, setContactData] = useState({
    supportEmail: 'support@shopkart.in',
    sellerHelpEmail: 'seller-support@shopkart.in',
    helplinePhone: '+91 1800 123 4567 (Toll-Free 24x7)',
    whatsappSupport: '+91 98765 00000',
    headOfficeAddress: 'ShopKart Tech HQ, Block 4, Electronics City Phase 1',
    cityStatePin: 'Bengaluru, Karnataka - 560100',
    grievanceOfficer: 'Rajiv Nambiar (grievance@shopkart.in)',
    operatingHours: '24x7 Priority Support Across India',
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleChange = (e) => {
    setContactData({ ...contactData, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Platform Contact & Grievance Support</h2>
          <p className="text-muted mb-0">Manage customer helpline numbers, support email routing and legal grievance officer information.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Contact details and customer care hotline numbers synchronized across mobile app & web footer!</span>
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <div className="admin-card p-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdHeadsetMic size={22} color="#1E40AF" /> Customer Support Lines
              </h5>
              <p className="text-muted small mb-4">Numbers and emails displayed inside mobile app Help Center and order tickets.</p>

              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Customer Care Email *</label>
                  <input
                    type="email"
                    name="supportEmail"
                    required
                    className="form-control"
                    value={contactData.supportEmail}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Seller Partner Helpdesk Email *</label>
                  <input
                    type="email"
                    name="sellerHelpEmail"
                    required
                    className="form-control"
                    value={contactData.sellerHelpEmail}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Toll-Free Helpline Number *</label>
                  <input
                    type="text"
                    name="helplinePhone"
                    required
                    className="form-control"
                    value={contactData.helplinePhone}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">WhatsApp Instant Chat Support *</label>
                  <input
                    type="text"
                    name="whatsappSupport"
                    required
                    className="form-control"
                    value={contactData.whatsappSupport}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">Head Office Physical Address *</label>
                  <input
                    type="text"
                    name="headOfficeAddress"
                    required
                    className="form-control"
                    value={contactData.headOfficeAddress}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">City, State & Postal PIN *</label>
                  <input
                    type="text"
                    name="cityStatePin"
                    required
                    className="form-control"
                    value={contactData.cityStatePin}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Statutory Grievance Officer Details *</label>
                  <input
                    type="text"
                    name="grievanceOfficer"
                    required
                    className="form-control"
                    value={contactData.grievanceOfficer}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="pt-4 border-top mt-4 text-end">
                <button
                  type="submit"
                  className="btn btn-primary rounded-3 fw-bold px-4 py-2"
                  style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
                >
                  <MdSave size={18} className="me-1" /> Update Contact Information
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ContactInformation;
