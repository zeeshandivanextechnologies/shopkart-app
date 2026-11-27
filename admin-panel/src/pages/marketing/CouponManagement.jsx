import React, { useState } from 'react';
import {
  MdConfirmationNumber,
  MdAdd,
  MdSearch,
  MdDeleteOutline,
  MdEdit,
  MdCheckCircle,
  MdPercent,
  MdAttachMoney,
  MdContentCopy,
} from 'react-icons/md';

export const CouponManagement = () => {
  const [coupons, setCoupons] = useState([
    {
      id: 'CPN-01',
      code: 'SHOPKART100',
      description: 'Flat ₹100 discount on first purchase across full app catalog',
      discountType: 'FLAT_AMOUNT',
      discountValue: '₹100',
      minOrder: '₹599',
      usageLimit: '1 Per Customer',
      usedCount: 4890,
      validTill: '31 Dec 2026',
      status: 'Active',
    },
    {
      id: 'CPN-02',
      code: 'MEGAFEST20',
      description: '20% Instant Discount on Audio & Electronics category items',
      discountType: 'PERCENTAGE',
      discountValue: '20%',
      minOrder: '₹1,999',
      usageLimit: 'Unlimited',
      usedCount: 2310,
      validTill: '30 Nov 2026',
      status: 'Active',
    },
    {
      id: 'CPN-03',
      code: 'FREESHIP',
      description: 'Zero Delivery Fee on any order exceeding ₹299 cart value',
      discountType: 'FREE_SHIPPING',
      discountValue: 'Free Delivery',
      minOrder: '₹299',
      usageLimit: '3 Per User',
      usedCount: 8910,
      validTill: '15 Jan 2027',
      status: 'Active',
    },
    {
      id: 'CPN-04',
      code: 'DIWALI500',
      description: 'Festive special ₹500 off on luxury ethnic wear',
      discountType: 'FLAT_AMOUNT',
      discountValue: '₹500',
      minOrder: '₹2,499',
      usageLimit: 'Expired Campaign',
      usedCount: 1540,
      validTill: '05 Nov 2026',
      status: 'Expired',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newCode, setNewCode] = useState('');
  const [newDiscount, setNewDiscount] = useState('15%');
  const [newMinOrder, setNewMinOrder] = useState('₹499');
  const [newDesc, setNewDesc] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleCreateCoupon = (e) => {
    e.preventDefault();
    const newCpn = {
      id: 'CPN-0' + (coupons.length + 1),
      code: newCode.toUpperCase(),
      description: newDesc || 'Special promotional coupon code',
      discountType: 'PERCENTAGE',
      discountValue: newDiscount,
      minOrder: newMinOrder,
      usageLimit: '1 Per User',
      usedCount: 0,
      validTill: '31 Dec 2026',
      status: 'Active',
    };
    setCoupons([newCpn, ...coupons]);
    setShowAddModal(false);
    setNewCode('');
    setSuccessMsg(`Coupon code "${newCode.toUpperCase()}" created and active!`);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDelete = (id) => {
    setCoupons(coupons.filter((c) => c.id !== id));
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Coupon & Voucher Management</h2>
          <p className="text-muted mb-0">Create promo codes, minimum cart thresholds, percentage discounts and usage limits.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdAdd size={20} /> Create New Coupon
        </button>
      </div>

      {successMsg && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Coupons Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Coupon Promo Code</th>
                <th>Benefit Description</th>
                <th>Discount Value</th>
                <th>Min Cart Size</th>
                <th>Redemptions</th>
                <th>Validity</th>
                <th>Status</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className="p-2 bg-light border rounded-3 fw-bold text-primary font-monospace"
                        style={{ fontSize: '13px', letterSpacing: '1px' }}
                      >
                        {c.code}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="text-dark small fw-semibold" style={{ maxWidth: '280px' }}>
                      {c.description}
                    </div>
                  </td>
                  <td>
                    <span className="badge bg-primary-soft text-primary fw-bold fs-6">
                      {c.discountValue}
                    </span>
                  </td>
                  <td className="fw-bold text-dark">{c.minOrder}</td>
                  <td>
                    <span className="fw-bold text-success">{c.usedCount.toLocaleString()}</span>
                    <span className="text-muted small"> redeemed</span>
                  </td>
                  <td className="text-muted small">{c.validTill}</td>
                  <td>
                    <span className={`badge-pill-soft ${c.status === 'Active' ? 'badge-success-soft' : 'badge-danger-soft'}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-danger p-1 rounded-2"
                      onClick={() => handleDelete(c.id)}
                      title="Deactivate Voucher"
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

      {/* Add Coupon Modal */}
      {showAddModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(3px)' }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
              <div className="modal-header text-white p-3" style={{ background: 'linear-gradient(135deg, #1E40AF, #3B82F6)' }}>
                <h5 className="modal-title fw-bold">Create Promo Voucher</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowAddModal(false)} />
              </div>
              <form onSubmit={handleCreateCoupon}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Coupon Code (Uppercase) *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. FESTIVE25"
                      className="form-control text-uppercase font-monospace fw-bold"
                      value={newCode}
                      onChange={(e) => setNewCode(e.target.value)}
                    />
                  </div>
                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <label className="form-label small fw-semibold text-secondary">Discount Value *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 20% or ₹150"
                        className="form-control"
                        value={newDiscount}
                        onChange={(e) => setNewDiscount(e.target.value)}
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label small fw-semibold text-secondary">Min Cart Value *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. ₹499"
                        className="form-control"
                        value={newMinOrder}
                        onChange={(e) => setNewMinOrder(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Description / Terms</label>
                    <textarea
                      rows="2"
                      placeholder="e.g. Valid on all fashion footwear orders"
                      className="form-control"
                      value={newDesc}
                      onChange={(e) => setNewDesc(e.target.value)}
                    />
                  </div>
                </div>
                <div className="modal-footer bg-light p-3">
                  <button type="button" className="btn btn-outline-secondary rounded-3" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary rounded-3 fw-bold" style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}>
                    Activate Coupon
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

export default CouponManagement;
