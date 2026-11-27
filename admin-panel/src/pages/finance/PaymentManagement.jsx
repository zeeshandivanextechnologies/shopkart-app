import React, { useState } from 'react';
import {
  MdPayment,
  MdCheckCircle,
  MdToggleOn,
  MdToggleOff,
  MdSettings,
  MdSecurity,
  MdSave,
  MdSync,
} from 'react-icons/md';

export const PaymentManagement = () => {
  const [gateways, setGateways] = useState([
    {
      id: 'PG-01',
      name: 'Razorpay Payment Gateway Core',
      methods: 'UPI, Credit/Debit Cards, NetBanking, CRED',
      successRate: '98.8%',
      avgLatency: '1.2s',
      fee: '1.9% + GST',
      testMode: false,
      status: 'Active',
    },
    {
      id: 'PG-02',
      name: 'Paytm Payment Services & UPI Intent',
      methods: 'Paytm Wallet, UPI Intent, Postpaid',
      successRate: '97.9%',
      avgLatency: '1.4s',
      fee: '1.85% + GST',
      testMode: false,
      status: 'Active',
    },
    {
      id: 'PG-03',
      name: 'Cash on Delivery (COD) Engine',
      methods: 'Cash / Scan-on-Delivery at Doorstep',
      successRate: '92.4%',
      avgLatency: 'Doorstep OTP Verification',
      fee: '₹35 COD Fee',
      testMode: false,
      status: 'Active',
    },
    {
      id: 'PG-04',
      name: 'Stripe International Payments',
      methods: 'International Cards (Visa/Mastercard/Amex)',
      successRate: '96.5%',
      avgLatency: '2.1s',
      fee: '3.0% + ₹3',
      testMode: true,
      status: 'Sandbox Testing',
    },
  ]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const toggleStatus = (id) => {
    setGateways(
      gateways.map((g) => (g.id === id ? { ...g, status: g.status === 'Active' ? 'Disabled' : 'Active' } : g))
    );
  };

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Payment Gateways & Checkout Methods</h2>
          <p className="text-muted mb-0">Configure payment aggregators, COD limits, gateway fallback routing and API tokens.</p>
        </div>
        <button
          onClick={handleSave}
          className="btn btn-primary rounded-3 fw-semibold px-4 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdSave size={18} /> Save Gateway Settings
        </button>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Payment aggregator routing and COD verification rules synchronized with mobile app checkout!</span>
        </div>
      )}

      {/* Gateway Cards Grid */}
      <div className="row g-4 mb-4">
        {gateways.map((gw) => (
          <div key={gw.id} className="col-12 col-lg-6">
            <div className="admin-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <div
                      className="rounded-3 bg-primary-soft text-primary d-flex align-items-center justify-content-center"
                      style={{ width: '42px', height: '42px' }}
                    >
                      <MdPayment size={22} color="#1E40AF" />
                    </div>
                    <div>
                      <h5 className="fw-bold text-dark mb-0">{gw.name}</h5>
                      <span className="text-muted small">MDR Fee: <strong>{gw.fee}</strong></span>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleStatus(gw.id)}
                    className="btn btn-link p-0 text-decoration-none"
                    title="Toggle Gateway"
                  >
                    {gw.status === 'Active' ? (
                      <MdToggleOn size={36} color="#10B981" />
                    ) : (
                      <MdToggleOff size={36} color="#94A3B8" />
                    )}
                  </button>
                </div>

                <div className="p-3 bg-light rounded-3 mb-3 border">
                  <div className="small fw-semibold text-dark mb-1">Supported Payment Rails:</div>
                  <div className="text-muted small">{gw.methods}</div>
                </div>

                <div className="row g-2 text-center mb-3">
                  <div className="col-6">
                    <div className="p-2 bg-light rounded-2 border">
                      <div className="small text-muted" style={{ fontSize: '11px' }}>SUCCESS RATE</div>
                      <div className="fw-bold text-success">{gw.successRate}</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-2 bg-light rounded-2 border">
                      <div className="small text-muted" style={{ fontSize: '11px' }}>AVG RESPONSE</div>
                      <div className="fw-bold text-dark">{gw.avgLatency}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center pt-2 border-top text-muted small">
                <span>Mode: <strong>{gw.testMode ? 'Sandbox' : 'Production Live'}</strong></span>
                <span className={`badge-pill-soft ${gw.status === 'Active' ? 'badge-success-soft' : 'badge-danger-soft'}`}>
                  {gw.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentManagement;
