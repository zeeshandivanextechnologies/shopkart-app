import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MdAdd,
  MdSearch,
  MdFilterList,
  MdCheckCircle,
  MdHourglassTop,
  MdCancel,
  MdEdit,
  MdVisibility,
  MdDeleteOutline,
  MdLayers,
} from 'react-icons/md';

export const AllProducts = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const [products, setProducts] = useState([
    {
      id: 'PRD-101',
      title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
      sku: 'SNY-WH-1000XM5',
      category: 'Electronics',
      seller: 'Apex Tech Hub',
      price: 29990,
      mrp: 34990,
      stock: 42,
      status: 'Approved',
      variantsCount: 3,
      date: '21 Nov 2026',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80',
    },
    {
      id: 'PRD-102',
      title: 'Nike Air Max 270 React Running Shoes',
      sku: 'NKE-AM270-BLU',
      category: 'Footwear',
      seller: 'Nike Official Store',
      price: 9499,
      mrp: 12999,
      stock: 18,
      status: 'Approved',
      variantsCount: 5,
      date: '20 Nov 2026',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80',
    },
    {
      id: 'PRD-103',
      title: 'Men Slim Fit Checked Formal Shirt',
      sku: 'RYM-SLM-CHK',
      category: 'Fashion',
      seller: 'Zara Elite Fashion',
      price: 1899,
      mrp: 2999,
      stock: 85,
      status: 'Pending',
      variantsCount: 4,
      date: '21 Nov 2026',
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=200&q=80',
    },
    {
      id: 'PRD-104',
      title: 'Boat Airdopes 141 True Wireless Earbuds',
      sku: 'BOT-AD141-BLK',
      category: 'Electronics',
      seller: 'Boat Lifestyle',
      price: 1299,
      mrp: 4490,
      stock: 4,
      status: 'Approved',
      variantsCount: 2,
      date: '19 Nov 2026',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200&q=80',
    },
    {
      id: 'PRD-105',
      title: 'Organic Kashmiri Saffron 5g Luxury Box',
      sku: 'HIM-SAF-5G',
      category: 'Grocery',
      seller: 'Himalayan Organics',
      price: 1450,
      mrp: 1800,
      stock: 26,
      status: 'Pending',
      variantsCount: 1,
      date: '21 Nov 2026',
      image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=200&q=80',
    },
    {
      id: 'PRD-106',
      title: 'Apple iPhone 16 Pro Max 256GB Desert Titanium',
      sku: 'APL-IP16P-256',
      category: 'Electronics',
      seller: 'Imagine Apple Premium Reseller',
      price: 139900,
      mrp: 144900,
      stock: 0,
      status: 'Rejected',
      variantsCount: 3,
      date: '18 Nov 2026',
      image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=200&q=80',
    },
  ]);

  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to delete product ${id} from marketplace catalog?`)) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  const filtered = products.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.seller.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = categoryFilter === 'ALL' || p.category === categoryFilter;
    const matchesStatus = statusFilter === 'ALL' || p.status === statusFilter;
    return matchesSearch && matchesCat && matchesStatus;
  });

  return (
    <div>
      {/* Page Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">All Marketplace Products</h2>
          <p className="text-muted mb-0">Browse, filter, edit, view variants and manage all products submitted by sellers.</p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/products/approval" className="btn btn-outline-warning text-dark fw-semibold rounded-3 px-3">
            <MdHourglassTop className="me-1" /> Pending Approvals (2)
          </Link>
          <Link
            to="/products/add"
            className="btn btn-primary fw-semibold rounded-3 px-3 d-flex align-items-center gap-1 shadow-sm"
            style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
          >
            <MdAdd size={20} /> Add New Product
          </Link>
        </div>
      </div>

      {/* Filter Strip */}
      <div className="admin-card p-3 mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-5">
            <div className="d-flex align-items-center bg-light rounded-3 px-3 py-2 border">
              <MdSearch size={18} color="#64748B" className="me-2" />
              <input
                type="text"
                className="form-control form-control-sm bg-transparent border-0 p-0 shadow-none"
                placeholder="Search by product name, SKU, or merchant..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-6 col-md-3">
            <select
              className="form-select form-select-sm border rounded-3 py-2"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="ALL">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Footwear">Footwear</option>
              <option value="Fashion">Fashion</option>
              <option value="Grocery">Grocery</option>
            </select>
          </div>
          <div className="col-6 col-md-3">
            <select
              className="form-select form-select-sm border rounded-3 py-2"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Status</option>
              <option value="Approved">Approved (Live)</option>
              <option value="Pending">Pending Review</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          <div className="col-12 col-md-1 text-md-end text-muted small">
            {filtered.length} items
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="admin-card p-4">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Seller Store</th>
                <th>Price & MRP</th>
                <th>Stock</th>
                <th>Variants</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="rounded-3 border object-fit-cover flex-shrink-0"
                        style={{ width: '48px', height: '48px' }}
                      />
                      <div style={{ maxWidth: '250px' }}>
                        <Link
                          to={`/products/details/${p.id}`}
                          className="fw-bold text-dark text-decoration-none text-truncate d-block"
                        >
                          {p.title}
                        </Link>
                        <span className="text-muted small" style={{ fontSize: '11px' }}>
                          SKU: {p.sku} • {p.date}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge bg-light text-secondary border">{p.category}</span>
                  </td>
                  <td className="text-secondary fw-semibold small">{p.seller}</td>
                  <td>
                    <div className="fw-bold text-dark">₹{p.price.toLocaleString()}</div>
                    <div className="text-muted text-decoration-line-through small" style={{ fontSize: '11px' }}>
                      ₹{p.mrp.toLocaleString()}
                    </div>
                  </td>
                  <td>
                    <span className={`fw-bold small ${p.stock <= 5 ? 'text-danger' : 'text-dark'}`}>
                      {p.stock} units {p.stock <= 5 && p.stock > 0 && '⚠️'} {p.stock === 0 && '(Out)'}
                    </span>
                  </td>
                  <td>
                    <Link
                      to={`/products/variants/${p.id}`}
                      className="badge bg-primary-soft text-primary text-decoration-none px-2 py-1"
                    >
                      <MdLayers className="me-1" /> {p.variantsCount} Variants
                    </Link>
                  </td>
                  <td>
                    <span
                      className={`badge-pill-soft ${
                        p.status === 'Approved'
                          ? 'badge-success-soft'
                          : p.status === 'Pending'
                          ? 'badge-warning-soft'
                          : 'badge-danger-soft'
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="text-end">
                    <div className="d-flex justify-content-end gap-1">
                      <button
                        className="btn btn-sm btn-light border p-1 rounded-2"
                        title="View Details"
                        onClick={() => navigate(`/products/details/${p.id}`)}
                      >
                        <MdVisibility size={16} color="#1E40AF" />
                      </button>
                      <button
                        className="btn btn-sm btn-light border p-1 rounded-2"
                        title="Edit Product"
                        onClick={() => navigate(`/products/edit/${p.id}`)}
                      >
                        <MdEdit size={16} color="#475569" />
                      </button>
                      <button
                        className="btn btn-sm btn-light border p-1 rounded-2"
                        title="Delete Product"
                        onClick={() => handleDelete(p.id)}
                      >
                        <MdDeleteOutline size={16} color="#EF4444" />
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

export default AllProducts;
