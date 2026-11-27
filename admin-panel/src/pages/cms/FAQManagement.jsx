import React, { useState } from 'react';
import {
  MdQuestionAnswer,
  MdAdd,
  MdDeleteOutline,
  MdCheckCircle,
  MdEdit,
} from 'react-icons/md';

export const FAQManagement = () => {
  const [faqs, setFaqs] = useState([
    {
      id: 1,
      category: 'Orders & Tracking',
      question: 'How do I track my delivery status in real-time?',
      answer: 'Navigate to "My Orders" in the mobile app and tap "Track Parcel" to view live courier GPS telemetry.',
    },
    {
      id: 2,
      category: 'Returns & Refunds',
      question: 'What is the refund turnaround time after return pickup?',
      answer: 'Wallet credits are processed instantly upon pickup verification. Direct bank transfers take 2-4 business days.',
    },
    {
      id: 3,
      category: 'Seller Onboarding',
      question: 'What documents are required to register as a seller on ShopKart?',
      answer: 'You need an active GSTIN, business PAN card, cancelled bank cheque, and warehouse address proof.',
    },
    {
      id: 4,
      category: 'Payments',
      question: 'Is Cash on Delivery (COD) supported across all pin codes in India?',
      answer: 'Yes, COD is available in over 26,000 PIN codes through our courier network with optional OTP verification.',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newQ, setNewQ] = useState('');
  const [newA, setNewA] = useState('');
  const [newCat, setNewCat] = useState('Orders & Tracking');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddFAQ = (e) => {
    e.preventDefault();
    const newFaq = {
      id: faqs.length + 1,
      category: newCat,
      question: newQ,
      answer: newA,
    };
    setFaqs([...faqs, newFaq]);
    setShowAddModal(false);
    setNewQ('');
    setNewA('');
    setSuccessMsg('New FAQ entry published to mobile app Help Center!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDelete = (id) => {
    setFaqs(faqs.filter((f) => f.id !== id));
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Help Center FAQ Management</h2>
          <p className="text-muted mb-0">Manage customer self-help questions, category FAQs and troubleshooting tips.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdAdd size={20} /> Add New FAQ
        </button>
      </div>

      {successMsg && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* FAQ Cards */}
      <div className="row g-3">
        {faqs.map((f) => (
          <div key={f.id} className="col-12 col-lg-6">
            <div className="admin-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <span className="badge bg-primary-soft text-primary mb-2">{f.category}</span>
                <h6 className="fw-bold text-dark mb-2">{f.question}</h6>
                <p className="text-muted small mb-3">{f.answer}</p>
              </div>
              <div className="d-flex justify-content-end pt-2 border-top">
                <button
                  className="btn btn-sm btn-outline-danger p-1 rounded-2"
                  onClick={() => handleDelete(f.id)}
                  title="Remove FAQ"
                >
                  <MdDeleteOutline size={18} />
                </button>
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
                <h5 className="modal-title fw-bold">Create FAQ Entry</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowAddModal(false)} />
              </div>
              <form onSubmit={handleAddFAQ}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Help Category *</label>
                    <select className="form-select" value={newCat} onChange={(e) => setNewCat(e.target.value)}>
                      <option value="Orders & Tracking">Orders & Tracking</option>
                      <option value="Returns & Refunds">Returns & Refunds</option>
                      <option value="Seller Onboarding">Seller Onboarding</option>
                      <option value="Payments">Payments & Wallet</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Question *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. How to cancel my order?"
                      className="form-control"
                      value={newQ}
                      onChange={(e) => setNewQ(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Answer / Resolution *</label>
                    <textarea
                      rows="3"
                      required
                      placeholder="Provide simple step-by-step guidance..."
                      className="form-control"
                      value={newA}
                      onChange={(e) => setNewA(e.target.value)}
                    />
                  </div>
                </div>
                <div className="modal-footer bg-light p-3">
                  <button type="button" className="btn btn-outline-secondary rounded-3" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary rounded-3 fw-bold" style={{ backgroundColor: '#1E40AF' }}>
                    Publish FAQ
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

export default FAQManagement;
