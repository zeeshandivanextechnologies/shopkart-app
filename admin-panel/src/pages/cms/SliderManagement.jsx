import React, { useState } from 'react';
import {
  MdViewCarousel,
  MdAdd,
  MdSearch,
  MdDeleteOutline,
  MdCheckCircle,
  MdSave,
  MdVisibility,
} from 'react-icons/md';

export const SliderManagement = () => {
  const [slides, setSlides] = useState([
    {
      id: 1,
      title: 'Mega Electronics Carnival - Flat 40% Off',
      target: '/category/electronics',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80',
      displayOrder: 1,
      status: 'Active',
    },
    {
      id: 2,
      title: 'Winter Wardrobe Launch - Jackets & Sweaters',
      target: '/category/fashion',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
      displayOrder: 2,
      status: 'Active',
    },
    {
      id: 3,
      title: 'Organic Food & Health Essentials Direct to Doorstep',
      target: '/category/grocery',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80',
      displayOrder: 3,
      status: 'Active',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTarget, setNewTarget] = useState('/products/all');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddSlide = (e) => {
    e.preventDefault();
    const newSld = {
      id: slides.length + 1,
      title: newTitle,
      target: newTarget,
      image: 'https://images.unsplash.com/photo-1526178613552-2b45c6c302f0?w=600&q=80',
      displayOrder: slides.length + 1,
      status: 'Active',
    };
    setSlides([...slides, newSld]);
    setShowAddModal(false);
    setNewTitle('');
    setSuccessMsg('Slider banner updated and deployed to mobile app and web frontend!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDelete = (id) => {
    setSlides(slides.filter((s) => s.id !== id));
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Mobile & Web Carousel Slider</h2>
          <p className="text-muted mb-0">Control hero carousel slides, deep linking paths and order sequences.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdAdd size={20} /> Add New Slide
        </button>
      </div>

      {successMsg && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Slides Grid */}
      <div className="row g-4">
        {slides.map((s) => (
          <div key={s.id} className="col-12 col-md-4">
            <div className="admin-card overflow-hidden h-100 d-flex flex-column justify-content-between">
              <div className="position-relative" style={{ height: '170px' }}>
                <img src={s.image} alt={s.title} className="w-100 h-100" style={{ objectFit: 'cover' }} />
                <span className="position-absolute top-0 start-0 m-2 badge bg-primary">
                  Slide #{s.displayOrder}
                </span>
                <span className="position-absolute top-0 end-0 m-2 badge-pill-soft badge-success-soft">
                  {s.status}
                </span>
              </div>

              <div className="p-3 d-flex flex-column justify-content-between flex-grow-1">
                <div>
                  <h6 className="fw-bold text-dark mb-1">{s.title}</h6>
                  <div className="text-muted small mb-2">Deep Link: <strong>{s.target}</strong></div>
                </div>

                <div className="d-flex justify-content-end pt-2 border-top">
                  <button
                    className="btn btn-sm btn-outline-danger p-1 rounded-2"
                    onClick={() => handleDelete(s.id)}
                    title="Delete Slide"
                  >
                    <MdDeleteOutline size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(3px)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
              <div className="modal-header text-white p-3" style={{ background: 'linear-gradient(135deg, #1E40AF, #3B82F6)' }}>
                <h5 className="modal-title fw-bold">Add Carousel Slide</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowAddModal(false)} />
              </div>
              <form onSubmit={handleAddSlide}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Slide Headline *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Festival Season Mega Deals"
                      className="form-control"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Target Redirection Path *</label>
                    <input
                      type="text"
                      required
                      placeholder="/category/electronics"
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
                  <button type="submit" className="btn btn-primary rounded-3 fw-bold" style={{ backgroundColor: '#1E40AF' }}>
                    Save Slide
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

export default SliderManagement;
