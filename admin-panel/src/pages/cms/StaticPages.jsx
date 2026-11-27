import React, { useState } from 'react';
import {
  MdArticle,
  MdEdit,
  MdCheckCircle,
  MdVisibility,
  MdSave,
} from 'react-icons/md';

export const StaticPages = () => {
  const [pages, setPages] = useState([
    {
      id: 'PAGE-01',
      title: 'About ShopKart Marketplace',
      slug: '/about-us',
      lastUpdated: '15 Nov 2026',
      status: 'Published',
      content: 'ShopKart is India leading multi-vendor commerce ecosystem bridging thousands of trusted sellers with millions of happy consumers nationwide.',
    },
    {
      id: 'PAGE-02',
      title: 'Privacy Policy & Data Security',
      slug: '/privacy-policy',
      lastUpdated: '01 Nov 2026',
      status: 'Published',
      content: 'Your privacy is paramount. ShopKart complies with India Digital Personal Data Protection Act (DPDP) 2023 and 256-bit SSL encryption.',
    },
    {
      id: 'PAGE-03',
      title: 'Terms of Service & User Agreement',
      slug: '/terms-and-conditions',
      lastUpdated: '01 Nov 2026',
      status: 'Published',
      content: 'These terms govern user access, account safety, order dispute arbitration and seller fulfillment guidelines on ShopKart platform.',
    },
    {
      id: 'PAGE-04',
      title: 'Return, Refund & Cancellation Policy',
      slug: '/return-policy',
      lastUpdated: '10 Nov 2026',
      status: 'Published',
      content: 'Customers can initiate easy 7-day hassle-free doorstep returns and instant wallet refunds on eligible categories.',
    },
  ]);

  const [editingPage, setEditingPage] = useState(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSavePage = (e) => {
    e.preventDefault();
    setPages(
      pages.map((p) => (p.id === editingPage.id ? { ...editingPage, lastUpdated: 'Just now' } : p))
    );
    setEditingPage(null);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Static Legal & Policy Pages</h2>
          <p className="text-muted mb-0">Edit Terms of Service, Privacy Policy, Return Guidelines and About Us content.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Page contents updated and rendered live on legal links!</span>
        </div>
      )}

      {/* Pages Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Page Title</th>
                <th>URL Slug</th>
                <th>Last Modified</th>
                <th>Status</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="fw-bold text-dark">{p.title}</div>
                    <span className="text-muted small">ID: {p.id}</span>
                  </td>
                  <td className="text-primary font-monospace small">{p.slug}</td>
                  <td className="text-muted small">{p.lastUpdated}</td>
                  <td>
                    <span className="badge-pill-soft badge-success-soft">{p.status}</span>
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-primary rounded-2 px-3 py-1 fw-semibold"
                      style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
                      onClick={() => setEditingPage({ ...p })}
                    >
                      <MdEdit size={14} className="me-1" /> Edit Content
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editingPage && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(3px)' }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
              <div className="modal-header text-white p-3" style={{ background: 'linear-gradient(135deg, #1E40AF, #3B82F6)' }}>
                <h5 className="modal-title fw-bold">Edit Page: {editingPage.title}</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setEditingPage(null)} />
              </div>
              <form onSubmit={handleSavePage}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Page Title *</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={editingPage.title}
                      onChange={(e) => setEditingPage({ ...editingPage, title: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">HTML / Markdown Content Body *</label>
                    <textarea
                      rows="8"
                      required
                      className="form-control font-monospace small"
                      value={editingPage.content}
                      onChange={(e) => setEditingPage({ ...editingPage, content: e.target.value })}
                    />
                  </div>
                </div>
                <div className="modal-footer bg-light p-3">
                  <button type="button" className="btn btn-outline-secondary rounded-3" onClick={() => setEditingPage(null)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary rounded-3 fw-bold" style={{ backgroundColor: '#1E40AF' }}>
                    Save & Publish Page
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

export default StaticPages;
