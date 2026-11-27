import React, { useState } from 'react';
import {
  MdLocalShipping,
  MdCheckCircle,
  MdSave,
  MdSpeed,
  MdLocationOn,
} from 'react-icons/md';

export const ShippingSettings = () => {
  const [config, setConfig] = useState({
    defaultCourier: 'Delhivery Surface & Air',
    freeShippingMinimum: 499,
    standardShippingFee: 40,
    expressShippingFee: 70,
    allowInternationalShipping: false,
    autoDispatchAWB: true,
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
          <h2 className="fw-bold mb-1 text-dark">Logistics & Shipping System Configuration</h2>
          <p className="text-muted mb-0">Default carrier allocation, automated AWB generation and customer shipping rates.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Shipping configuration parameters updated and applied to checkout!</span>
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <div className="admin-card p-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdLocalShipping size={22} color="#1E40AF" /> Carrier Defaults & Free Shipping Rules
              </h5>
              <p className="text-muted small mb-4">Default carrier used for automatic manifest generation.</p>

              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Default 3PL Courier Carrier *</label>
                  <select
                    className="form-select"
                    value={config.defaultCourier}
                    onChange={(e) => setConfig({ ...config, defaultCourier: e.target.value })}
                  >
                    <option value="Delhivery Surface & Air">Delhivery Surface & Air (Pan India)</option>
                    <option value="BlueDart Express Core">BlueDart Express Core</option>
                    <option value="ShopKart HyperLocal Fleet - BLR">ShopKart HyperLocal Fleet</option>
                  </select>
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Free Shipping Threshold (₹) *</label>
                  <input
                    type="number"
                    required
                    className="form-control fw-bold text-success"
                    value={config.freeShippingMinimum}
                    onChange={(e) => setConfig({ ...config, freeShippingMinimum: e.target.value })}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Standard Delivery Charge (₹) *</label>
                  <input
                    type="number"
                    required
                    className="form-control"
                    value={config.standardShippingFee}
                    onChange={(e) => setConfig({ ...config, standardShippingFee: e.target.value })}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Express Air Delivery Charge (₹) *</label>
                  <input
                    type="number"
                    required
                    className="form-control"
                    value={config.expressShippingFee}
                    onChange={(e) => setConfig({ ...config, expressShippingFee: e.target.value })}
                  />
                </div>

                <div className="col-12">
                  <div className="form-check form-switch pt-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="autoAWB"
                      checked={config.autoDispatchAWB}
                      onChange={(e) => setConfig({ ...config, autoDispatchAWB: e.target.checked })}
                    />
                    <label className="form-check-label fw-bold text-dark small" htmlFor="autoAWB">
                      Auto-Generate AWB Number When Order is Packed by Seller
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
                  <MdSave size={18} className="me-1" /> Save Shipping Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ShippingSettings;
