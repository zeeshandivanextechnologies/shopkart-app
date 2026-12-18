import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdShield, MdEmail, MdLock, MdVisibility, MdVisibilityOff, MdCheckCircle } from 'react-icons/md';
import { adminAuthService } from '../../services/adminApi';

export const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Please fill in both Email and Password');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Connect to Live Backend Authentication
      const response = await adminAuthService.login(email.trim(), password);

      if (response && response.success && response.data && response.data.token) {
        // Successful verification from Database
        localStorage.setItem('shopkart_admin_token', response.data.token);
        localStorage.setItem('shopkart_admin_user', JSON.stringify(response.data.user));
        navigate('/dashboard');
      } else {
        setError(response.message || 'Invalid email or password. Access denied.');
      }
    } catch (err) {
      console.error('Login error:', err);
      // Strictly show backend failure error message - No bypass
      const errMsg =
        err?.response?.data?.message ||
        err?.message ||
        'Authentication failed. Please check your credentials or ensure backend is running.';
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center p-3"
      style={{
        background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #1E40AF 100%)',
      }}
    >
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden" style={{ maxWidth: '440px', width: '100%' }}>
        {/* Top Header Banner */}
        <div className="p-4 text-center text-white" style={{ background: 'linear-gradient(135deg, #1E40AF, #3B82F6)' }}>
          <div
            className="rounded-circle bg-white text-primary d-inline-flex align-items-center justify-content-center mb-3 shadow"
            style={{ width: '64px', height: '64px' }}
          >
            <MdShield size={36} color="#1E40AF" />
          </div>
          <h3 className="fw-bold text-white mb-1">ShopKart Admin</h3>
          <p className="text-white-50 mb-0 small">Super Administrator Control Portal</p>
        </div>

        {/* Login Form Body */}
        <div className="p-4 p-sm-5 bg-white">
          <div className="mb-4 text-center">
            <h5 className="fw-bold text-dark mb-1">Welcome Back, Boss</h5>
            <p className="text-muted small">Enter your master credentials to access the analytics</p>
          </div>

          {error && (
            <div className="alert alert-danger py-2 px-3 small rounded-3 mb-3" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label small fw-semibold text-secondary">Admin Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <MdEmail size={18} color="#64748B" />
                </span>
                <input
                  type="email"
                  className="form-control border-start-0 ps-1 shadow-none"
                  placeholder="admin@shopkart.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label small fw-semibold text-secondary">Master Password</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <MdLock size={18} color="#64748B" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control border-start-0 border-end-0 ps-1 shadow-none"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="input-group-text bg-light border-start-0"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <MdVisibilityOff size={18} /> : <MdVisibility size={18} />}
                </button>
              </div>
            </div>

            <div className="d-flex align-items-center justify-content-between mb-4">
              <div className="form-check">
                <input className="form-check-input" type="checkbox" id="rememberMe" defaultChecked />
                <label className="form-check-label small text-muted" htmlFor="rememberMe">
                  Stay signed in
                </label>
              </div>
              <span className="small text-primary fw-semibold cursor-pointer">Security Key</span>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 rounded-3 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2"
              disabled={loading}
              style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  Verifying Master Access...
                </>
              ) : (
                <>
                  Sign In to Dashboard ➔
                </>
              )}
            </button>
          </form>

          <div className="mt-4 pt-3 border-top text-center text-muted small">
            <div className="d-flex align-items-center justify-content-center gap-1 text-success fw-semibold">
              <MdCheckCircle size={15} /> 256-bit SSL Encrypted PostgreSQL Session
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
