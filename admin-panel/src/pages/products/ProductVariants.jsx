import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  MdArrowBack,
  MdAdd,
  MdLayers,
  MdEdit,
  MdDeleteOutline,
  MdCheckCircle,
  MdSave,
} from 'react-icons/md';

export const ProductVariants = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [parentProduct] = useState({
    id: id || 'PRD-101',
    title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    basePrice: 29990,
    category: 'Electronics',
  });

  const [variants, setVariants] = useState([
    {
      id: 'VAR-1',
      name: 'Platinum Silver',
      color: '#E2E8F0',
      sizeOrStorage: 'Standard',
      sku: 'SNY-WH-1000XM5-SLV',
      price: 29990,
      stock: 24,
      status: 'Active',
    },
    {
      id: 'VAR-2',
      name: 'Midnight Black',
      color: '#0F172A',
      sizeOrStorage: 'Standard',
      sku: 'SNY-WH-1000XM5-BLK',
      price: 29990,
      stock: 12,
      status: 'Active',
    },
    {
      id: 'VAR-3',
      name: 'Smoky White Special Edition',
      color: '#F8FAFC',
      sizeOrStorage: 'Bundle with Carrying Case',
      sku: 'SNY-WH-1000XM5-WHT',
      price: 30990,
      stock: 6,
      status: 'Active',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newVariant, setNewVariant] = useState({
    name: '',
    color: '#000000',
    sizeOrStorage: '',
    sku: '',
    price: parentProduct.basePrice,
    stock: 10,
  });

  const handleAddVariant = (e) => {
    e.preventDefault();
    if (!newVariant.name || !newVariant.sku) {
      alert('Please enter variant name and SKU');
      return;
    }
    const created = {
      id: `VAR-${variants.length + 1}`,
      ...newVariant,
      status: 'Active',
    };
    setVariants([...variants, created]);
    setShowAddModal(false);
    setNewVariant({
      name: '',
      color: '#000000',
      sizeOrStorage: '',
      sku: '',
      price: parentProduct.basePrice,
      stock: 10,
    });
  };

  const handleDeleteVariant = (varId) => {
    if (window.confirm('Delete this variant from the product?')) {
      setVariants(variants.filter((v) => v.id !== varId));
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div className="d-flex align-items-center gap-3">
          <button
            className="btn btn-light border rounded-3 p-2 d-flex align-items-center justify-content-center"
            onClick={() => navigate(-1)}
          >
            <MdArrowBack size={20} />
          </button>
          <div>
            <div className="d-flex align-items-center gap-2">
              <h2 className="fw-bold mb-0 text-dark">Product SKU Variants</h2>
              <span className="badge bg-primary text-white rounded-pill px-2 py-1">{parentProduct.id}</span>
            </div>
            <p className="text-muted mb-0">Managing sizes, colors, styles and inventory bundles for: <strong>{parentProduct.title}</strong></p>
          </div>
        </div>
        <button
          className="btn btn-primary fw-semibold rounded-3 px-3 d-flex align-items-center gap-1 shadow-sm"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
          onClick={() => setShowAddModal(true)}
        >
          <MdAdd size={20} /> Add New Variant
        </button>
      </div>

      {/* Variants Table Card */}
      <div className="admin-card p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h5 className="fw-bold text-dark mb-0">Configured SKUs ({variants.length})</h5>
            <p className="text-muted small mb-0">Each variant possesses an independent inventory count, price tag, and barcode SKU.</p>
          </div>
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Variant Name & Color</th>
                <th>Spec / Size / Storage</th>
                <th>SKU Barcode</th>
                <th>Listing Price</th>
                <th>Available Stock</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {variants.map((v) => (
                <tr key={v.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className="rounded-circle border shadow-xs"
                        style={{
                          width: '20px',
                          height: '20px',
                          backgroundColor: v.color || '#CBD5E1',
                        }}
                      />
                      <span className="fw-bold text-dark">{v.name}</span>
                    </div>
                  </td>
                  <td><span className="badge bg-light text-dark border">{v.sizeOrStorage}</span></td>
                  <td className="text-muted small fw-semibold">{v.sku}</td>
                  <td className="fw-bold text-dark">₹{Number(v.price).toLocaleString()}</td>
                  <td>
                    <span className={`fw-bold small ${v.stock <= 5 ? 'text-danger' : 'text-success'}`}>
                      {v.stock} units
                    </span>
                  </td>
                  <td>
                    <span className="badge-pill-soft badge-success-soft">
                      {v.status}
                    </span>
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-light border p-1 rounded-2 text-danger"
                      onClick={() => handleDeleteVariant(v.id)}
                      title="Delete Variant"
                    >
                      <MdDeleteOutline size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Variant Modal */}
      {showAddModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
              <div className="modal-header bg-primary text-white p-3">
                <h5 className="modal-title fw-bold text-white mb-0">Create Product Variant</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowAddModal(false)}
                />
              </div>
              <form onSubmit={handleAddVariant}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Variant Name *</label>
                    <input
                      type="text"
                      className="form-control rounded-3 py-2 shadow-none border"
                      placeholder="e.g. Midnight Black / 128GB / XL Size"
                      value={newVariant.name}
                      onChange={(e) => setNewVariant({ ...newVariant, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="row g-3 mb-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold text-secondary">Color Code</label>
                      <div className="d-flex align-items-center gap-2">
                        <input
                          type="color"
                          className="form-control form-control-color border rounded-3 p-1"
                          value={newVariant.color}
                          onChange={(e) => setNewVariant({ ...newVariant, color: e.target.value })}
                        />
                        <span className="small text-muted">{newVariant.color}</span>
                      </div>
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold text-secondary">Size / Spec</label>
                      <input
                        type="text"
                        className="form-control rounded-3 py-2 shadow-none border"
                        placeholder="e.g. 256GB / Size 9"
                        value={newVariant.sizeOrStorage}
                        onChange={(e) => setNewVariant({ ...newVariant, sizeOrStorage: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">SKU Code *</label>
                    <input
                      type="text"
                      className="form-control rounded-3 py-2 shadow-none border text-uppercase"
                      placeholder="e.g. SNY-WH-MID-01"
                      value={newVariant.sku}
                      onChange={(e) => setNewVariant({ ...newVariant, sku: e.target.value })}
                      required
                    />
                  </div>

                  <div className="row g-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold text-secondary">Variant Price (₹)</label>
                      <input
                        type="number"
                        className="form-control rounded-3 py-2 shadow-none border"
                        value={newVariant.price}
                        onChange={(e) => setNewVariant({ ...newVariant, price: Number(e.target.value) })}
                        required
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold text-secondary">Initial Stock</label>
                      <input
                        type="number"
                        className="form-control rounded-3 py-2 shadow-none border"
                        value={newVariant.stock}
                        onChange={(e) => setNewVariant({ ...newVariant, stock: Number(e.target.value) })}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="modal-footer border-0 p-3 bg-light">
                  <button
                    type="button"
                    className="btn btn-outline-secondary rounded-3 px-3"
                    onClick={() => setShowAddModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary rounded-3 px-4 fw-bold"
                    style={{ backgroundColor: '#1E40AF' }}
                  >
                    Create Variant
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductVariants;
