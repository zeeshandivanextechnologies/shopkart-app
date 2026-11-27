import React, { useState } from 'react';
import {
  MdMenu,
  MdSearch,
  MdNotificationsNone,
  MdShield,
  MdLogout,
  MdKeyboardArrowDown,
  MdEmail,
  MdPerson,
} from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

export const Header = ({ onToggleSidebar }) => {
  const navigate = useNavigate();
  const [showProfileModal, setShowProfileModal] = useState(false);

  const adminUser = {
    name: 'Boss (Super Administrator)',
    email: 'admin.shopkart@gmail.com',
    role: 'SUPER_ADMIN',
    badge: 'Master Control Access',
  };

  const handleLogout = () => {
    localStorage.removeItem('shopkart_admin_token');
    navigate('/login');
  };

  return (
    <>
      <header className="admin-header shadow-xs">
        {/* Left: Toggle & Global Search */}
        <div className="d-flex align-items-center gap-3">
          <button
            className="btn btn-light border rounded-3 p-2 d-flex align-items-center justify-content-center"
            onClick={onToggleSidebar}
            title="Toggle Menu"
          >
            <MdMenu size={22} color="#1E293B" />
          </button>

          <div className="d-none d-md-flex align-items-center bg-light rounded-pill px-3 py-1 border" style={{ width: '320px' }}>
            <MdSearch size={18} color="#64748B" className="me-2" />
            <input
              type="text"
              placeholder="Search analytics, sellers, orders..."
              className="form-control form-control-sm bg-transparent border-0 shadow-none p-0"
              style={{ fontSize: '13px' }}
            />
          </div>
        </div>

        {/* Right: Quick Stats, Notifications & Admin Profile */}
        <div className="d-flex align-items-center gap-3">
          <div className="d-none d-sm-flex align-items-center gap-2 px-3 py-1 bg-light rounded-pill border">
            <span className="badge bg-success rounded-pill" style={{ fontSize: '9px' }}>LIVE</span>
            <span style={{ fontSize: '12px', fontWeight: 600, color: '#334155' }}>
              Multi-Vendor Core 2.0
            </span>
          </div>

          <button className="btn btn-light rounded-circle p-2 position-relative border">
            <MdNotificationsNone size={20} color="#1E293B" />
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '9px' }}>
              4
            </span>
          </button>

          {/* Admin Profile Pill */}
          <div
            className="d-flex align-items-center gap-2 p-1 pe-2 rounded-pill border bg-white cursor-pointer shadow-xs"
            style={{ cursor: 'pointer' }}
            onClick={() => setShowProfileModal(true)}
          >
            <div
              className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
              style={{ width: '34px', height: '34px', backgroundColor: '#1E40AF', fontSize: '14px' }}
            >
              SA
            </div>
            <div className="d-none d-lg-block text-start">
              <div className="fw-bold text-truncate" style={{ fontSize: '12.5px', maxWidth: '140px', color: '#0F172A' }}>
                Super Admin
              </div>
              <div className="text-muted text-truncate" style={{ fontSize: '11px', color: '#64748B' }}>
                Full Authority
              </div>
            </div>
            <MdKeyboardArrowDown size={18} color="#64748B" />
          </div>
        </div>
      </header>

      {/* Admin Profile Details Modal */}
      {showProfileModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(3px)' }}
        >
          <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: '420px' }}>
            <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="modal-header border-0 text-white p-4" style={{ background: 'linear-gradient(135deg, #1E40AF, #3B82F6)' }}>
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="rounded-circle bg-white text-primary d-flex align-items-center justify-content-center fw-bold shadow"
                    style={{ width: '56px', height: '56px', fontSize: '20px' }}
                  >
                    SA
                  </div>
                  <div>
                    <h5 className="modal-title fw-bold text-white mb-0">{adminUser.name}</h5>
                    <span className="badge bg-warning text-dark mt-1" style={{ fontSize: '11px', fontWeight: 600 }}>
                      <MdShield className="me-1" /> {adminUser.badge}
                    </span>
                  </div>
                </div>
              </div>

              <div className="modal-body p-4">
                <div className="d-flex flex-column gap-3">
                  <div className="d-flex align-items-center gap-2 p-3 bg-light rounded-3 border">
                    <MdEmail size={20} color="#1E40AF" />
                    <div>
                      <div className="text-muted" style={{ fontSize: '11px' }}>Root Email</div>
                      <div className="fw-semibold text-dark" style={{ fontSize: '13px' }}>{adminUser.email}</div>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-2 p-3 bg-light rounded-3 border">
                    <MdPerson size={20} color="#1E40AF" />
                    <div>
                      <div className="text-muted" style={{ fontSize: '11px' }}>Privilege Level</div>
                      <div className="fw-semibold text-dark" style={{ fontSize: '13px' }}>
                        PostgreSQL Cluster Admin • Full Read/Write
                      </div>
                    </div>
                  </div>
                </div>

                <div className="d-flex gap-2 mt-4">
                  <button
                    className="btn btn-outline-secondary w-50 rounded-3 py-2"
                    onClick={() => setShowProfileModal(false)}
                  >
                    Close
                  </button>
                  <button
                    className="btn btn-danger w-50 rounded-3 py-2 d-flex align-items-center justify-content-center gap-1"
                    onClick={handleLogout}
                  >
                    <MdLogout size={16} /> Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
