import React, { useState } from 'react';
import {
  MdPayment,
  MdCheckCircle,
  MdSave,
  MdVpnKey,
  MdSecurity,
  MdToggleOn,
  MdToggleOff,
} from 'react-icons/md';

export const PaymentGatewaySettings = () => {
  const [razorpayKey, setRazorpayKey] = useState('rzp_live_981249018249');
  const [razorpaySecret, setRazorpaySecret] = useState('••••••••••••••••••••');
  const [codMaxLimit, setCodMaxLimit] = useState('10000');
  const [codFee, setCodFee] = useState('35');
  const [enableCOD, setEnableCOD] = useState(true);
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
          <h2 className="fw-bold mb-1 text-dark">Payment Gateway API & Credentials</h2>
          <p className="text-muted mb-0">Configure Razorpay API keys, Cash on Delivery order thresholds and webhook signatures.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Payment Gateway credentials and COD safety rules encrypted and deployed!</span>
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="row g-4">
          {/* Razorpay Setup */}
          <div className="col-12 col-lg-6">
            <div className="admin-card p-4 h-100">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdPayment size={22} color="#1E40AF" /> Razorpay Production Credentials
              </h5>
              <p className="text-muted small mb-4">Required for UPI, Cards, NetBanking and Wallet payments in India.</p>

              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">Razorpay Key ID *</label>
                  <input
                    type="text"
                    required
                    className="form-control font-monospace"
                    value={razorpayKey}
                    onChange={(e) => setRazorpayKey(e.target.value)}
                  />
                </div>
                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">Razorpay Key Secret *</label>
                  <input
                    type="password"
                    required
                    className="form-control font-monospace"
                    value={razorpaySecret}
                    onChange={(e) => setRazorpaySecret(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* COD Settings */}
          <div className="col-12 col-lg-6">
            <div className="admin-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                  <MdSecurity size={22} color="#1E40AF" /> Cash on Delivery (COD) Rules
                </h5>
                <p className="text-muted small mb-4">Set maximum cart cap to protect from high-value package rejections.</p>

                <div className="row g-3">
                  <div className="col-12">
                    <div className="form-check form-switch pt-1">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="enableCod"
                        checked={enableCOD}
                        onChange={(e) => setEnableCOD(e.target.checked)}
                      />
                      <label className="form-check-label fw-bold text-dark small" htmlFor="enableCod">
                        Accept Cash on Delivery (COD) Orders
                      </label>
                    </div>
                  </div>
                  <div className="col-6">
                    <label className="form-label small fw-semibold text-secondary">Max COD Order Limit (₹) *</label>
                    <input
                      type="number"
                      required
                      className="form-control fw-bold"
                      value={codMaxLimit}
                      onChange={(e) => setCodMaxLimit(e.target.value)}
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label small fw-semibold text-secondary">Doorstep Handling Surcharge (₹) *</label>
                    <input
                      type="number"
                      required
                      className="form-control fw-bold text-primary"
                      value={codFee}
                      onChange={(e) => setCodFee(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-top mt-4 text-end">
                <button
                  type="submit"
                  className="btn btn-primary rounded-3 fw-bold px-4 py-2"
                  style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
                >
                  <MdSave size={18} className="me-1" /> Save Gateway Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PaymentGatewaySettings;
