import React, { useState } from 'react';
import {
  MdViewCarousel,
  MdAdd,
  MdSearch,
  MdDeleteOutline,
  MdEdit,
  MdVisibility,
  MdCheckCircle,
  MdCloudUpload,
  MdLink,
  MdSchedule,
} from 'react-icons/md';

export const BannerManagement = () => {
  const [banners, setBanners] = useState([
    {
      id: 'BNR-01',
      title: 'Grand Festive Mega Electronics Sale',
      placement: 'Home Page Hero Slider',
      targetUrl: '/category/electronics',
      startDate: '15 Nov 2026',
      endDate: '30 Nov 2026',
      clicks: 14820,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80',
    },
    {
      id: 'BNR-02',
      title: 'Winter Wardrobe - Flat 50% Off Jackets & Boots',
      placement: 'Fashion Section Top',
      targetUrl: '/category/fashion',
      startDate: '01 Nov 2026',
      endDate: '15 Dec 2026',
      clicks: 9450,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
    },
    {
      id: 'BNR-03',
      title: 'Fresh Organic Grocery Daily Savings',
      placement: 'Grocery Vertical Banner',
      targetUrl: '/category/grocery',
      startDate: '10 Nov 2026',
      endDate: '25 Nov 2026',
      clicks: 6120,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80',
    },
    {
      id: 'BNR-04',
      title: 'Midnight Flash Steals 80% Off Gadgets',
      placement: 'Checkout Drawer Promo',
      targetUrl: '/flash-sale',
      startDate: '20 Nov 2026',
      endDate: '22 Nov 2026',
      clicks: 4200,
      status: 'Expired',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPlacement, setNewPlacement] = useState('Home Page Hero Slider');
  const [newTarget, setNewTarget] = useState('/products/all');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddBanner = (e) => {
    e.preventDefault();
    const newBnr = {
      id: 'BNR-0' + (banners.length + 1),
      title: newTitle,
      placement: newPlacement,
      targetUrl: newTarget,
      startDate: 'Today',
      endDate: '31 Dec 2026',
      clicks: 0,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1526178613552-2b45c6c302f0?w=600&q=80',
    };
    setBanners([newBnr, ...banners]);
    setShowAddModal(false);
    setNewTitle('');
    setSuccessMsg('New promotional banner published to mobile app and web frontend!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDelete = (id) => {
    setBanners(banners.filter((b) => b.id !== id));
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Promotional Banner Management</h2>
          <p className="text-muted mb-0">Control hero sliders, category promo banners and mobile in-app carousel placements.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdAdd size={20} /> Create New Banner
        </button>
      </div>

      {successMsg && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Banner Cards Grid */}
      <div className="row g-4 mb-4">
        {banners.map((bnr) => (
          <div key={bnr.id} className="col-12 col-md-6 col-xl-6">
            <div className="admin-card overflow-hidden h-100 d-flex flex-column">
              <div className="position-relative" style={{ height: '180px', overflow: 'hidden' }}>
                <img
                  src={bnr.image}
                  alt={bnr.title}
                  className="w-100 h-100"
                  style={{ objectFit: 'cover' }}
                />
                <span
                  className={`position-absolute top-0 end-0 m-3 badge rounded-pill ${
                    bnr.status === 'Active' ? 'bg-success' : 'bg-secondary'
                  }`}
                >
                  {bnr.status}
                </span>
                <span className="position-absolute bottom-0 start-0 m-3 badge bg-dark bg-opacity-75 rounded-pill">
                  {bnr.placement}
                </span>
              </div>

              <div className="p-3 d-flex flex-column flex-grow-1 justify-content-between">
                <div>
                  <h6 className="fw-bold text-dark mb-1">{bnr.title}</h6>
                  <div className="text-muted small d-flex align-items-center gap-1 mb-2">
                    <MdLink size={14} color="#64748B" /> Target: <strong>{bnr.targetUrl}</strong>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center pt-2 border-top text-muted small">
                  <div>
                    <span>Validity: <strong>{bnr.startDate} - {bnr.endDate}</strong></span>
                    <div className="text-primary fw-bold mt-1">⚡ {bnr.clicks.toLocaleString()} User Clicks</div>
                  </div>
                  <div className="d-flex gap-1">
                    <button
                      className="btn btn-sm btn-outline-danger p-1 rounded-2"
                      onClick={() => handleDelete(bnr.id)}
                      title="Remove Banner"
                    >
                      <MdDeleteOutline size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Banner Modal */}
      {showAddModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(3px)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
              <div className="modal-header text-white p-3" style={{ background: 'linear-gradient(135deg, #1E40AF, #3B82F6)' }}>
                <h5 className="modal-title fw-bold">Upload Promotional Banner</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowAddModal(false)} />
              </div>
              <form onSubmit={handleAddBanner}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Banner Campaign Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. End of Season Fashion Carnival"
                      className="form-control"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Display Placement *</label>
                    <select
                      className="form-select"
                      value={newPlacement}
                      onChange={(e) => setNewPlacement(e.target.value)}
                    >
                      <option value="Home Page Hero Slider">Home Page Hero Slider (1200x450)</option>
                      <option value="Fashion Section Top">Fashion Section Top (800x300)</option>
                      <option value="Grocery Vertical Banner">Grocery Vertical Banner (800x300)</option>
                      <option value="Checkout Drawer Promo">Checkout Drawer Promo (400x150)</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Target Redirection Deep Link *</label>
                    <input
                      type="text"
                      required
                      placeholder="/category/fashion or /sale/festive"
                      className="form-control"
                      value={newTarget}
                      onChange={(e) => setNewTarget(e.target.value)}
                    />
                  </div>
                </div>
                <div className="modal-footer bg-light p-3">
                  <button type="button" className="btn btn-outline-secondary rounded-3" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary rounded-3 fw-bold" style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}>
                    Publish Banner Now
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

export default BannerManagement;
