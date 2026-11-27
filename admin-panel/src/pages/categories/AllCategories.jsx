import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MdAdd,
  MdSearch,
  MdEdit,
  MdDeleteOutline,
  MdCategory,
  MdCheckCircle,
  MdFolderOpen,
} from 'react-icons/md';

export const AllCategories = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const [categories, setCategories] = useState([
    {
      id: 'CAT-1',
      name: 'Electronics & Gadgets',
      slug: 'electronics',
      subcategoriesCount: 6,
      productsCount: 420,
      icon: '⚡',
      status: 'Active',
      featured: true,
    },
    {
      id: 'CAT-2',
      name: 'Fashion & Apparel',
      slug: 'fashion',
      subcategoriesCount: 8,
      productsCount: 512,
      icon: '👕',
      status: 'Active',
      featured: true,
    },
    {
      id: 'CAT-3',
      name: 'Footwear & Sneakers',
      slug: 'footwear',
      subcategoriesCount: 4,
      productsCount: 185,
      icon: '👟',
      status: 'Active',
      featured: true,
    },
    {
      id: 'CAT-4',
      name: 'Daily Groceries & Essentials',
      slug: 'groceries',
      subcategoriesCount: 10,
      productsCount: 640,
      icon: '🥦',
      status: 'Active',
      featured: false,
    },
    {
      id: 'CAT-5',
      name: 'Home & Kitchen Appliances',
      slug: 'home-kitchen',
      subcategoriesCount: 5,
      productsCount: 210,
      icon: '🍳',
      status: 'Active',
      featured: false,
    },
    {
      id: 'CAT-6',
      name: 'Beauty & Personal Care',
      slug: 'beauty',
      subcategoriesCount: 4,
      productsCount: 140,
      icon: '💄',
      status: 'Active',
      featured: false,
    },
  ]);

  const handleDelete = (id) => {
    if (window.confirm('Delete this category? Associated products will be uncategorized.')) {
      setCategories(categories.filter((c) => c.id !== id));
    }
  };

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Category Management</h2>
          <p className="text-muted mb-0">Organize app navigation taxonomy, top-level departments and subcategory trees.</p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/categories/subcategories" className="btn btn-outline-primary rounded-3 px-3 fw-semibold">
            <MdFolderOpen className="me-1" /> View Subcategories
          </Link>
          <Link
            to="/categories/add"
            className="btn btn-primary rounded-3 px-3 fw-semibold d-flex align-items-center gap-1 shadow-sm"
            style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
          >
            <MdAdd size={20} /> Add Category
          </Link>
        </div>
      </div>

      {/* Search Bar */}
      <div className="admin-card p-3 mb-4">
        <div className="d-flex align-items-center bg-light rounded-3 px-3 py-2 border" style={{ maxWidth: '420px' }}>
          <MdSearch size={18} color="#64748B" className="me-2" />
          <input
            type="text"
            className="form-control form-control-sm bg-transparent border-0 p-0 shadow-none"
            placeholder="Search category name or slug..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Categories Table */}
      <div className="admin-card p-4">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Category Name</th>
                <th>URL Slug</th>
                <th>Subcategories</th>
                <th>Catalog Products</th>
                <th>Featured on App</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((cat) => (
                <tr key={cat.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <span className="fs-4">{cat.icon}</span>
                      <div>
                        <div className="fw-bold text-dark">{cat.name}</div>
                        <span className="text-muted small" style={{ fontSize: '11px' }}>ID: {cat.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="text-muted font-monospace small">/{cat.slug}</td>
                  <td>
                    <Link
                      to={`/categories/subcategories?cat=${cat.slug}`}
                      className="badge bg-primary-soft text-primary text-decoration-none px-2 py-1"
                    >
                      {cat.subcategoriesCount} Subcategories ➔
                    </Link>
                  </td>
                  <td className="fw-bold text-dark">{cat.productsCount} items</td>
                  <td>
                    {cat.featured ? (
                      <span className="badge bg-warning-soft text-warning fw-bold">★ Home Showcase</span>
                    ) : (
                      <span className="text-muted small">Standard</span>
                    )}
                  </td>
                  <td>
                    <span className="badge-pill-soft badge-success-soft">{cat.status}</span>
                  </td>
                  <td className="text-end">
                    <div className="d-flex justify-content-end gap-1">
                      <button
                        className="btn btn-sm btn-light border p-1 rounded-2"
                        title="Edit Category"
                        onClick={() => navigate(`/categories/edit/${cat.id}`)}
                      >
                        <MdEdit size={16} color="#1E40AF" />
                      </button>
                      <button
                        className="btn btn-sm btn-light border p-1 rounded-2 text-danger"
                        title="Delete Category"
                        onClick={() => handleDelete(cat.id)}
                      >
                        <MdDeleteOutline size={16} />
                      </button>
                    </div>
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

export default AllCategories;
