import React, { useState } from 'react';
import {
  MdAttachMoney,
  MdSave,
  MdCheckCircle,
  MdLocalShipping,
  MdSpeed,
  MdPercent,
} from 'react-icons/md';

export const DeliveryCharges = () => {
  const [shippingRules, setShippingRules] = useState([
    {
      id: 1,
      tierName: 'Standard Surface Shipping (Within State)',
      basePrice: 40,
      freeShippingThreshold: 499,
      perKgAddon: 15,
      estimatedTime: '2-4 Days',
    },
    {
      id: 2,
      tierName: 'National Express Air Cargo (Inter-State)',
      basePrice: 70,
      freeShippingThreshold: 999,
      perKgAddon: 25,
      estimatedTime: '1-2 Days',
    },
    {
      id: 3,
      tierName: 'Hyperlocal Same-Day Express (Within City)',
      basePrice: 50,
      freeShippingThreshold: 399,
      perKgAddon: 20,
      estimatedTime: '90-120 Mins',
    },
    {
      id: 4,
      tierName: 'Special Terrain & Remote Delivery (Zone D)',
      basePrice: 120,
      freeShippingThreshold: 1499,
      perKgAddon: 40,
      estimatedTime: '5-7 Days',
    },
  ]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleChargeChange = (id, field, value) => {
    setShippingRules(
      shippingRules.map((rule) => (rule.id === id ? { ...rule, [field]: parseFloat(value) || 0 } : rule))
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
          <h2 className="fw-bold mb-1 text-dark">Delivery Charges & Shipping Rates</h2>
          <p className="text-muted mb-0">Set customer shipping fees, free delivery cart thresholds and weight surcharges.</p>
        </div>
        <button
          onClick={handleSave}
          className="btn btn-primary rounded-3 fw-semibold px-4 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdSave size={18} /> Save Shipping Rates
        </button>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Delivery charge pricing tables updated across customer cart and checkout!</span>
        </div>
      )}

      {/* Top 3 Stat Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">FREE SHIPPING CART THRESHOLD</span>
            <h3 className="fw-bold text-success mt-2 mb-0">₹499 Cart Value</h3>
            <span className="small text-muted mt-1 d-block">Applies to standard orders</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">AVG SHIPPING FEE PER PAID ORDER</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">₹48.50</h3>
            <span className="small text-muted mt-1 d-block">Covers logistics carrier partner cost</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">FREE DELIVERY QUALIFICATION RATE</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">78.4% Carts</h3>
            <span className="small text-success fw-semibold mt-1 d-block">Boosts Average Order Value</span>
          </div>
        </div>
      </div>

      {/* Charges Matrix Table */}
      <div className="admin-card p-4">
        <h5 className="fw-bold text-dark mb-1">Shipping Fee & Surcharge Matrix</h5>
        <p className="text-muted small mb-4">Adjust base delivery cost and minimum basket size required for free delivery.</p>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Delivery Tier / Method</th>
                <th>Base Shipping Fee</th>
                <th>Free Delivery Threshold</th>
                <th>Additional Weight Surcharge (/Kg)</th>
                <th>Delivery SLA</th>
                <th className="text-end">Status</th>
              </tr>
            </thead>
            <tbody>
              {shippingRules.map((rule) => (
                <tr key={rule.id}>
                  <td className="fw-bold text-dark">
                    <div className="d-flex align-items-center gap-2">
                      <MdLocalShipping size={18} color="#1E40AF" />
                      {rule.tierName}
                    </div>
                  </td>
                  <td>
                    <div className="input-group input-group-sm" style={{ width: '110px' }}>
                      <span className="input-group-text bg-light">₹</span>
                      <input
                        type="number"
                        className="form-control fw-bold text-dark"
                        value={rule.basePrice}
                        onChange={(e) => handleChargeChange(rule.id, 'basePrice', e.target.value)}
                      />
                    </div>
                  </td>
                  <td>
                    <div className="input-group input-group-sm" style={{ width: '130px' }}>
                      <span className="input-group-text bg-light">Orders &gt; ₹</span>
                      <input
                        type="number"
                        className="form-control fw-bold text-success"
                        value={rule.freeShippingThreshold}
                        onChange={(e) => handleChargeChange(rule.id, 'freeShippingThreshold', e.target.value)}
                      />
                    </div>
                  </td>
                  <td>
                    <div className="input-group input-group-sm" style={{ width: '110px' }}>
                      <span className="input-group-text bg-light">+₹</span>
                      <input
                        type="number"
                        className="form-control"
                        value={rule.perKgAddon}
                        onChange={(e) => handleChargeChange(rule.id, 'perKgAddon', e.target.value)}
                      />
                    </div>
                  </td>
                  <td className="fw-semibold text-secondary small">{rule.estimatedTime}</td>
                  <td className="text-end">
                    <span className="badge-pill-soft badge-success-soft">Active Rule</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DeliveryCharges;
