import React, { useState } from 'react';
import {
  MdPeople,
  MdAdd,
  MdSearch,
  MdDeleteOutline,
  MdCheckCircle,
  MdPhone,
  MdEmail,
  MdLock,
} from 'react-icons/md';

export const StaffManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const [staffList, setStaffList] = useState([
    {
      id: 'STF-101',
      name: 'Vikas Sharma',
      email: 'vikas.sharma@shopkart.in',
      phone: '+91 98110 44556',
      role: 'Catalog & Product Manager',
      status: 'Active',
      joinedDate: '10 Jan 2026',
    },
    {
      id: 'STF-102',
      name: 'Pooja Verma',
      email: 'pooja.verma@shopkart.in',
      phone: '+91 98450 11223',
      role: 'Order & Logistics Manager',
      status: 'Active',
      joinedDate: '01 Feb 2026',
    },
    {
      id: 'STF-103',
      name: 'Amitabh Sen',
      email: 'amitabh@shopkart.in',
      phone: '+91 99001 88776',
      role: 'Customer Support Executive',
      status: 'Active',
      joinedDate: '15 Mar 2026',
    },
    {
      id: 'STF-104',
      name: 'Sneha Roy',
      email: 'sneha.roy@shopkart.in',
      phone: '+91 97112 33445',
      role: 'Customer Support Executive',
      status: 'Active',
      joinedDate: '10 Apr 2026',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('Catalog & Product Manager');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddStaff = (e) => {
    e.preventDefault();
    const newStaff = {
      id: 'STF-10' + (staffList.length + 1),
      name,
      email,
      phone,
      role,
      status: 'Active',
      joinedDate: 'Today',
    };
    setStaffList([...staffList, newStaff]);
    setShowAddModal(false);
    setName('');
    setEmail('');
    setPhone('');
    setSuccessMsg(`Staff member ${name} invited with role "${role}"!`);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDelete = (id) => {
    setStaffList(staffList.filter((s) => s.id !== id));
  };

  const filtered = staffList.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Staff & Sub-Admin Accounts</h2>
          <p className="text-muted mb-0">Invite back-office staff, assign permission roles and monitor activity logs.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdAdd size={20} /> Invite New Staff Member
        </button>
      </div>

      {successMsg && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Search Bar */}
      <div className="admin-card p-3 mb-4">
        <div className="input-group">
          <span className="input-group-text bg-light border-end-0">
            <MdSearch size={19} color="#64748B" />
          </span>
          <input
            type="text"
            className="form-control border-start-0 shadow-none ps-0"
            placeholder="Search staff members by name, email or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Staff Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Staff Member</th>
                <th>Email Address</th>
                <th>Phone Number</th>
                <th>Assigned Role</th>
                <th>Joined Date</th>
                <th>Status</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td>
                    <div className="fw-bold text-dark">{s.name}</div>
                    <span className="text-muted small">ID: {s.id}</span>
                  </td>
                  <td className="text-muted small">{s.email}</td>
                  <td className="text-muted small">{s.phone}</td>
                  <td>
                    <span className="badge bg-primary-soft text-primary fw-semibold">{s.role}</span>
                  </td>
                  <td className="text-muted small">{s.joinedDate}</td>
                  <td>
                    <span className="badge-pill-soft badge-success-soft">{s.status}</span>
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-danger p-1 rounded-2"
                      onClick={() => handleDelete(s.id)}
                      title="Revoke Staff Access"
                    >
                      <MdDeleteOutline size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Staff Modal */}
      {showAddModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(3px)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
              <div className="modal-header text-white p-3" style={{ background: 'linear-gradient(135deg, #1E40AF, #3B82F6)' }}>
                <h5 className="modal-title fw-bold">Invite Staff Member</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowAddModal(false)} />
              </div>
              <form onSubmit={handleAddStaff}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kulkarni"
                      className="form-control"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Work Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="ramesh@shopkart.in"
                      className="form-control"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98123 45678"
                      className="form-control"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Security Access Role *</label>
                    <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
                      <option value="Catalog & Product Manager">Catalog & Product Manager</option>
                      <option value="Order & Logistics Manager">Order & Logistics Manager</option>
                      <option value="Customer Support Executive">Customer Support Executive</option>
                    </select>
                  </div>
                </div>
                <div className="modal-footer bg-light p-3">
                  <button type="button" className="btn btn-outline-secondary rounded-3" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary rounded-3 fw-bold" style={{ backgroundColor: '#1E40AF' }}>
                    Send Access Invite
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

export default StaffManagement;
