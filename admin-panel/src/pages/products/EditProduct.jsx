import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  MdArrowBack,
  MdSave,
  MdCloudUpload,
  MdCheckCircle,
  MdLayers,
} from 'react-icons/md';

export const EditProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    id: id || 'PRD-101',
    title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    category: 'Electronics',
    brand: 'Sony',
    sku: 'SNY-WH-1000XM5',
    sellerName: 'Apex Tech Hub',
    price: '29990',
    mrp: '34990',
    stock: '42',
    description: 'Industry leading noise canceling with two processors and 8 microphones. Crystal clear hands-free calling and up to 30 hours battery life with quick charging.',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    status: 'Approved',
  });

  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setToastMessage('✅ Product updated successfully by Super Admin!');
      setTimeout(() => {
        navigate('/products/all');
      }, 1200);
    }, 700);
  };

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div className="d-flex align-items-center gap-3">
          <button
            className="btn btn-light border rounded-3 p-2 d-flex align-items-center justify-content-center"
            onClick={() => navigate(-1)}
          >
            <MdArrowBack size={20} />
          </button>
          <div>
            <div className="d-flex align-items-center gap-2">
              <h2 className="fw-bold mb-0 text-dark">Edit Product Details</h2>
              <span className="badge bg-primary text-white rounded-pill px-2 py-1">{formData.id}</span>
            </div>
            <p className="text-muted mb-0">Modify listing attributes, pricing, stock levels or marketplace status.</p>
          </div>
        </div>
        <button
          className="btn btn-outline-primary d-flex align-items-center gap-1 fw-semibold rounded-3 px-3"
          onClick={() => navigate(`/products/variants/${formData.id}`)}
        >
          <MdLayers size={18} /> Manage Variants
        </button>
      </div>

      {toastMessage && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} /> {toastMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <div className="admin-card p-4 mb-4">
              <h5 className="fw-bold text-dark mb-3">General Information</h5>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Product Title *</label>
                <input
                  type="text"
                  name="title"
                  className="form-control rounded-3 py-2 shadow-none border"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="row g-3 mb-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Category</label>
                  <select
                    name="category"
                    className="form-select rounded-3 py-2 shadow-none border"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="Electronics">Electronics & Audio</option>
                    <option value="Footwear">Footwear & Sneakers</option>
                    <option value="Fashion">Fashion & Apparel</option>
                    <option value="Grocery">Daily Groceries</option>
                  </select>
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Brand</label>
                  <input
                    type="text"
                    name="brand"
                    className="form-control rounded-3 py-2 shadow-none border"
                    value={formData.brand}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Description</label>
                <textarea
                  name="description"
                  rows={4}
                  className="form-control rounded-3 shadow-none border"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="admin-card p-4 mb-4">
              <h5 className="fw-bold text-dark mb-3">Pricing & Inventory</h5>
              <div className="row g-3">
                <div className="col-12 col-sm-4">
                  <label className="form-label small fw-semibold text-secondary">Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    className="form-control rounded-3 py-2 shadow-none border"
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-12 col-sm-4">
                  <label className="form-label small fw-semibold text-secondary">MRP (₹)</label>
                  <input
                    type="number"
                    name="mrp"
                    className="form-control rounded-3 py-2 shadow-none border"
                    value={formData.mrp}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12 col-sm-4">
                  <label className="form-label small fw-semibold text-secondary">Available Stock *</label>
                  <input
                    type="number"
                    name="stock"
                    className="form-control rounded-3 py-2 shadow-none border"
                    value={formData.stock}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <div className="admin-card p-4 mb-4">
              <h5 className="fw-bold text-dark mb-3">Product Image</h5>
              <input
                type="url"
                name="imageUrl"
                className="form-control rounded-3 py-2 shadow-none border mb-2 small"
                value={formData.imageUrl}
                onChange={handleChange}
              />
              <div
                className="rounded-3 border border-2 border-dashed d-flex align-items-center justify-content-center p-2 bg-light"
                style={{ height: '220px' }}
              >
                <img
                  src={formData.imageUrl}
                  alt="Preview"
                  className="img-fluid rounded-3 object-fit-cover"
                  style={{ maxHeight: '200px' }}
                />
              </div>
            </div>

            <div className="admin-card p-4 mb-4">
              <h5 className="fw-bold text-dark mb-3">Status & Metadata</h5>
              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">SKU Code</label>
                <input
                  type="text"
                  name="sku"
                  className="form-control rounded-3 py-2 shadow-none border text-uppercase"
                  value={formData.sku}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Approval Status</label>
                <select
                  name="status"
                  className="form-select rounded-3 py-2 shadow-none border"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Approved">Approved (Live)</option>
                  <option value="Pending">Pending Review</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div className="d-flex gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary w-50 rounded-3 py-2 fw-semibold"
                onClick={() => navigate('/products/all')}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="btn btn-primary w-50 rounded-3 py-2 fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm"
                style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
              >
                {saving ? 'Updating...' : <><MdSave size={18} /> Update</>}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditProduct;
