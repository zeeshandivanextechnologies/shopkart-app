import React, { useState } from 'react';
import {
  MdTranslate,
  MdCheckCircle,
  MdSave,
  MdLanguage,
} from 'react-icons/md';

export const MultiLanguageSelection = () => {
  const [languages] = useState([
    { code: 'en', name: 'English (Indian Standard)', native: 'English', activeUsersShare: '54.2%', default: true },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी', activeUsersShare: '26.8%', default: false },
    { code: 'bn', name: 'Bengali', native: 'বাংলা', activeUsersShare: '6.4%', default: false },
    { code: 'mr', name: 'Marathi', native: 'मराठी', activeUsersShare: '4.8%', default: false },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்', activeUsersShare: '3.9%', default: false },
    { code: 'te', name: 'Telugu', native: 'తెలుగు', activeUsersShare: '2.5%', default: false },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', activeUsersShare: '1.4%', default: false },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Multi-Language & Vernacular App Preferences</h2>
          <p className="text-muted mb-0">Monitor customer language distribution, localization coverage and regional script translations.</p>
        </div>
      </div>

      {/* Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Language Code</th>
                <th>Language</th>
                <th>Native Script</th>
                <th>Customer App Usage Share</th>
                <th className="text-end">Status</th>
              </tr>
            </thead>
            <tbody>
              {languages.map((l) => (
                <tr key={l.code}>
                  <td className="fw-bold text-primary font-monospace">{l.code.toUpperCase()}</td>
                  <td className="fw-bold text-dark">{l.name}</td>
                  <td className="fw-semibold text-secondary">{l.native}</td>
                  <td className="fw-bold text-dark">{l.activeUsersShare}</td>
                  <td className="text-end">
                    <span className="badge-pill-soft badge-success-soft">
                      {l.default ? 'Primary Default' : 'Active Vernacular'}
                    </span>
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

export default MultiLanguageSelection;
