import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MdArrowBack,
  MdSave,
  MdCloudUpload,
  MdAdd,
  MdDeleteOutline,
  MdCheckCircle,
} from 'react-icons/md';

export const AddProduct = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: 'Electronics',
    brand: '',
    sku: '',
    sellerId: 'SLR-904128',
    sellerName: 'Apex Tech Hub (Vendor)',
    price: '',
    mrp: '',
    stock: '',
    description: '',
    imageUrl: '',
    isApproved: true,
  });

  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.price || !formData.stock) {
      alert('Please fill all mandatory fields (Title, Price, Stock)');
      return;
    }

    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setToastMessage('✅ Product successfully created and published by Super Admin!');
      setTimeout(() => {
        navigate('/products/all');
      }, 1200);
    }, 700);
  };

  return (
    <div>
      {/* Top Header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div className="d-flex align-items-center gap-3">
          <button
            className="btn btn-light border rounded-3 p-2 d-flex align-items-center justify-content-center"
            onClick={() => navigate(-1)}
          >
            <MdArrowBack size={20} />
          </button>
          <div>
            <h2 className="fw-bold mb-1 text-dark">Add New Marketplace Product</h2>
            <p className="text-muted mb-0">Create and list a direct or vendor-backed item into the catalog.</p>
          </div>
        </div>
      </div>

      {toastMessage && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} /> {toastMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          {/* Left Column: Core Info */}
          <div className="col-12 col-lg-8">
            <div className="admin-card p-4 mb-4">
              <h5 className="fw-bold text-dark mb-3">General Information</h5>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Product Title *</label>
                <input
                  type="text"
                  name="title"
                  className="form-control rounded-3 py-2 shadow-none border"
                  placeholder="e.g. Apple MacBook Air M3 15-inch 16GB RAM"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="row g-3 mb-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Category *</label>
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
                    <option value="Home & Kitchen">Home & Kitchen</option>
                  </select>
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-semibold text-secondary">Brand Name</label>
                  <input
                    type="text"
                    name="brand"
                    className="form-control rounded-3 py-2 shadow-none border"
                    placeholder="e.g. Apple / Nike / Samsung"
                    value={formData.brand}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Product Description</label>
                <textarea
                  name="description"
                  rows={4}
                  className="form-control rounded-3 shadow-none border"
                  placeholder="Detail out specs, box contents, key benefits, and warranty terms..."
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Pricing & Stock Card */}
            <div className="admin-card p-4 mb-4">
              <h5 className="fw-bold text-dark mb-3">Pricing & Inventory</h5>

              <div className="row g-3">
                <div className="col-12 col-sm-4">
                  <label className="form-label small fw-semibold text-secondary">Selling Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    className="form-control rounded-3 py-2 shadow-none border"
                    placeholder="e.g. 14999"
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12 col-sm-4">
                  <label className="form-label small fw-semibold text-secondary">MRP Strike Price (₹)</label>
                  <input
                    type="number"
                    name="mrp"
                    className="form-control rounded-3 py-2 shadow-none border"
                    placeholder="e.g. 19999"
                    value={formData.mrp}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-12 col-sm-4">
                  <label className="form-label small fw-semibold text-secondary">Stock Inventory *</label>
                  <input
                    type="number"
                    name="stock"
                    className="form-control rounded-3 py-2 shadow-none border"
                    placeholder="e.g. 50"
                    value={formData.stock}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Image, SKU, Assigned Seller & Approval */}
          <div className="col-12 col-lg-4">
            {/* Image Preview & URL */}
            <div className="admin-card p-4 mb-4">
              <h5 className="fw-bold text-dark mb-3">Product Image</h5>
              <div className="mb-3">
                <input
                  type="url"
                  name="imageUrl"
                  className="form-control rounded-3 py-2 shadow-none border mb-2 small"
                  placeholder="Image URL (Unsplash/CDN)..."
                  value={formData.imageUrl}
                  onChange={handleChange}
                />
              </div>

              <div
                className="rounded-3 border border-2 border-dashed d-flex flex-column align-items-center justify-content-center p-3 text-center bg-light"
                style={{ height: '200px' }}
              >
                {formData.imageUrl ? (
                  <img
                    src={formData.imageUrl}
                    alt="Preview"
                    className="img-fluid rounded-3 object-fit-cover"
                    style={{ maxHeight: '180px' }}
                    onError={(e) => (e.target.style.display = 'none')}
                  />
                ) : (
                  <div className="text-muted">
                    <MdCloudUpload size={40} className="mb-2 text-primary" />
                    <div className="small fw-semibold">Enter Image URL above</div>
                    <div style={{ fontSize: '11px' }}>JPG, PNG or WebP high-resolution</div>
                  </div>
                )}
              </div>
            </div>

            {/* Merchant Assignment & SKU */}
            <div className="admin-card p-4 mb-4">
              <h5 className="fw-bold text-dark mb-3">Seller & Logistics</h5>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">SKU Code</label>
                <input
                  type="text"
                  name="sku"
                  className="form-control rounded-3 py-2 shadow-none border text-uppercase"
                  placeholder="e.g. SK-MAC15-M3"
                  value={formData.sku}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Assigned Vendor Store</label>
                <select
                  name="sellerName"
                  className="form-select rounded-3 py-2 shadow-none border"
                  value={formData.sellerName}
                  onChange={handleChange}
                >
                  <option value="Apex Tech Hub (Vendor)">Apex Tech Hub</option>
                  <option value="Nike Official Store">Nike Official Store</option>
                  <option value="Zara Elite Fashion">Zara Elite Fashion</option>
                  <option value="Himalayan Organics">Himalayan Organics</option>
                  <option value="ShopKart In-House Warehouse">ShopKart Retail (In-House)</option>
                </select>
              </div>

              <div className="form-check form-switch mt-3 pt-2 border-top">
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="isApproved"
                  id="approvalSwitch"
                  checked={formData.isApproved}
                  onChange={handleChange}
                />
                <label className="form-check-label small fw-semibold text-dark" htmlFor="approvalSwitch">
                  Auto-Approve for Mobile App
                </label>
                <div className="text-muted small" style={{ fontSize: '11px' }}>
                  If active, product goes live immediately without review queue.
                </div>
              </div>
            </div>

            {/* Action Buttons */}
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
                {saving ? (
                  <>
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                    Saving...
                  </>
                ) : (
                  <>
                    <MdSave size={18} /> Save & Publish
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
