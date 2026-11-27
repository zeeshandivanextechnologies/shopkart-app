import React, { useState } from 'react';
import {
  MdPerson,
  MdEmail,
  MdLock,
  MdSave,
  MdCheckCircle,
  MdShield,
  MdPhone,
} from 'react-icons/md';

export const ProfileSettings = () => {
  const [profile, setProfile] = useState({
    name: 'Boss (Super Administrator)',
    email: 'admin.shopkart@gmail.com',
    phone: '+91 99887 76655',
    role: 'SUPER_ADMIN',
    avatar: 'SA',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [savedSuccess, setSavedSuccess] = useState('');

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setSavedSuccess('Admin credentials and security profile updated successfully!');
    setTimeout(() => setSavedSuccess(''), 3000);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Super Administrator Account Profile</h2>
          <p className="text-muted mb-0">Update root login credentials, admin email, master password and multi-factor safety.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{savedSuccess}</span>
        </div>
      )}

      <form onSubmit={handleUpdateProfile}>
        <div className="row g-4">
          {/* Left Column: Admin Profile */}
          <div className="col-12 col-lg-6">
            <div className="admin-card p-4 h-100">
              <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                <MdPerson size={22} color="#1E40AF" /> Personal Credentials
              </h5>
              <p className="text-muted small mb-4">Root administrator personal contact and identity information.</p>

              <div className="d-flex align-items-center gap-3 mb-4 p-3 bg-light rounded-3 border">
                <div
                  className="rounded-circle text-white fw-bold d-flex align-items-center justify-content-center shadow-sm"
                  style={{ width: '56px', height: '56px', backgroundColor: '#1E40AF', fontSize: '20px' }}
                >
                  {profile.avatar}
                </div>
                <div>
                  <h6 className="fw-bold text-dark mb-0">{profile.name}</h6>
                  <span className="badge bg-primary text-white rounded-pill px-2 py-1 mt-1">
                    Master Super Authority
                  </span>
                </div>
              </div>

              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">Administrator Display Name *</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">Primary Root Email Address *</label>
                  <input
                    type="email"
                    required
                    className="form-control"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <label className="form-label small fw-semibold text-secondary">Mobile Helpline for OTP Alerts *</label>
                  <input
                    type="tel"
                    required
                    className="form-control"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Password & MFA Security */}
          <div className="col-12 col-lg-6">
            <div className="admin-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
                  <MdLock size={22} color="#1E40AF" /> Change Master Password
                </h5>
                <p className="text-muted small mb-4">Ensure password has at least 8 characters with numbers and symbols.</p>

                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label small fw-semibold text-secondary">Current Master Password</label>
                    <input
                      type="password"
                      placeholder="••••••••••••"
                      className="form-control"
                      value={profile.currentPassword}
                      onChange={(e) => setProfile({ ...profile, currentPassword: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold text-secondary">New Secure Password</label>
                    <input
                      type="password"
                      placeholder="••••••••••••"
                      className="form-control"
                      value={profile.newPassword}
                      onChange={(e) => setProfile({ ...profile, newPassword: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold text-secondary">Confirm New Password</label>
                    <input
                      type="password"
                      placeholder="••••••••••••"
                      className="form-control"
                      value={profile.confirmPassword}
                      onChange={(e) => setProfile({ ...profile, confirmPassword: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-top mt-4 text-end">
                <button
                  type="submit"
                  className="btn btn-primary rounded-3 fw-bold px-4 py-2"
                  style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
                >
                  <MdSave size={18} className="me-1" /> Update Security Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ProfileSettings;
