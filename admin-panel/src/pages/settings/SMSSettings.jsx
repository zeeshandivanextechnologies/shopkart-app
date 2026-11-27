import React, { useState } from 'react';
import {
  MdSms,
  MdCheckCircle,
  MdSave,
  MdPhoneIphone,
} from 'react-icons/md';

export const SMSSettings = () => {
  const [smsConfig, setSmsConfig] = useState({
    provider: 'Fast2SMS (DLT Approved)',
    apiKey: '••••••••••••••••••••••••••••••••',
    senderId: 'SHPKRT',
    dltEntityId: '12011600000000000',
    otpTemplateId: '12071618290000000',
    orderTemplateId: '12071618290000001',
    enableSMS: true,
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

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
          <h2 className="fw-bold mb-1 text-dark">SMS Gateway & DLT Compliance</h2>
          <p className="text-muted mb-0">Configure Telecom Regulatory Authority of India (TRAI) DLT templates and OTP SMS aggregators.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>SMS Gateway API credentials and DLT templates synchronized!</span>
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <div className="admin-card p-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdSms size={22} color="#1E40AF" /> SMS Aggregator API
              </h5>
              <p className="text-muted small mb-4">TRAI DLT registered entity for instant phone login OTP delivery.</p>

              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">SMS Service Provider *</label>
                  <select
                    className="form-select"
                    value={smsConfig.provider}
                    onChange={(e) => setSmsConfig({ ...smsConfig, provider: e.target.value })}
                  >
                    <option value="Fast2SMS (DLT Approved)">Fast2SMS (DLT Approved - High Priority)</option>
                    <option value="Msg91 Enterprise Gateway">Msg91 Enterprise Gateway</option>
                    <option value="Twilio Verify">Twilio Verify (Global SMS)</option>
                  </select>
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Approved Header / Sender ID (6 Chars) *</label>
                  <input
                    type="text"
                    required
                    maxLength="6"
                    className="form-control text-uppercase font-monospace fw-bold"
                    value={smsConfig.senderId}
                    onChange={(e) => setSmsConfig({ ...smsConfig, senderId: e.target.value })}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">SMS API Secret Token *</label>
                  <input
                    type="password"
                    required
                    className="form-control font-monospace"
                    value={smsConfig.apiKey}
                    onChange={(e) => setSmsConfig({ ...smsConfig, apiKey: e.target.value })}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">TRAI DLT Entity ID *</label>
                  <input
                    type="text"
                    required
                    className="form-control font-monospace"
                    value={smsConfig.dltEntityId}
                    onChange={(e) => setSmsConfig({ ...smsConfig, dltEntityId: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">DLT Login OTP Template ID *</label>
                  <input
                    type="text"
                    required
                    className="form-control font-monospace"
                    value={smsConfig.otpTemplateId}
                    onChange={(e) => setSmsConfig({ ...smsConfig, otpTemplateId: e.target.value })}
                  />
                </div>
              </div>

              <div className="pt-4 border-top mt-4 text-end">
                <button
                  type="submit"
                  className="btn btn-primary rounded-3 fw-bold px-4 py-2"
                  style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
                >
                  <MdSave size={18} className="me-1" /> Save SMS Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SMSSettings;
