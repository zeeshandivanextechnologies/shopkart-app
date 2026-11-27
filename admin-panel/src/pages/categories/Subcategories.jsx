import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  MdAdd,
  MdSearch,
  MdDeleteOutline,
  MdEdit,
  MdArrowBack,
  MdSave,
} from 'react-icons/md';

export const Subcategories = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'ALL';

  const [selectedParentCat, setSelectedParentCat] = useState(initialCat);
  const [searchTerm, setSearchTerm] = useState('');

  const [subcategories, setSubcategories] = useState([
    { id: 'SUB-1', name: 'Smartphones & Flagships', slug: 'smartphones', parent: 'electronics', parentName: 'Electronics & Gadgets', productsCount: 142, status: 'Active' },
    { id: 'SUB-2', name: 'Wireless Headphones & Earbuds', slug: 'headphones', parent: 'electronics', parentName: 'Electronics & Gadgets', productsCount: 88, status: 'Active' },
    { id: 'SUB-3', name: 'Smartwatches & Fitness Bands', slug: 'smartwatches', parent: 'electronics', parentName: 'Electronics & Gadgets', productsCount: 65, status: 'Active' },
    { id: 'SUB-4', name: "Men's Casual & Formal Shirts", slug: 'mens-shirts', parent: 'fashion', parentName: 'Fashion & Apparel', productsCount: 220, status: 'Active' },
    { id: 'SUB-5', name: 'Running & Sports Sneakers', slug: 'sneakers', parent: 'footwear', parentName: 'Footwear & Sneakers', productsCount: 115, status: 'Active' },
    { id: 'SUB-6', name: 'Organic Spices & Saffron', slug: 'spices', parent: 'groceries', parentName: 'Daily Groceries & Essentials', productsCount: 94, status: 'Active' },
    { id: 'SUB-7', name: 'Air Fryers & Blenders', slug: 'kitchen-appliances', parent: 'home-kitchen', parentName: 'Home & Kitchen Appliances', productsCount: 68, status: 'Active' },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newSub, setNewSub] = useState({
    name: '',
    parent: 'electronics',
    slug: '',
  });

  const handleCreateSub = (e) => {
    e.preventDefault();
    if (!newSub.name) return;
    const parentMap = {
      electronics: 'Electronics & Gadgets',
      fashion: 'Fashion & Apparel',
      footwear: 'Footwear & Sneakers',
      groceries: 'Daily Groceries & Essentials',
      'home-kitchen': 'Home & Kitchen Appliances',
    };
    const created = {
      id: `SUB-${subcategories.length + 1}`,
      name: newSub.name,
      slug: newSub.slug || newSub.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      parent: newSub.parent,
      parentName: parentMap[newSub.parent] || 'General',
      productsCount: 0,
      status: 'Active',
    };
    setSubcategories([...subcategories, created]);
    setShowAddModal(false);
    setNewSub({ name: '', parent: 'electronics', slug: '' });
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this subcategory?')) {
      setSubcategories(subcategories.filter((s) => s.id !== id));
    }
  };

  const filtered = subcategories.filter((s) => {
    const matchesCat = selectedParentCat === 'ALL' || s.parent === selectedParentCat;
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.parentName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Subcategory Classification</h2>
          <p className="text-muted mb-0">Manage child categories, deep product mapping and departmental trees.</p>
        </div>
        <button
          className="btn btn-primary rounded-3 px-3 fw-semibold d-flex align-items-center gap-1 shadow-sm"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
          onClick={() => setShowAddModal(true)}
        >
          <MdAdd size={20} /> Add Subcategory
        </button>
      </div>

      {/* Filter Row */}
      <div className="admin-card p-3 mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-6">
            <div className="d-flex align-items-center bg-light rounded-3 px-3 py-2 border">
              <MdSearch size={18} color="#64748B" className="me-2" />
              <input
                type="text"
                className="form-control form-control-sm bg-transparent border-0 p-0 shadow-none"
                placeholder="Search subcategory name or slug..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-12 col-md-4">
            <select
              className="form-select form-select-sm border rounded-3 py-2"
              value={selectedParentCat}
              onChange={(e) => setSelectedParentCat(e.target.value)}
            >
              <option value="ALL">All Parent Categories</option>
              <option value="electronics">Electronics & Gadgets</option>
              <option value="fashion">Fashion & Apparel</option>
              <option value="footwear">Footwear & Sneakers</option>
              <option value="groceries">Daily Groceries</option>
              <option value="home-kitchen">Home & Kitchen</option>
            </select>
          </div>
        </div>
      </div>

      {/* Subcategories Table */}
      <div className="admin-card p-4">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Subcategory</th>
                <th>Parent Department</th>
                <th>URL Slug</th>
                <th>Assigned Items</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td>
                    <div className="fw-bold text-dark">{s.name}</div>
                    <span className="text-muted small" style={{ fontSize: '11px' }}>ID: {s.id}</span>
                  </td>
                  <td>
                    <span className="badge bg-light text-secondary border">{s.parentName}</span>
                  </td>
                  <td className="text-muted font-monospace small">/{s.slug}</td>
                  <td className="fw-bold text-dark">{s.productsCount} products</td>
                  <td>
                    <span className="badge-pill-soft badge-success-soft">{s.status}</span>
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-light border p-1 rounded-2 text-danger"
                      onClick={() => handleDelete(s.id)}
                      title="Delete Subcategory"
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

      {/* Add Subcategory Modal */}
      {showAddModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
              <div className="modal-header bg-primary text-white p-3">
                <h5 className="modal-title fw-bold text-white mb-0">Create Subcategory</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowAddModal(false)}
                />
              </div>
              <form onSubmit={handleCreateSub}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Parent Department *</label>
                    <select
                      className="form-select rounded-3 py-2 shadow-none border"
                      value={newSub.parent}
                      onChange={(e) => setNewSub({ ...newSub, parent: e.target.value })}
                    >
                      <option value="electronics">Electronics & Gadgets</option>
                      <option value="fashion">Fashion & Apparel</option>
                      <option value="footwear">Footwear & Sneakers</option>
                      <option value="groceries">Daily Groceries</option>
                      <option value="home-kitchen">Home & Kitchen</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Subcategory Name *</label>
                    <input
                      type="text"
                      className="form-control rounded-3 py-2 shadow-none border"
                      placeholder="e.g. Wireless Noise Cancelling Headphones"
                      value={newSub.name}
                      onChange={(e) => setNewSub({ ...newSub, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Slug (Optional)</label>
                    <input
                      type="text"
                      className="form-control rounded-3 py-2 shadow-none border font-monospace text-muted"
                      placeholder="e.g. wireless-headphones"
                      value={newSub.slug}
                      onChange={(e) => setNewSub({ ...newSub, slug: e.target.value })}
                    />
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
                    Create Subcategory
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

export default Subcategories;
