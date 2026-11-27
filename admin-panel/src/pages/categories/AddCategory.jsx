import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MdArrowBack,
  MdSave,
  MdCheckCircle,
} from 'react-icons/md';

export const AddCategory = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    iconEmoji: '🛍️',
    description: '',
    featured: false,
    orderIndex: '1',
  });

  const [saving, setSaving] = useState(false);

  const handleNameChange = (e) => {
    const val = e.target.value;
    const generatedSlug = val
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    setFormData({
      ...formData,
      name: val,
      slug: generatedSlug,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) {
      alert('Please enter a category name');
      return;
    }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      navigate('/categories/all');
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
          <h2 className="fw-bold mb-1 text-dark">Add New Category</h2>
          <p className="text-muted mb-0">Create a top-level product department visible in customer mobile browsing.</p>
        </div>
      </div>

      <div className="row">
        <div className="col-12 col-lg-8">
          <div className="admin-card p-4">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Category Name *</label>
                <input
                  type="text"
                  className="form-control rounded-3 py-2 shadow-none border"
                  placeholder="e.g. Sports & Outdoors"
                  value={formData.name}
                  onChange={handleNameChange}
                  required
                />
              </div>

              <div className="row g-3 mb-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">URL Slug (Auto Generated)</label>
                  <input
                    type="text"
                    className="form-control rounded-3 py-2 shadow-none border text-muted font-monospace"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Icon / Emoji</label>
                  <input
                    type="text"
                    className="form-control rounded-3 py-2 shadow-none border"
                    placeholder="e.g. ⚽ or 👟"
                    value={formData.iconEmoji}
                    onChange={(e) => setFormData({ ...formData, iconEmoji: e.target.value })}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Department Description</label>
                <textarea
                  rows={3}
                  className="form-control rounded-3 shadow-none border"
                  placeholder="Summary of products falling under this category..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="form-check form-switch mb-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="featuredSwitch"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                />
                <label className="form-check-label small fw-semibold text-dark" htmlFor="featuredSwitch">
                  Feature in Mobile App Home Page Carousel
                </label>
              </div>

              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-outline-secondary rounded-3 px-4 py-2 fw-semibold"
                  onClick={() => navigate('/categories/all')}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn btn-primary rounded-3 px-4 py-2 fw-bold d-flex align-items-center gap-2"
                  style={{ backgroundColor: '#1E40AF' }}
                >
                  {saving ? 'Saving...' : <><MdSave size={18} /> Save Category</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCategory;
