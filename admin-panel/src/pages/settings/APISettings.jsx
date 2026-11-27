import React, { useState } from 'react';
import {
  MdHttp,
  MdCheckCircle,
  MdSave,
  MdRefresh,
  MdKey,
} from 'react-icons/md';

export const APISettings = () => {
  const [keys, setKeys] = useState({
    mobileAppKey: 'shopkart_pub_live_981240182490124',
    serverSecretKey: '••••••••••••••••••••••••••••••••',
    mapsApiKey: 'AIzaSyA981240182490124GoogleMapsKey',
    firebaseFCMKey: 'AAAA981240182490124_FCM_Server_Key',
    webhookSecret: 'whsec_9812490182490124',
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
          <h2 className="fw-bold mb-1 text-dark">External API Keys & Developer Tokens</h2>
          <p className="text-muted mb-0">Manage Google Maps Geocoding, Firebase FCM server tokens and third-party webhook signing secrets.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>API security tokens and service endpoints synchronized!</span>
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <div className="admin-card p-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdKey size={22} color="#1E40AF" /> Cloud Integration Credentials
              </h5>
              <p className="text-muted small mb-4">Keys used by the React Native App and backend server microservices.</p>

              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">React Native Client Public API Key *</label>
                  <input
                    type="text"
                    required
                    className="form-control font-monospace small"
                    value={keys.mobileAppKey}
                    onChange={(e) => setKeys({ ...keys, mobileAppKey: e.target.value })}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">Google Maps Distance Matrix & Geocoding Key *</label>
                  <input
                    type="text"
                    required
                    className="form-control font-monospace small"
                    value={keys.mapsApiKey}
                    onChange={(e) => setKeys({ ...keys, mapsApiKey: e.target.value })}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">Firebase Cloud Messaging (FCM) Legacy Server Key *</label>
                  <input
                    type="password"
                    required
                    className="form-control font-monospace small"
                    value={keys.firebaseFCMKey}
                    onChange={(e) => setKeys({ ...keys, firebaseFCMKey: e.target.value })}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">Webhook Signing Secret *</label>
                  <input
                    type="text"
                    required
                    className="form-control font-monospace small"
                    value={keys.webhookSecret}
                    onChange={(e) => setKeys({ ...keys, webhookSecret: e.target.value })}
                  />
                </div>
              </div>

              <div className="pt-4 border-top mt-4 text-end">
                <button
                  type="submit"
                  className="btn btn-primary rounded-3 fw-bold px-4 py-2"
                  style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
                >
                  <MdSave size={18} className="me-1" /> Update API Keys
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default APISettings;
