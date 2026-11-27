import React, { useState } from 'react';
import {
  MdPhoneIphone,
  MdAndroid,
  MdCheckCircle,
  MdSave,
  MdSystemUpdate,
} from 'react-icons/md';

export const AppVersionManagement = () => {
  const [androidConfig, setAndroidConfig] = useState({
    latestVersion: '2.4.0',
    minSupportedVersion: '2.1.0',
    forceUpdate: false,
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.shopkart.app',
    updateNotes: 'Faster checkout experience, live courier GPS telemetry tracking, and bug fixes.',
  });

  const [iosConfig, setIosConfig] = useState({
    latestVersion: '2.4.0',
    minSupportedVersion: '2.0.0',
    forceUpdate: false,
    appStoreUrl: 'https://apps.apple.com/app/shopkart-shopping/id123456789',
    updateNotes: 'Enhanced Apple Pay support, performance enhancements, and smoother animations.',
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Mobile App Version Control & OTA Updates</h2>
          <p className="text-muted mb-0">Control minimum supported versions, force update triggers and Play Store / App Store release flags.</p>
        </div>
        <button
          onClick={handleSave}
          className="btn btn-primary rounded-3 fw-semibold px-4 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdSave size={18} /> Deploy Version Policy
        </button>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>App version configuration deployed to remote config API endpoint!</span>
        </div>
      )}

      <div className="row g-4">
        {/* Android Configuration */}
        <div className="col-12 col-lg-6">
          <div className="admin-card p-4 h-100">
            <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
              <MdAndroid size={24} color="#10B981" /> Android (Google Play Store)
            </h5>
            <p className="text-muted small mb-4">React Native Android APK / AAB remote configuration.</p>

            <div className="row g-3">
              <div className="col-6">
                <label className="form-label small fw-semibold text-secondary">Latest Released Version *</label>
                <input
                  type="text"
                  className="form-control fw-bold"
                  value={androidConfig.latestVersion}
                  onChange={(e) => setAndroidConfig({ ...androidConfig, latestVersion: e.target.value })}
                />
              </div>
              <div className="col-6">
                <label className="form-label small fw-semibold text-secondary">Minimum Required Version *</label>
                <input
                  type="text"
                  className="form-control fw-bold text-danger"
                  value={androidConfig.minSupportedVersion}
                  onChange={(e) => setAndroidConfig({ ...androidConfig, minSupportedVersion: e.target.value })}
                />
              </div>

              <div className="col-12">
                <div className="form-check form-switch pt-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="androidForce"
                    checked={androidConfig.forceUpdate}
                    onChange={(e) => setAndroidConfig({ ...androidConfig, forceUpdate: e.target.checked })}
                  />
                  <label className="form-check-label fw-bold small text-dark" htmlFor="androidForce">
                    Enforce Mandatory Hard Update (Blocks older app versions)
                  </label>
                </div>
              </div>

              <div className="col-12">
                <label className="form-label small fw-semibold text-secondary">Google Play Store URL</label>
                <input
                  type="url"
                  className="form-control small"
                  value={androidConfig.playStoreUrl}
                  onChange={(e) => setAndroidConfig({ ...androidConfig, playStoreUrl: e.target.value })}
                />
              </div>

              <div className="col-12">
                <label className="form-label small fw-semibold text-secondary">What's New Release Notes</label>
                <textarea
                  rows="3"
                  className="form-control small"
                  value={androidConfig.updateNotes}
                  onChange={(e) => setAndroidConfig({ ...androidConfig, updateNotes: e.target.value })}
                />
              </div>
            </div>
          </div>
        </div>

        {/* iOS Configuration */}
        <div className="col-12 col-lg-6">
          <div className="admin-card p-4 h-100">
            <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
              <MdPhoneIphone size={24} color="#0F172A" /> iOS (Apple App Store)
            </h5>
            <p className="text-muted small mb-4">React Native iOS IPA bundle remote configuration.</p>

            <div className="row g-3">
              <div className="col-6">
                <label className="form-label small fw-semibold text-secondary">Latest Released Version *</label>
                <input
                  type="text"
                  className="form-control fw-bold"
                  value={iosConfig.latestVersion}
                  onChange={(e) => setIosConfig({ ...iosConfig, latestVersion: e.target.value })}
                />
              </div>
              <div className="col-6">
                <label className="form-label small fw-semibold text-secondary">Minimum Required Version *</label>
                <input
                  type="text"
                  className="form-control fw-bold text-danger"
                  value={iosConfig.minSupportedVersion}
                  onChange={(e) => setIosConfig({ ...iosConfig, minSupportedVersion: e.target.value })}
                />
              </div>

              <div className="col-12">
                <div className="form-check form-switch pt-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="iosForce"
                    checked={iosConfig.forceUpdate}
                    onChange={(e) => setIosConfig({ ...iosConfig, forceUpdate: e.target.checked })}
                  />
                  <label className="form-check-label fw-bold small text-dark" htmlFor="iosForce">
                    Enforce Mandatory Hard Update (Blocks older iOS versions)
                  </label>
                </div>
              </div>

              <div className="col-12">
                <label className="form-label small fw-semibold text-secondary">Apple App Store URL</label>
                <input
                  type="url"
                  className="form-control small"
                  value={iosConfig.appStoreUrl}
                  onChange={(e) => setIosConfig({ ...iosConfig, appStoreUrl: e.target.value })}
                />
              </div>

              <div className="col-12">
                <label className="form-label small fw-semibold text-secondary">What's New Release Notes</label>
                <textarea
                  rows="3"
                  className="form-control small"
                  value={iosConfig.updateNotes}
                  onChange={(e) => setIosConfig({ ...iosConfig, updateNotes: e.target.value })}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppVersionManagement;
