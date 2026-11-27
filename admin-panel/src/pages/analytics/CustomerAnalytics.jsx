import React from 'react';
import {
  MdPeople,
  MdPersonAdd,
  MdRepeat,
  MdLoyalty,
  MdArrowUpward,
  MdEmail,
  MdPhone,
} from 'react-icons/md';

export const CustomerAnalytics = () => {
  const customerStats = [
    { title: 'TOTAL REGISTERED USERS', value: '14,890', sub: '+24.1% this month', icon: MdPeople, color: '#1E40AF', bg: '#EFF6FF' },
    { title: 'NEW BUYERS (THIS MONTH)', value: '3,240', sub: 'Active conversion: 68%', icon: MdPersonAdd, color: '#10B981', bg: '#ECFDF5' },
    { title: 'REPEAT PURCHASE RATE', value: '38.4%', sub: '4,120 customers with 2+ orders', icon: MdRepeat, color: '#F59E0B', bg: '#FFFBEB' },
    { title: 'AVG CUSTOMER LIFETIME VALUE', value: '₹4,890', sub: '+16.5% vs Q3 benchmark', icon: MdLoyalty, color: '#8B5CF6', bg: '#F5F3FF' },
  ];

  const topCustomers = [
    { name: 'Mohammad Zeeshan', email: 'zeeshandivanextechnologies@gmail.com', phone: '+91 8290818632', ordersCount: 14, totalSpent: '₹42,890', tier: 'VIP Gold', lastActive: 'Today' },
    { name: 'Ananya Roy', email: 'ananya.roy@gmail.com', phone: '+91 9830112233', ordersCount: 11, totalSpent: '₹34,500', tier: 'VIP Gold', lastActive: 'Yesterday' },
    { name: 'Rohan Deshmukh', email: 'rohan.d@gmail.com', phone: '+91 9820445566', ordersCount: 8, totalSpent: '₹22,100', tier: 'Silver Plus', lastActive: '2 days ago' },
    { name: 'Kavita Sundaram', email: 'kavita.s@gmail.com', phone: '+91 9444112233', ordersCount: 6, totalSpent: '₹18,400', tier: 'Silver Plus', lastActive: '3 days ago' },
    { name: 'Sameer Sheikh', email: 'sameer.sh@gmail.com', phone: '+91 9711889900', ordersCount: 5, totalSpent: '₹14,990', tier: 'Regular', lastActive: '5 days ago' },
  ];

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Customer Analytics & Retention</h2>
          <p className="text-muted mb-0">Demographics, repeat order frequency, lifetime value (LTV) and loyalty tiers.</p>
        </div>
      </div>

      {/* 4 Stats Cards */}
      <div className="row g-3 mb-4">
        {customerStats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div key={idx} className="col-12 col-sm-6 col-xl-3">
              <div className="stat-card h-100">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span className="text-muted small fw-bold">{s.title}</span>
                  <div className="stat-icon-wrapper" style={{ backgroundColor: s.bg }}>
                    <Icon size={24} color={s.color} />
                  </div>
                </div>
                <h3 className="fw-bold text-dark mb-1">{s.value}</h3>
                <span className="text-success small fw-semibold d-flex align-items-center gap-1">
                  <MdArrowUpward /> {s.sub}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Top Value Customers Table */}
      <div className="admin-card p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h5 className="fw-bold text-dark mb-0">High-Value Platform Shoppers</h5>
            <p className="text-muted small mb-0">Top customers ranked by cumulative spend and repeat order cadence.</p>
          </div>
          <span className="badge bg-primary text-white rounded-pill px-3 py-1">Top Tier Customers</span>
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Email Address</th>
                <th>Mobile Number</th>
                <th>Orders Placed</th>
                <th>Total Spent</th>
                <th>Loyalty Tier</th>
                <th>Last Active</th>
              </tr>
            </thead>
            <tbody>
              {topCustomers.map((c, idx) => (
                <tr key={idx}>
                  <td className="fw-semibold text-dark">{c.name}</td>
                  <td className="text-muted small">{c.email}</td>
                  <td className="text-secondary">{c.phone}</td>
                  <td className="fw-bold text-center">{c.ordersCount}</td>
                  <td className="fw-bold text-dark">{c.totalSpent}</td>
                  <td>
                    <span className={`badge-pill-soft ${
                      c.tier.includes('VIP') ? 'badge-warning-soft' : 'badge-primary-soft'
                    }`}>
                      ★ {c.tier}
                    </span>
                  </td>
                  <td className="text-muted small">{c.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CustomerAnalytics;
