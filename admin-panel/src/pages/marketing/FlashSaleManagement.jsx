import React, { useState } from 'react';
import {
  MdFlashOn,
  MdAdd,
  MdTimer,
  MdCheckCircle,
  MdDeleteOutline,
  MdHourglassTop,
  MdLocalFireDepartment,
  MdTrendingUp,
} from 'react-icons/md';

export const FlashSaleManagement = () => {
  const [sales, setSales] = useState([
    {
      id: 'FLS-01',
      title: 'Midnight Lightning Deals - Tech & Audio',
      banner: '⚡ Up to 70% Off Premium Headphones & Smartwatches',
      startTime: 'Today, 08:00 PM',
      endTime: 'Today, 11:59 PM',
      totalProducts: 48,
      itemsSold: 1240,
      revenueGenerated: '₹8,45,000',
      status: 'Live Now',
    },
    {
      id: 'FLS-02',
      title: 'Weekend Sneakers Rush - 2 Hour Flash Drop',
      banner: '🔥 Flat 60% Off Nike, Puma & Adidas Stock',
      startTime: 'Tomorrow, 02:00 PM',
      endTime: 'Tomorrow, 04:00 PM',
      totalProducts: 25,
      itemsSold: 0,
      revenueGenerated: '₹0',
      status: 'Scheduled',
    },
    {
      id: 'FLS-03',
      title: 'Organic Food & Groceries Happy Hours',
      banner: '🍃 Buy 1 Get 1 Free on all Dry Fruits & Spices',
      startTime: 'Yesterday, 04:00 PM',
      endTime: 'Yesterday, 08:00 PM',
      totalProducts: 32,
      itemsSold: 890,
      revenueGenerated: '₹3,20,000',
      status: 'Completed',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState('');
  const [banner, setBanner] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleCreateSale = (e) => {
    e.preventDefault();
    const newSale = {
      id: 'FLS-0' + (sales.length + 1),
      title: title,
      banner: banner || '⚡ Exclusive Limited Flash Steal',
      startTime: 'Today, 10:00 PM',
      endTime: 'Tonight, 11:59 PM',
      totalProducts: 20,
      itemsSold: 0,
      revenueGenerated: '₹0',
      status: 'Scheduled',
    };
    setSales([newSale, ...sales]);
    setShowAddModal(false);
    setTitle('');
    setSuccessMsg('Flash sale event scheduled with countdown timers activated!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Flash Sale & Lightning Drops</h2>
          <p className="text-muted mb-0">Set countdown timers, limited stock reserve quotas and flash discount pricing.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn btn-danger rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-2 shadow-sm"
        >
          <MdFlashOn size={20} /> Schedule Flash Sale
        </button>
      </div>

      {successMsg && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Live Sales Grid */}
      <div className="row g-4 mb-4">
        {sales.map((sale) => (
          <div key={sale.id} className="col-12 col-lg-4">
            <div className="admin-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <span
                    className={`badge px-3 py-1 rounded-pill fw-bold ${
                      sale.status === 'Live Now'
                        ? 'bg-danger text-white'
                        : sale.status === 'Scheduled'
                        ? 'bg-warning text-dark'
                        : 'bg-secondary text-white'
                    }`}
                  >
                    {sale.status === 'Live Now' && '● '} {sale.status}
                  </span>
                  <span className="text-muted small">{sale.id}</span>
                </div>

                <h5 className="fw-bold text-dark mb-1">{sale.title}</h5>
                <p className="text-primary small fw-semibold mb-3">{sale.banner}</p>

                <div className="p-3 bg-light rounded-3 mb-3 border">
                  <div className="d-flex justify-content-between small mb-1">
                    <span className="text-muted">Start Window:</span>
                    <span className="fw-bold text-dark">{sale.startTime}</span>
                  </div>
                  <div className="d-flex justify-content-between small">
                    <span className="text-muted">End Window:</span>
                    <span className="fw-bold text-danger">{sale.endTime}</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="d-flex justify-content-between align-items-center pt-2 border-top text-muted small">
                  <span>Catalog: <strong>{sale.totalProducts} Items</strong></span>
                  <span className="fw-bold text-success">{sale.itemsSold} Sold</span>
                </div>
                <div className="mt-2 text-end">
                  <span className="fw-bold text-dark" style={{ fontSize: '13px' }}>
                    Revenue: {sale.revenueGenerated}
                  </span>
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
              <div className="modal-header bg-danger text-white p-3">
                <h5 className="modal-title fw-bold">⚡ Create Flash Sale Window</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowAddModal(false)} />
              </div>
              <form onSubmit={handleCreateSale}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Flash Sale Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Midnight Audio Blowout"
                      className="form-control"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Catchy Promo Headline *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. ⚡ Flat 70% Off on Sony & Boat"
                      className="form-control"
                      value={banner}
                      onChange={(e) => setBanner(e.target.value)}
                    />
                  </div>
                </div>
                <div className="modal-footer bg-light p-3">
                  <button type="button" className="btn btn-outline-secondary rounded-3" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-danger rounded-3 fw-bold">
                    Schedule Drop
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

export default FlashSaleManagement;
