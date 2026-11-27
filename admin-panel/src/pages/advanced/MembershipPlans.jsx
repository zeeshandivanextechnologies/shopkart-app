import React, { useState } from 'react';
import {
  MdCardMembership,
  MdAdd,
  MdCheckCircle,
  MdEdit,
  MdDeleteOutline,
  MdStar,
  MdAttachMoney,
  MdLocalShipping,
  MdHeadsetMic,
} from 'react-icons/md';

export const MembershipPlans = () => {
  const [plans, setPlans] = useState([
    {
      id: 'MEM-01',
      name: 'ShopKart Silver Pass',
      price: '₹299 / 3 Months',
      billingCycle: 'Quarterly',
      subscribers: 4210,
      badge: 'Starter',
      perks: [
        'Free standard shipping on orders > ₹199',
        '2% extra cashback coins on fashion',
        'Standard email customer support',
      ],
      status: 'Active',
    },
    {
      id: 'MEM-02',
      name: 'ShopKart Gold Prime',
      price: '₹799 / Year',
      billingCycle: 'Annual',
      subscribers: 8940,
      badge: 'Popular',
      perks: [
        'Unlimited Zero-Fee Delivery on all orders',
        '5% extra cashback coins storewide',
        '1-hour early access to Lightning Flash Sales',
        'Priority 24x7 phone concierge',
      ],
      status: 'Active',
    },
    {
      id: 'MEM-03',
      name: 'ShopKart Platinum VIP Club',
      price: '₹1,499 / Year',
      billingCycle: 'Annual',
      subscribers: 2850,
      badge: 'VIP Elite',
      perks: [
        'Free Ultra-Fast Same-Day Hyperlocal delivery',
        '10% instant flat discount vouchers every month',
        'Dedicated VIP Account Relationship Manager',
        'No-Questions-Asked Instant Doorstep Returns',
      ],
      status: 'Active',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [planName, setPlanName] = useState('');
  const [planPrice, setPlanPrice] = useState('');
  const [cycle, setCycle] = useState('Annual');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddPlan = (e) => {
    e.preventDefault();
    const newP = {
      id: 'MEM-0' + (plans.length + 1),
      name: planName,
      price: planPrice,
      billingCycle: cycle,
      subscribers: 0,
      badge: 'New',
      perks: ['Free express shipping', 'Loyalty points multiplier', 'Priority support'],
      status: 'Active',
    };
    setPlans([...plans, newP]);
    setShowAddModal(false);
    setPlanName('');
    setPlanPrice('');
    setSuccessMsg(`Membership plan "${planName}" created and live on app!`);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">VIP Membership Tiers & Passes</h2>
          <p className="text-muted mb-0">Create paid customer membership tiers, free shipping perks, and early-access privileges.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn btn-primary rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdAdd size={20} /> Create Membership Tier
        </button>
      </div>

      {successMsg && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Plans Grid */}
      <div className="row g-4 mb-4">
        {plans.map((p) => (
          <div key={p.id} className="col-12 col-lg-4">
            <div className="admin-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span className="badge bg-primary-soft text-primary rounded-pill px-3 py-1 fw-bold">
                    {p.badge}
                  </span>
                  <span className="badge-pill-soft badge-success-soft">{p.status}</span>
                </div>

                <h4 className="fw-bold text-dark mt-2 mb-1">{p.name}</h4>
                <div className="fw-bold text-primary fs-5 mb-3">{p.price}</div>

                <div className="p-3 bg-light rounded-3 mb-3 border">
                  <div className="small text-muted mb-1">Active Subscribers</div>
                  <h5 className="fw-bold text-dark mb-0">{p.subscribers.toLocaleString()} Members</h5>
                </div>

                <div className="small fw-bold text-dark mb-2">Included Privileges:</div>
                <div className="d-flex flex-column gap-2 mb-3">
                  {p.perks.map((perk, idx) => (
                    <div key={idx} className="small text-secondary d-flex align-items-center gap-2">
                      <MdCheckCircle size={15} color="#10B981" className="flex-shrink-0" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-top d-flex justify-content-between align-items-center text-muted small">
                <span>Plan ID: <strong>{p.id}</strong></span>
                <button
                  className="btn btn-sm btn-outline-danger p-1 rounded-2"
                  onClick={() => setPlans(plans.filter((item) => item.id !== p.id))}
                  title="Remove Plan"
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
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(3px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
              <div className="modal-header text-white p-3" style={{ background: 'linear-gradient(135deg, #1E40AF, #3B82F6)' }}>
                <h5 className="modal-title fw-bold">Create Membership Plan</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowAddModal(false)} />
              </div>
              <form onSubmit={handleAddPlan}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Plan Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. ShopKart Diamond Pass"
                      className="form-control"
                      value={planName}
                      onChange={(e) => setPlanName(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Pricing String *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. ₹999 / Year"
                      className="form-control"
                      value={planPrice}
                      onChange={(e) => setPlanPrice(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold text-secondary">Billing Duration *</label>
                    <select className="form-select" value={cycle} onChange={(e) => setCycle(e.target.value)}>
                      <option value="Monthly">Monthly Recurring</option>
                      <option value="Quarterly">Quarterly (3 Months)</option>
                      <option value="Annual">Annual (1 Year)</option>
                    </select>
                  </div>
                </div>
                <div className="modal-footer bg-light p-3">
                  <button type="button" className="btn btn-outline-secondary rounded-3" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary rounded-3 fw-bold" style={{ backgroundColor: '#1E40AF' }}>
                    Publish Membership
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

export default MembershipPlans;
