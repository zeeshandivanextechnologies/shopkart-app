import React, { useState } from 'react';
import {
  MdLocalOffer,
  MdAdd,
  MdSearch,
  MdCheckCircle,
  MdDeleteOutline,
  MdTrendingUp,
} from 'react-icons/md';

export const OffersManagement = () => {
  const [offers, setOffers] = useState([
    {
      id: 'OFR-101',
      title: 'Buy 2 Get 1 Free on Raymond Shirts',
      type: 'BUNDLE_OFFER',
      category: 'Fashion & Apparel',
      discountScheme: 'B2G1 Free Auto-Cart',
      activeOrders: 420,
      status: 'Active',
    },
    {
      id: 'OFR-102',
      title: 'Bank Offer: 10% Instant Off on HDFC Credit Cards',
      type: 'BANK_DISCOUNT',
      category: 'Storewide Electronic Gadgets',
      discountScheme: 'Max ₹1,500 off on min ₹7,500 swipe',
      activeOrders: 1840,
      status: 'Active',
    },
    {
      id: 'OFR-103',
      title: 'Buy Smartphone & Get Boat Earbuds at Flat ₹499',
      type: 'CROSS_SELL_COMBO',
      category: 'Mobiles & Accessories',
      discountScheme: 'Combo Addon Bundle',
      activeOrders: 310,
      status: 'Active',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newScheme, setNewScheme] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleCreateOffer = (e) => {
    e.preventDefault();
    const newOfr = {
      id: 'OFR-10' + (offers.length + 1),
      title: newTitle,
      type: 'BUNDLE_OFFER',
      category: 'Marketplace Deals',
      discountScheme: newScheme || 'Special Combo Bundle',
      activeOrders: 0,
      status: 'Active',
    };
    setOffers([newOfr, ...offers]);
    setShowAddModal(false);
    setNewTitle('');
    setSuccessMsg('Offer rule activated across customer catalog!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Bundles & Bank Offers Engine</h2>
          <p className="text-muted mb-0">Manage Buy-X-Get-Y combos, partner bank card rebates and checkout cross-sells.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdAdd size={20} /> Create New Offer
        </button>
      </div>

      {successMsg && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Offers Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Offer Title</th>
                <th>Offer Type</th>
                <th>Target Vertical</th>
                <th>Discount & Scheme Policy</th>
                <th>Redemptions</th>
                <th>Status</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {offers.map((o) => (
                <tr key={o.id}>
                  <td>
                    <div className="fw-bold text-dark">{o.title}</div>
                    <span className="text-muted small">ID: {o.id}</span>
                  </td>
                  <td>
                    <span className="badge bg-light text-dark border">{o.type}</span>
                  </td>
                  <td className="fw-semibold text-secondary">{o.category}</td>
                  <td className="fw-bold text-primary">{o.discountScheme}</td>
                  <td>
                    <span className="fw-bold text-success">{o.activeOrders}</span>
                    <span className="text-muted small"> orders</span>
                  </td>
                  <td>
                    <span className="badge-pill-soft badge-success-soft">{o.status}</span>
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-danger p-1 rounded-2"
                      onClick={() => setOffers(offers.filter((item) => item.id !== o.id))}
                    >
                      <MdDeleteOutline size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
                <h5 className="modal-title fw-bold">Configure Combo / Bank Deal</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowAddModal(false)} />
              </div>
              <form onSubmit={handleCreateOffer}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Offer Campaign Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. ICICI Bank 10% Weekend Cashback"
                      className="form-control"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Discount Formula / Rule *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 10% instant discount up to ₹1,000 on min ₹5,000"
                      className="form-control"
                      value={newScheme}
                      onChange={(e) => setNewScheme(e.target.value)}
                    />
                  </div>
                </div>
                <div className="modal-footer bg-light p-3">
                  <button type="button" className="btn btn-outline-secondary rounded-3" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary rounded-3 fw-bold" style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}>
                    Publish Offer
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

export default OffersManagement;
