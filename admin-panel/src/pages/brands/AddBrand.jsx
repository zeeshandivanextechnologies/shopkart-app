import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MdArrowBack,
  MdSave,
  MdCloudUpload,
  MdCheckCircle,
} from 'react-icons/md';

export const AddBrand = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    originCountry: 'India',
    category: 'Electronics & Audio',
    logoUrl: '',
    websiteUrl: '',
    verified: true,
  });

  const [saving, setSaving] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) {
      alert('Please enter brand name');
      return;
    }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      navigate('/brands/all');
    }, 600);
  };

  return (
    <div>
      <div className="d-flex align-items-center gap-3 mb-4">
        <button
          className="btn btn-light border rounded-3 p-2 d-flex align-items-center justify-content-center"
          onClick={() => navigate(-1)}
        >
          <MdArrowBack size={20} />
        </button>
        <div>
          <h2 className="fw-bold mb-1 text-dark">Register New Brand</h2>
          <p className="text-muted mb-0">Add an authorized brand for seller product attribution and official badges.</p>
        </div>
      </div>

      <div className="row">
        <div className="col-12 col-lg-8">
          <div className="admin-card p-4">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Brand Name *</label>
                <input
                  type="text"
                  className="form-control rounded-3 py-2 shadow-none border"
                  placeholder="e.g. Puma or Samsung"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="row g-3 mb-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Primary Category</label>
                  <select
                    className="form-select rounded-3 py-2 shadow-none border"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="Electronics & Audio">Electronics & Audio</option>
                    <option value="Footwear & Sportswear">Footwear & Sportswear</option>
                    <option value="Fashion & Apparel">Fashion & Apparel</option>
                    <option value="Daily Groceries">Daily Groceries</option>
                    <option value="Home & Kitchen">Home & Kitchen</option>
                  </select>
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Country of Origin</label>
                  <input
                    type="text"
                    className="form-control rounded-3 py-2 shadow-none border"
                    value={formData.originCountry}
                    onChange={(e) => setFormData({ ...formData, originCountry: e.target.value })}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Brand Logo URL</label>
                <input
                  type="url"
                  className="form-control rounded-3 py-2 shadow-none border"
                  placeholder="https://... logo image link"
                  value={formData.logoUrl}
                  onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Official Website URL (Optional)</label>
                <input
                  type="url"
                  className="form-control rounded-3 py-2 shadow-none border"
                  placeholder="https://brand-domain.com"
                  value={formData.websiteUrl}
                  onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                />
              </div>

              <div className="form-check form-switch mb-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="verifiedSwitch"
                  checked={formData.verified}
                  onChange={(e) => setFormData({ ...formData, verified: e.target.checked })}
                />
                <label className="form-check-label small fw-semibold text-dark" htmlFor="verifiedSwitch">
                  Grant Official Brand Verification Badge
                </label>
              </div>

              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-outline-secondary rounded-3 px-4 py-2 fw-semibold"
                  onClick={() => navigate('/brands/all')}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn btn-primary rounded-3 px-4 py-2 fw-bold d-flex align-items-center gap-2"
                  style={{ backgroundColor: '#1E40AF' }}
                >
                  {saving ? 'Registering...' : <><MdSave size={18} /> Register Brand</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddBrand;
