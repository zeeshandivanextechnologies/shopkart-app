import React, { useState } from 'react';
import {
  MdAutorenew,
  MdAdd,
  MdCheckCircle,
  MdLocalDining,
  MdRepeat,
  MdPauseCircleOutline,
} from 'react-icons/md';

export const SubscriptionPlans = () => {
  const [subscriptions, setSubscriptions] = useState([
    {
      id: 'SUB-101',
      title: 'Daily Fresh Organic Milk & Dairy Pack',
      frequency: 'Daily (7:00 AM Slot)',
      category: 'Grocery & Essentials',
      activeSubscribers: 1840,
      mrr: '₹14,72,000 / mo',
      discountOffer: '15% Off vs One-Time',
      status: 'Active',
    },
    {
      id: 'SUB-102',
      title: 'Monthly Organic Spices & Grocery Refill Box',
      frequency: 'Monthly (1st of Month)',
      category: 'Pantry Supplies',
      activeSubscribers: 920,
      mrr: '₹9,20,000 / mo',
      discountOffer: '10% Lifetime Discount',
      status: 'Active',
    },
    {
      id: 'SUB-103',
      title: 'Weekly Fresh Exotic Fruits & Greens Basket',
      frequency: 'Weekly (Every Sunday)',
      category: 'Fresh Produce',
      activeSubscribers: 610,
      mrr: '₹4,88,000 / mo',
      discountOffer: 'Free Delivery Always',
      status: 'Active',
    },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Recurring Subscriptions & Autoship</h2>
          <p className="text-muted mb-0">Manage automated daily/weekly grocery deliveries, subscribe & save recurring orders.</p>
        </div>
      </div>

      {/* 3 Metric Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL MONTHLY RECURRING REVENUE (MRR)</span>
            <h3 className="fw-bold text-success mt-2 mb-0">₹28,80,000</h3>
            <span className="small text-success fw-semibold mt-1 d-block">+22.4% autoship retention</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">ACTIVE AUTOSHIP CUSTOMERS</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">3,370 Shoppers</h3>
            <span className="small text-muted mt-1 d-block">Automatic wallet / UPI auto-debit</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <span className="text-muted small fw-bold">AUTOSHIP CHURN RATE</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">1.8%</h3>
            <span className="small text-muted mt-1 d-block">High repeat purchasing frequency</span>
          </div>
        </div>
      </div>

      {/* Subscriptions Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Subscription Product Pack</th>
                <th>Delivery Schedule</th>
                <th>Vertical Category</th>
                <th>Autoship Shoppers</th>
                <th>Monthly Recurring Run-Rate</th>
                <th>Subscribe & Save Discount</th>
                <th className="text-end">Status</th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map((s) => (
                <tr key={s.id}>
                  <td className="fw-bold text-dark">{s.title}</td>
                  <td>
                    <span className="badge bg-light text-dark border">{s.frequency}</span>
                  </td>
                  <td className="text-secondary small">{s.category}</td>
                  <td className="fw-bold text-primary">{s.activeSubscribers} shoppers</td>
                  <td className="fw-bold text-success">{s.mrr}</td>
                  <td className="fw-semibold text-danger small">{s.discountOffer}</td>
                  <td className="text-end">
                    <span className="badge-pill-soft badge-success-soft">{s.status}</span>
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

export default SubscriptionPlans;
