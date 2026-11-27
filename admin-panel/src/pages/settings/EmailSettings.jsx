import React, { useState } from 'react';
import {
  MdEmail,
  MdCheckCircle,
  MdSave,
  MdSend,
} from 'react-icons/md';

export const EmailSettings = () => {
  const [smtp, setSmtp] = useState({
    mailMailer: 'smtp',
    mailHost: 'smtp.sendgrid.net',
    mailPort: '587',
    mailUsername: 'apikey',
    mailPassword: '••••••••••••••••••••••••••••••••',
    mailEncryption: 'tls',
    mailFromAddress: 'no-reply@shopkart.in',
    mailFromName: 'ShopKart Orders & Security',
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
          <h2 className="fw-bold mb-1 text-dark">SMTP & Email Server Configuration</h2>
          <p className="text-muted mb-0">Configure transactional email servers for order receipts, OTPs and vendor dispatch notifications.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>SMTP server settings validated and saved successfully!</span>
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <div className="admin-card p-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdEmail size={22} color="#1E40AF" /> SMTP Server Parameters
              </h5>
              <p className="text-muted small mb-4">Compatible with SendGrid, Amazon SES, Mailgun or Postmark.</p>

              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">SMTP Host *</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    value={smtp.mailHost}
                    onChange={(e) => setSmtp({ ...smtp, mailHost: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">SMTP Port *</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    value={smtp.mailPort}
                    onChange={(e) => setSmtp({ ...smtp, mailPort: e.target.value })}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">SMTP Username / API Key *</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    value={smtp.mailUsername}
                    onChange={(e) => setSmtp({ ...smtp, mailUsername: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">SMTP Password / Secret Token *</label>
                  <input
                    type="password"
                    required
                    className="form-control"
                    value={smtp.mailPassword}
                    onChange={(e) => setSmtp({ ...smtp, mailPassword: e.target.value })}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Sender "From" Email Address *</label>
                  <input
                    type="email"
                    required
                    className="form-control"
                    value={smtp.mailFromAddress}
                    onChange={(e) => setSmtp({ ...smtp, mailFromAddress: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Sender Display Name *</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    value={smtp.mailFromName}
                    onChange={(e) => setSmtp({ ...smtp, mailFromName: e.target.value })}
                  />
                </div>
              </div>

              <div className="pt-4 border-top mt-4 d-flex justify-content-between align-items-center">
                <button type="button" className="btn btn-outline-secondary rounded-3 btn-sm">
                  Send Test Email
                </button>
                <button
                  type="submit"
                  className="btn btn-primary rounded-3 fw-bold px-4 py-2"
                  style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
                >
                  <MdSave size={18} className="me-1" /> Save Email Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EmailSettings;
