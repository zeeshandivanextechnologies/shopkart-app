import React, { useState } from 'react';
import {
  MdRssFeed,
  MdAdd,
  MdDeleteOutline,
  MdCheckCircle,
  MdCalendarToday,
  MdPerson,
} from 'react-icons/md';

export const BlogManagement = () => {
  const [blogs, setBlogs] = useState([
    {
      id: 'BLG-01',
      title: 'Top 10 Flagship Noise-Cancelling Headphones of 2026',
      author: 'Tech Editorial Team',
      category: 'Electronics Guide',
      date: '18 Nov 2026',
      views: 12450,
      status: 'Published',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    },
    {
      id: 'BLG-02',
      title: 'Winter Streetwear Trends: How to Style Jackets & Sneakers',
      author: 'Sneha Roy (Fashion Stylist)',
      category: 'Fashion & Lifestyle',
      date: '14 Nov 2026',
      views: 8920,
      status: 'Published',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&q=80',
    },
    {
      id: 'BLG-03',
      title: 'The Health Secrets of Authentic Kashmiri Saffron & Organic Spices',
      author: 'Ayurveda Expert Desk',
      category: 'Health & Grocery',
      date: '08 Nov 2026',
      views: 5410,
      status: 'Published',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddBlog = (e) => {
    e.preventDefault();
    const newB = {
      id: 'BLG-0' + (blogs.length + 1),
      title: title,
      author: 'ShopKart Staff Writer',
      category: category,
      date: 'Today',
      views: 0,
      status: 'Published',
      image: 'https://images.unsplash.com/photo-1526178613552-2b45c6c302f0?w=500&q=80',
    };
    setBlogs([newB, ...blogs]);
    setShowAddModal(false);
    setTitle('');
    setSuccessMsg('Blog article published to mobile app stories and web portal!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDelete = (id) => {
    setBlogs(blogs.filter((b) => b.id !== id));
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">E-Commerce Stories & Blog CMS</h2>
          <p className="text-muted mb-0">Publish buying guides, seasonal style trend reports and product spotlights for SEO growth.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdAdd size={20} /> Publish New Article
        </button>
      </div>

      {successMsg && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Blogs Grid */}
      <div className="row g-4">
        {blogs.map((b) => (
          <div key={b.id} className="col-12 col-md-4">
            <div className="admin-card overflow-hidden h-100 d-flex flex-column justify-content-between">
              <div className="position-relative" style={{ height: '180px' }}>
                <img src={b.image} alt={b.title} className="w-100 h-100" style={{ objectFit: 'cover' }} />
                <span className="position-absolute top-0 start-0 m-2 badge bg-primary">
                  {b.category}
                </span>
              </div>

              <div className="p-3 d-flex flex-column justify-content-between flex-grow-1">
                <div>
                  <h6 className="fw-bold text-dark mb-2">{b.title}</h6>
                  <div className="text-muted small mb-2">By: {b.author}</div>
                </div>

                <div className="d-flex justify-content-between align-items-center pt-2 border-top text-muted small">
                  <span>{b.date} • <strong>{b.views.toLocaleString()} reads</strong></span>
                  <button
                    className="btn btn-sm btn-outline-danger p-1 rounded-2"
                    onClick={() => handleDelete(b.id)}
                    title="Delete Article"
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
                <h5 className="modal-title fw-bold">Publish Blog Article</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowAddModal(false)} />
              </div>
              <form onSubmit={handleAddBlog}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Article Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Best Smart TVs to Buy in 2026"
                      className="form-control"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Vertical Category *</label>
                    <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                      <option value="Electronics Guide">Electronics & Audio Guide</option>
                      <option value="Fashion & Lifestyle">Fashion & Lifestyle Trends</option>
                      <option value="Health & Grocery">Health & Organic Living</option>
                    </select>
                  </div>
                </div>
                <div className="modal-footer bg-light p-3">
                  <button type="button" className="btn btn-outline-secondary rounded-3" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary rounded-3 fw-bold" style={{ backgroundColor: '#1E40AF' }}>
                    Publish Article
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

export default BlogManagement;
