import React, { useState } from 'react';
import {
  MdEdit,
  MdCheckCircle,
  MdCancel,
  MdSearch,
  MdSave,
  MdStorefront,
} from 'react-icons/md';

export const ManageBrands = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const [brands, setBrands] = useState([
    { id: 'BRD-1', name: 'Sony', category: 'Electronics & Audio', commissionTier: 'Standard (8%)', verified: true, active: true },
    { id: 'BRD-2', name: 'Nike', category: 'Footwear & Sportswear', commissionTier: 'Premium (10%)', verified: true, active: true },
    { id: 'BRD-3', name: 'Apple', category: 'Smartphones & MacBooks', commissionTier: 'Special Low (4%)', verified: true, active: true },
    { id: 'BRD-4', name: 'Boat', category: 'Audio & Wearables', commissionTier: 'Standard (8%)', verified: true, active: true },
    { id: 'BRD-5', name: 'Zara', category: 'Apparel & High Fashion', commissionTier: 'Premium (10%)', verified: true, active: false },
  ]);

  const toggleStatus = (id) => {
    setBrands(
      brands.map((b) => (b.id === id ? { ...b, active: !b.active } : b))
    );
  };

  const toggleVerification = (id) => {
    setBrands(
      brands.map((b) => (b.id === id ? { ...b, verified: !b.verified } : b))
    );
  };

  const filtered = brands.filter((b) =>
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Manage Brands & Commission Rates</h2>
          <p className="text-muted mb-0">Control brand authorization status, official blue badge and specific category commission tier.</p>
        </div>
      </div>

      <div className="admin-card p-3 mb-4">
        <div className="d-flex align-items-center bg-light rounded-3 px-3 py-2 border" style={{ maxWidth: '420px' }}>
          <MdSearch size={18} color="#64748B" className="me-2" />
          <input
            type="text"
            className="form-control form-control-sm bg-transparent border-0 p-0 shadow-none"
            placeholder="Search brand name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="admin-card p-4">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Brand Name</th>
                <th>Category</th>
                <th>Commission Tier</th>
                <th>Official Verification</th>
                <th>Platform Status</th>
                <th className="text-end">Toggle Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id}>
                  <td className="fw-bold text-dark">{b.name}</td>
                  <td className="text-muted small">{b.category}</td>
                  <td>
                    <span className="badge bg-light text-dark border">{b.commissionTier}</span>
                  </td>
                  <td>
                    <button
                      className={`btn btn-sm rounded-pill px-2 py-0 fw-semibold ${
                        b.verified ? 'btn-success' : 'btn-outline-secondary'
                      }`}
                      onClick={() => toggleVerification(b.id)}
                    >
                      {b.verified ? 'Verified ★' : 'Standard'}
                    </button>
                  </td>
                  <td>
                    <span className={`badge-pill-soft ${b.active ? 'badge-success-soft' : 'badge-danger-soft'}`}>
                      {b.active ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td className="text-end">
                    <button
                      className={`btn btn-sm rounded-2 px-3 fw-semibold ${
                        b.active ? 'btn-outline-danger' : 'btn-outline-success'
                      }`}
                      onClick={() => toggleStatus(b.id)}
                    >
                      {b.active ? 'Deactivate' : 'Activate'}
                    </button>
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

export default ManageBrands;
