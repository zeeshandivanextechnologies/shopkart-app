import React, { useState } from 'react';
import {
  MdSecurity,
  MdAdd,
  MdCheckCircle,
  MdDeleteOutline,
  MdEdit,
} from 'react-icons/md';

export const RolePermissionManagement = () => {
  const [roles, setRoles] = useState([
    {
      id: 'ROLE-01',
      name: 'Super Admin (Master)',
      description: 'Unrestricted full control across orders, sellers, finances, settings, and database.',
      staffCount: 1,
      permissions: ['All Permissions Granted (Full Root Access)'],
    },
    {
      id: 'ROLE-02',
      name: 'Catalog & Product Manager',
      description: 'Can manage catalog items, review seller approval queues and edit product categories.',
      staffCount: 3,
      permissions: ['Products (Read/Write)', 'Categories (Read/Write)', 'Brands (Read/Write)'],
    },
    {
      id: 'ROLE-03',
      name: 'Order & Logistics Manager',
      description: 'Can manage dispatch assignments, track live courier GPS runs and process deliveries.',
      staffCount: 4,
      permissions: ['Orders (Read/Write)', 'Couriers (Read/Write)', 'Tracking (Read/Write)'],
    },
    {
      id: 'ROLE-04',
      name: 'Customer Support Executive',
      description: 'Access to customer orders, return tickets, customer inquiries and help center tickets.',
      staffCount: 6,
      permissions: ['Customer Inquiries (Read/Write)', 'Orders (Read Only)', 'Refund Tickets (Read Only)'],
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [roleName, setRoleName] = useState('');
  const [roleDesc, setRoleDesc] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddRole = (e) => {
    e.preventDefault();
    const newR = {
      id: 'ROLE-0' + (roles.length + 1),
      name: roleName,
      description: roleDesc || 'Custom staff permission role',
      staffCount: 0,
      permissions: ['Orders (Read Only)', 'Products (Read Only)'],
    };
    setRoles([...roles, newR]);
    setShowAddModal(false);
    setRoleName('');
    setRoleDesc('');
    setSuccessMsg('New security role created with custom permission scopes!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Roles & Access Control (RBAC)</h2>
          <p className="text-muted mb-0">Define staff authority tiers, module-level granular read/write permissions.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdAdd size={20} /> Create New Role
        </button>
      </div>

      {successMsg && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Roles Grid */}
      <div className="row g-4">
        {roles.map((r) => (
          <div key={r.id} className="col-12 col-lg-6">
            <div className="admin-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h5 className="fw-bold text-dark mb-0">{r.name}</h5>
                  <span className="badge bg-primary-soft text-primary rounded-pill px-2 py-1">
                    {r.staffCount} Staff Assigned
                  </span>
                </div>
                <p className="text-muted small mb-3">{r.description}</p>

                <div className="p-3 bg-light rounded-3 mb-3 border">
                  <div className="small fw-semibold text-dark mb-2">Authorized Modules:</div>
                  <div className="d-flex flex-wrap gap-1">
                    {r.permissions.map((p, idx) => (
                      <span key={idx} className="badge bg-white text-secondary border small">
                        ✓ {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center pt-2 border-top text-muted small">
                <span>Role ID: <strong>{r.id}</strong></span>
                <span className="text-success fw-semibold">Active Role</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(3px)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
              <div className="modal-header text-white p-3" style={{ background: 'linear-gradient(135deg, #1E40AF, #3B82F6)' }}>
                <h5 className="modal-title fw-bold">Create Security Role</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowAddModal(false)} />
              </div>
              <form onSubmit={handleAddRole}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Role Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Accounts & GST Auditor"
                      className="form-control"
                      value={roleName}
                      onChange={(e) => setRoleName(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Description *</label>
                    <textarea
                      rows="3"
                      required
                      placeholder="Describe what tasks this role performs..."
                      className="form-control"
                      value={roleDesc}
                      onChange={(e) => setRoleDesc(e.target.value)}
                    />
                  </div>
                </div>
                <div className="modal-footer bg-light p-3">
                  <button type="button" className="btn btn-outline-secondary rounded-3" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary rounded-3 fw-bold" style={{ backgroundColor: '#1E40AF' }}>
                    Save Role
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

export default RolePermissionManagement;
