import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MdLocalShipping,
  MdArrowBack,
  MdSave,
  MdCheckCircle,
  MdHttp,
  MdSecurity,
  MdLocationOn,
} from 'react-icons/md';

export const AddDeliveryPartner = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    type: '3PL Integrated API Carrier',
    contactPerson: '',
    phone: '',
    email: '',
    apiEndpoint: '',
    apiKey: '',
    trackingWebhook: '',
    serviceCoverage: 'PAN_INDIA',
    avgDeliveryDays: '2-3',
    maxWeightKg: '25',
    pricingModel: 'Per KG Distance Slab',
    status: 'Active',
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => {
      navigate('/delivery/all');
    }, 1200);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="btn btn-sm btn-light border rounded-pill px-3 py-1 mb-2 d-inline-flex align-items-center gap-1"
          >
            <MdArrowBack size={16} /> Back to Delivery Partners
          </button>
          <h2 className="fw-bold mb-1 text-dark">Add New Delivery Partner</h2>
          <p className="text-muted mb-0">Onboard a courier aggregator, rider fleet or configure webhook tracking APIs.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={22} color="#10B981" />
          <div>
            <strong>Carrier Connected Successfully!</strong> Real-time tracking webhook and routing rules activated.
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          {/* Left Column: Basic Info & Operational Details */}
          <div className="col-12 col-lg-8">
            <div className="admin-card p-4 mb-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdLocalShipping size={22} color="#1E40AF" /> Carrier Profile & Operation Mode
              </h5>
              <p className="text-muted small mb-4">Partner identification, primary point of contact and fleet setup.</p>

              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Carrier / Partner Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. DTDC Air Express"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Logistics Operating Model *</label>
                  <select name="type" className="form-select" value={formData.type} onChange={handleChange}>
                    <option value="3PL Integrated API Carrier">3PL Integrated API Carrier</option>
                    <option value="In-House Rider Fleet">In-House Rider Fleet (ShopKart)</option>
                    <option value="Hyperlocal On-Demand Bike">Hyperlocal On-Demand Bike Delivery</option>
                    <option value="Heavy Goods Freight Logistics">Heavy Goods Freight Logistics</option>
                  </select>
                </div>

                <div className="col-12 col-sm-4">
                  <label className="form-label small fw-semibold text-secondary">Contact Manager Name *</label>
                  <input
                    type="text"
                    name="contactPerson"
                    required
                    placeholder="Rakesh Nambiar"
                    className="form-control"
                    value={formData.contactPerson}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-sm-4">
                  <label className="form-label small fw-semibold text-secondary">Mobile / Support Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+91 98123 45678"
                    className="form-control"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-sm-4">
                  <label className="form-label small fw-semibold text-secondary">Dispatch Escalation Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="dispatch@dtdc.com"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Geographic Coverage Scope *</label>
                  <select name="serviceCoverage" className="form-select" value={formData.serviceCoverage} onChange={handleChange}>
                    <option value="PAN_INDIA">Pan-India (Nationwide Tier 1, 2, 3)</option>
                    <option value="METRO_ONLY">Metro Hubs Only (Delhi, Mumbai, BLR, HYD, CHN, KOL)</option>
                    <option value="HYPERLOCAL">Hyperlocal City Radius (Within 15 KM)</option>
                    <option value="NORTH_EAST">Special Economic / North-East Zone</option>
                  </select>
                </div>

                <div className="col-12 col-sm-3">
                  <label className="form-label small fw-semibold text-secondary">Avg SLA Time *</label>
                  <input
                    type="text"
                    name="avgDeliveryDays"
                    placeholder="e.g. 24-48 Hours"
                    className="form-control"
                    value={formData.avgDeliveryDays}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-sm-3">
                  <label className="form-label small fw-semibold text-secondary">Max Parcel Limit *</label>
                  <input
                    type="text"
                    name="maxWeightKg"
                    placeholder="30 Kg"
                    className="form-control"
                    value={formData.maxWeightKg}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* API Integration Details */}
            <div className="admin-card p-4">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdHttp size={22} color="#1E40AF" /> Carrier API & Tracking Webhook
              </h5>
              <p className="text-muted small mb-4">Connect manifest generation, tracking AWB endpoints and live webhook.</p>

              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">Manifest & AWB Endpoint URL</label>
                  <input
                    type="url"
                    name="apiEndpoint"
                    placeholder="https://api.carrier.com/v2/shipment/create"
                    className="form-control"
                    value={formData.apiEndpoint}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Secret API Token / Bearer Key</label>
                  <input
                    type="password"
                    name="apiKey"
                    placeholder="••••••••••••••••••••••••"
                    className="form-control"
                    value={formData.apiKey}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Live Status Webhook Endpoint</label>
                  <input
                    type="text"
                    name="trackingWebhook"
                    placeholder="https://shopkart.in/api/v1/webhook/tracking"
                    className="form-control"
                    value={formData.trackingWebhook}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing & Activation */}
          <div className="col-12 col-lg-4">
            <div className="admin-card p-4 mb-4">
              <h5 className="fw-bold text-dark mb-3">Partner Status</h5>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Activation State</label>
                <select name="status" className="form-select" value={formData.status} onChange={handleChange}>
                  <option value="Active">Active Carrier (Routing enabled)</option>
                  <option value="Under Maintenance">Under Maintenance (Temporarily off)</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Billing Calculation Scheme</label>
                <select name="pricingModel" className="form-select" value={formData.pricingModel} onChange={handleChange}>
                  <option value="Per KG Distance Slab">Per KG Distance Slab</option>
                  <option value="Flat Rate Per Order">Flat Rate Per Order</option>
                  <option value="Zone-Based Matrix">Zone-Based Matrix (Zone A/B/C)</option>
                </select>
              </div>
            </div>

            <div className="admin-card p-3">
              <button
                type="submit"
                className="btn btn-primary w-100 py-2 rounded-3 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2"
                style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
              >
                <MdSave size={18} /> Save & Activate Partner
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddDeliveryPartner;
