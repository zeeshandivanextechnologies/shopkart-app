import React, { useState } from 'react';
import {
  MdSettings,
  MdSave,
  MdCheckCircle,
  MdStorefront,
  MdEmail,
  MdPhone,
  MdAccessTime,
  MdLanguage,
  MdSecurity,
} from 'react-icons/md';

export const GeneralSettings = () => {
  const [config, setConfig] = useState({
    platformName: 'ShopKart Multi-Vendor Core',
    tagline: 'India Most Trusted Online Shopping Destination',
    supportEmail: 'contact@shopkart.in',
    supportPhone: '+91 1800 123 4567',
    timezone: 'Asia/Kolkata (IST +05:30)',
    dateFormat: 'DD/MM/YYYY',
    maintenanceMode: false,
    sellerAutoApproval: false,
    guestCheckout: true,
    minWithdrawalAmount: '500',
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setConfig({ ...config, [e.target.name]: value });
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
          <h2 className="fw-bold mb-1 text-dark">Platform General Configuration</h2>
          <p className="text-muted mb-0">Core branding, default timezones, guest checkout and marketplace policy toggles.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>System configuration parameters saved and updated across backend database!</span>
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <div className="admin-card p-4 mb-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdStorefront size={22} color="#1E40AF" /> Marketplace Identity & Contacts
              </h5>
              <p className="text-muted small mb-4">Branding details displayed across customer emails, SMS and push banners.</p>

              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Platform Public Name *</label>
                  <input
                    type="text"
                    name="platformName"
                    required
                    className="form-control"
                    value={config.platformName}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Official Brand Tagline *</label>
                  <input
                    type="text"
                    name="tagline"
                    required
                    className="form-control"
                    value={config.tagline}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">System Support Email *</label>
                  <input
                    type="email"
                    name="supportEmail"
                    required
                    className="form-control"
                    value={config.supportEmail}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Customer Helpline *</label>
                  <input
                    type="text"
                    name="supportPhone"
                    required
                    className="form-control"
                    value={config.supportPhone}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">System Timezone *</label>
                  <select name="timezone" className="form-select" value={config.timezone} onChange={handleChange}>
                    <option value="Asia/Kolkata (IST +05:30)">Asia/Kolkata (IST +05:30)</option>
                    <option value="UTC +00:00">UTC +00:00 (Universal)</option>
                  </select>
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Date & Time Format *</label>
                  <select name="dateFormat" className="form-select" value={config.dateFormat} onChange={handleChange}>
                    <option value="DD/MM/YYYY">DD/MM/YYYY (Indian Standard)</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD (ISO)</option>
                    <option value="MM/DD/YYYY">MM/DD/YYYY (US Format)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Platform Feature Toggles */}
            <div className="admin-card p-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdSecurity size={22} color="#1E40AF" /> Marketplace Operations Policy
              </h5>
              <p className="text-muted small mb-4">Automations, seller onboarding rules and checkout gates.</p>

              <div className="d-flex flex-column gap-3">
                <div className="form-check form-switch p-0 d-flex justify-content-between align-items-center">
                  <div>
                    <label className="form-check-label fw-bold text-dark d-block">
                      Guest Checkout (Buy Without Mandatory Sign In)
                    </label>
                    <span className="text-muted small">Allow quick checkout via phone OTP verification.</span>
                  </div>
                  <input
                    className="form-check-input ms-3"
                    type="checkbox"
                    name="guestCheckout"
                    checked={config.guestCheckout}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-check form-switch p-0 d-flex justify-content-between align-items-center pt-2 border-top">
                  <div>
                    <label className="form-check-label fw-bold text-dark d-block">
                      Automatic Vendor Listing Approval
                    </label>
                    <span className="text-muted small">If enabled, products go live without super admin queue review.</span>
                  </div>
                  <input
                    className="form-check-input ms-3"
                    type="checkbox"
                    name="sellerAutoApproval"
                    checked={config.sellerAutoApproval}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-check form-switch p-0 d-flex justify-content-between align-items-center pt-2 border-top">
                  <div>
                    <label className="form-check-label fw-bold text-danger d-block">
                      Maintenance Mode (Storefront Downtime)
                    </label>
                    <span className="text-muted small">Show maintenance splash screen to mobile app and web users.</span>
                  </div>
                  <input
                    className="form-check-input ms-3"
                    type="checkbox"
                    name="maintenanceMode"
                    checked={config.maintenanceMode}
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
                  <MdSave size={18} className="me-1" /> Save General Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default GeneralSettings;
