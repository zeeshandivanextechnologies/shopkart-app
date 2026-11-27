import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  MdArrowBack,
  MdSave,
  MdCheckCircle,
} from 'react-icons/md';

export const EditCategory = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    id: id || 'CAT-1',
    name: 'Electronics & Gadgets',
    slug: 'electronics',
    iconEmoji: '⚡',
    description: 'Smartphones, premium headphones, laptops, wearables, accessories and smart audio gear.',
    featured: true,
  });

  const [saving, setSaving] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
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
          <div className="d-flex align-items-center gap-2">
            <h2 className="fw-bold mb-0 text-dark">Edit Category</h2>
            <span className="badge bg-primary text-white rounded-pill">{formData.id}</span>
          </div>
          <p className="text-muted mb-0">Update department details, slug, and home page feature badge.</p>
        </div>
      </div>

      <div className="row">
        <div className="col-12 col-lg-8">
          <div className="admin-card p-4">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Category Name</label>
                <input
                  type="text"
                  className="form-control rounded-3 py-2 shadow-none border"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="row g-3 mb-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">URL Slug</label>
                  <input
                    type="text"
                    className="form-control rounded-3 py-2 shadow-none border font-monospace text-muted"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Icon / Emoji</label>
                  <input
                    type="text"
                    className="form-control rounded-3 py-2 shadow-none border"
                    value={formData.iconEmoji}
                    onChange={(e) => setFormData({ ...formData, iconEmoji: e.target.value })}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Description</label>
                <textarea
                  rows={3}
                  className="form-control rounded-3 shadow-none border"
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
                  Feature on Mobile App Home Carousel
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
                  {saving ? 'Updating...' : <><MdSave size={18} /> Update Category</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditCategory;
