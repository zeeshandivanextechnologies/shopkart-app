import React, { useState } from 'react';
import {
  MdLanguage,
  MdCheckCircle,
  MdSave,
  MdToggleOn,
  MdToggleOff,
  MdTranslate,
} from 'react-icons/md';

export const LanguageSettings = () => {
  const [languages, setLanguages] = useState([
    { code: 'en', name: 'English (Indian)', native: 'English', isDefault: true, enabled: true },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी', isDefault: false, enabled: true },
    { code: 'bn', name: 'Bengali', native: 'বাংলা', isDefault: false, enabled: true },
    { code: 'mr', name: 'Marathi', native: 'मराठी', isDefault: false, enabled: true },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்', isDefault: false, enabled: true },
    { code: 'te', name: 'Telugu', native: 'తెలుగు', isDefault: false, enabled: true },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', isDefault: false, enabled: true },
  ]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const toggleLang = (code) => {
    setLanguages(
      languages.map((l) => (l.code === code ? { ...l, enabled: !l.enabled } : l))
    );
  };

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Multi-Language & Vernacular Support</h2>
          <p className="text-muted mb-0">Configure regional Indian languages supported inside the ShopKart Mobile App and Web Storefront.</p>
        </div>
        <button
          onClick={handleSave}
          className="btn btn-primary rounded-3 fw-semibold px-4 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdSave size={18} /> Save Language Matrix
        </button>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Vernacular language translations synchronized with mobile app i18n bundle!</span>
        </div>
      )}

      {/* Languages Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Language Code</th>
                <th>Language Name</th>
                <th>Native Script</th>
                <th>Default Status</th>
                <th>Status</th>
                <th className="text-end">Enable / Disable</th>
              </tr>
            </thead>
            <tbody>
              {languages.map((l) => (
                <tr key={l.code}>
                  <td className="fw-bold text-primary font-monospace">{l.code.toUpperCase()}</td>
                  <td className="fw-bold text-dark">{l.name}</td>
                  <td className="fs-6 fw-semibold text-secondary">{l.native}</td>
                  <td>
                    {l.isDefault ? (
                      <span className="badge bg-primary text-white rounded-pill px-2">Primary Default</span>
                    ) : (
                      <span className="text-muted small">Secondary Vernacular</span>
                    )}
                  </td>
                  <td>
                    <span className={`badge-pill-soft ${l.enabled ? 'badge-success-soft' : 'badge-danger-soft'}`}>
                      {l.enabled ? 'Active on App' : 'Disabled'}
                    </span>
                  </td>
                  <td className="text-end">
                    {!l.isDefault && (
                      <button
                        onClick={() => toggleLang(l.code)}
                        className="btn btn-link p-0 text-decoration-none"
                      >
                        {l.enabled ? <MdToggleOn size={34} color="#10B981" /> : <MdToggleOff size={34} color="#94A3B8" />}
                      </button>
                    )}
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

export default LanguageSettings;
