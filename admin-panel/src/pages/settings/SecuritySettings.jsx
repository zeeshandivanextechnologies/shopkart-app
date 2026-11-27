import React, { useState } from 'react';
import {
  MdSecurity,
  MdCheckCircle,
  MdSave,
  MdLock,
  MdShield,
} from 'react-icons/md';

export const SecuritySettings = () => {
  const [secConfig, setSecConfig] = useState({
    enforce2FA: true,
    maxLoginAttempts: '5',
    sessionTimeoutMins: '60',
    ipWhitelistEnabled: false,
    sqlInjectionShield: true,
    sslStrictTransport: true,
    passwordExpiryDays: '90',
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
          <h2 className="fw-bold mb-1 text-dark">Platform Security & Access Firewall</h2>
          <p className="text-muted mb-0">Enforce Two-Factor Authentication, login attempt throttling and session timeouts.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Firewall rules and admin authentication security policies enforced!</span>
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <div className="admin-card p-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdShield size={22} color="#1E40AF" /> Admin Authentication Safeguards
              </h5>
              <p className="text-muted small mb-4">Protects the super administrator portal from brute force and session hijacking.</p>

              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Max Failed Login Attempts Before Lockout</label>
                  <input
                    type="number"
                    className="form-control"
                    value={secConfig.maxLoginAttempts}
                    onChange={(e) => setSecConfig({ ...secConfig, maxLoginAttempts: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Idle Session Timeout (Minutes)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={secConfig.sessionTimeoutMins}
                    onChange={(e) => setSecConfig({ ...secConfig, sessionTimeoutMins: e.target.value })}
                  />
                </div>

                <div className="col-12">
                  <div className="form-check form-switch pt-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="twoFa"
                      checked={secConfig.enforce2FA}
                      onChange={(e) => setSecConfig({ ...secConfig, enforce2FA: e.target.checked })}
                    />
                    <label className="form-check-label fw-bold text-dark small" htmlFor="twoFa">
                      Enforce Mandatory Two-Factor SMS / Email OTP on Admin Sign In
                    </label>
                  </div>
                </div>

                <div className="col-12">
                  <div className="form-check form-switch pt-1">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="sqlShield"
                      checked={secConfig.sqlInjectionShield}
                      onChange={(e) => setSecConfig({ ...secConfig, sqlInjectionShield: e.target.checked })}
                    />
                    <label className="form-check-label fw-bold text-dark small" htmlFor="sqlShield">
                      Active WAF SQL Injection & XSS Attack Shielding
                    </label>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-top mt-4 text-end">
                <button
                  type="submit"
                  className="btn btn-primary rounded-3 fw-bold px-4 py-2"
                  style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
                >
                  <MdSave size={18} className="me-1" /> Enforce Security Policies
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SecuritySettings;
