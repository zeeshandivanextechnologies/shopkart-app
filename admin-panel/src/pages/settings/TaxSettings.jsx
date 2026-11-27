import React, { useState } from 'react';
import {
  MdAccountBalance,
  MdCheckCircle,
  MdSave,
  MdPercent,
} from 'react-icons/md';

export const TaxSettings = () => {
  const [config, setConfig] = useState({
    defaultGSTRate: '18',
    gstinNumber: '29AAAAA0000A1Z5',
    panNumber: 'AAAAA0000A',
    legalEntityName: 'ShopKart Multi-Vendor Technologies Pvt Ltd',
    enableTCS: true,
    tcsRate: '1.0',
    pricesInclusiveOfTax: true,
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
          <h2 className="fw-bold mb-1 text-dark">Taxation & GST System Rules</h2>
          <p className="text-muted mb-0">Platform GSTIN entity registration, 1% TCS compliance and checkout tax display rules.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Tax configuration and GST calculation parameters saved successfully!</span>
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <div className="admin-card p-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdAccountBalance size={22} color="#1E40AF" /> Corporate GSTIN Registration
              </h5>
              <p className="text-muted small mb-4">Government tax identification printed on all automated invoices.</p>

              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Corporate Registered Legal Name *</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    value={config.legalEntityName}
                    onChange={(e) => setConfig({ ...config, legalEntityName: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Company GSTIN (15 Digits) *</label>
                  <input
                    type="text"
                    required
                    className="form-control text-uppercase font-monospace"
                    value={config.gstinNumber}
                    onChange={(e) => setConfig({ ...config, gstinNumber: e.target.value })}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Permanent Account Number (PAN) *</label>
                  <input
                    type="text"
                    required
                    className="form-control text-uppercase font-monospace"
                    value={config.panNumber}
                    onChange={(e) => setConfig({ ...config, panNumber: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Default Standard GST Rate (%) *</label>
                  <input
                    type="number"
                    required
                    className="form-control fw-bold"
                    value={config.defaultGSTRate}
                    onChange={(e) => setConfig({ ...config, defaultGSTRate: e.target.value })}
                  />
                </div>

                <div className="col-12">
                  <div className="form-check form-switch pt-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="inclusiveTax"
                      checked={config.pricesInclusiveOfTax}
                      onChange={(e) => setConfig({ ...config, pricesInclusiveOfTax: e.target.checked })}
                    />
                    <label className="form-check-label fw-bold text-dark small" htmlFor="inclusiveTax">
                      Display All Catalog Prices Inclusive of GST Taxes
                    </label>
                  </div>
                </div>

                <div className="col-12">
                  <div className="form-check form-switch pt-1">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="tcsDeduct"
                      checked={config.enableTCS}
                      onChange={(e) => setConfig({ ...config, enableTCS: e.target.checked })}
                    />
                    <label className="form-check-label fw-bold text-dark small" htmlFor="tcsDeduct">
                      Deduct 1% TCS (Tax Collected at Source) Under Section 52 of CGST Act from Seller Payouts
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
                  <MdSave size={18} className="me-1" /> Save Tax Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default TaxSettings;
