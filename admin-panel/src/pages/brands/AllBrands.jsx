import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MdAdd,
  MdSearch,
  MdEdit,
  MdDeleteOutline,
  MdCheckCircle,
  MdStorefront,
} from 'react-icons/md';

export const AllBrands = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const [brands, setBrands] = useState([
    {
      id: 'BRD-1',
      name: 'Sony',
      logo: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&q=80',
      category: 'Electronics & Audio',
      productsCount: 48,
      verified: true,
      status: 'Active',
    },
    {
      id: 'BRD-2',
      name: 'Nike',
      logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&q=80',
      category: 'Footwear & Sportswear',
      productsCount: 120,
      verified: true,
      status: 'Active',
    },
    {
      id: 'BRD-3',
      name: 'Apple',
      logo: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=120&q=80',
      category: 'Smartphones & MacBooks',
      productsCount: 32,
      verified: true,
      status: 'Active',
    },
    {
      id: 'BRD-4',
      name: 'Boat',
      logo: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=120&q=80',
      category: 'Audio & Wearables',
      productsCount: 65,
      verified: true,
      status: 'Active',
    },
    {
      id: 'BRD-5',
      name: 'Zara',
      logo: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=120&q=80',
      category: 'Apparel & High Fashion',
      productsCount: 140,
      verified: true,
      status: 'Active',
    },
  ]);

  const handleDelete = (id) => {
    if (window.confirm('Delete this brand listing from ShopKart?')) {
      setBrands(brands.filter((b) => b.id !== id));
    }
  };

  const filtered = brands.filter((b) =>
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Brand Directory</h2>
          <p className="text-muted mb-0">Authorized domestic & international brands powering multi-vendor listings.</p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/brands/manage" className="btn btn-outline-primary rounded-3 px-3 fw-semibold">
            Manage Brands
          </Link>
          <Link
            to="/brands/add"
            className="btn btn-primary rounded-3 px-3 fw-semibold d-flex align-items-center gap-1 shadow-sm"
            style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
          >
            <MdAdd size={20} /> Add New Brand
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
            placeholder="Search brands or categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Brands Table */}
      <div className="admin-card p-4">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Brand</th>
                <th>Core Category</th>
                <th>Live Catalog SKUs</th>
                <th>Auth Verification</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={b.logo}
                        alt={b.name}
                        className="rounded-3 border object-fit-cover shadow-xs"
                        style={{ width: '42px', height: '42px' }}
                      />
                      <div>
                        <div className="fw-bold text-dark">{b.name}</div>
                        <span className="text-muted small" style={{ fontSize: '11px' }}>ID: {b.id}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge bg-light text-secondary border">{b.category}</span>
                  </td>
                  <td className="fw-bold text-dark">{b.productsCount} items</td>
                  <td>
                    {b.verified ? (
                      <span className="badge bg-success-soft text-success">
                        <MdCheckCircle className="me-1" /> Official Brand
                      </span>
                    ) : (
                      <span className="text-muted small">Standard</span>
                    )}
                  </td>
                  <td>
                    <span className="badge-pill-soft badge-success-soft">{b.status}</span>
                  </td>
                  <td className="text-end">
                    <div className="d-flex justify-content-end gap-1">
                      <button
                        className="btn btn-sm btn-light border p-1 rounded-2 text-danger"
                        title="Delete Brand"
                        onClick={() => handleDelete(b.id)}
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

export default AllBrands;
