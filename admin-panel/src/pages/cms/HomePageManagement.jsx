import React, { useState } from 'react';
import {
  MdWeb,
  MdSave,
  MdCheckCircle,
  MdVisibility,
  MdViewStream,
  MdCategory,
  MdTrendingUp,
  MdFlashOn,
  MdToggleOn,
  MdToggleOff,
} from 'react-icons/md';

export const HomePageManagement = () => {
  const [sections, setSections] = useState([
    { id: 1, title: 'Hero Banner Carousel Slider', type: 'HERO_SLIDER', count: '4 Active Slides', enabled: true },
    { id: 2, title: 'Top Category Quick Circles', type: 'CATEGORY_STRIP', count: '8 Categories', enabled: true },
    { id: 3, title: 'Midnight Flash Steals Grid', type: 'FLASH_DEALS', count: '6 Products', enabled: true },
    { id: 4, title: 'Featured Sponsored Brands', type: 'BRAND_LOGO_GRID', count: '10 Brands', enabled: true },
    { id: 5, title: 'Trending Best-Sellers (Auto-Algorithm)', type: 'PRODUCT_CAROUSEL', count: '12 Items', enabled: true },
    { id: 6, title: 'Curated Deals Under ₹499 Budget Corner', type: 'BUDGET_GRID', count: '8 Items', enabled: true },
    { id: 7, title: 'Customer Video Reviews / Shorts Feed', type: 'VIDEO_REVIEWS', count: '5 Videos', enabled: false },
  ]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const toggleSection = (id) => {
    setSections(
      sections.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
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
          <h2 className="fw-bold mb-1 text-dark">Home Page Layout & Widget Customizer</h2>
          <p className="text-muted mb-0">Reorder visual sections, toggle promo blocks and customize mobile app / web homepage appearance.</p>
        </div>
        <button
          onClick={handleSave}
          className="btn btn-primary rounded-3 fw-semibold px-4 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdSave size={18} /> Publish Homepage Changes
        </button>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Home page section configuration synchronized live across React Native App and Web Storefront!</span>
        </div>
      )}

      {/* Sections Table / Reorder List */}
      <div className="admin-card">
        <div className="p-3 border-bottom bg-light d-flex justify-content-between align-items-center">
          <span className="fw-bold text-dark">Active Homepage Widget Hierarchy</span>
          <span className="text-muted small">Toggle to hide / display sections dynamically</span>
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Section Title</th>
                <th>Widget Blueprint</th>
                <th>Configured Content</th>
                <th>Live Status</th>
                <th className="text-end">Visibility Toggle</th>
              </tr>
            </thead>
            <tbody>
              {sections.map((sec, idx) => (
                <tr key={sec.id}>
                  <td className="fw-bold text-primary">#{idx + 1}</td>
                  <td>
                    <div className="fw-bold text-dark">{sec.title}</div>
                  </td>
                  <td>
                    <span className="badge bg-light text-dark border">{sec.type}</span>
                  </td>
                  <td className="text-muted small">{sec.count}</td>
                  <td>
                    <span className={`badge-pill-soft ${sec.enabled ? 'badge-success-soft' : 'badge-danger-soft'}`}>
                      {sec.enabled ? 'Live on Store' : 'Hidden'}
                    </span>
                  </td>
                  <td className="text-end">
                    <button
                      onClick={() => toggleSection(sec.id)}
                      className="btn btn-link p-0 text-decoration-none"
                    >
                      {sec.enabled ? (
                        <MdToggleOn size={34} color="#10B981" />
                      ) : (
                        <MdToggleOff size={34} color="#94A3B8" />
                      )}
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

export default HomePageManagement;
