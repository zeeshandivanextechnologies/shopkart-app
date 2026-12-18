import React, { useState, useEffect } from 'react';
import {
  MdTrendingUp,
  MdShoppingCart,
  MdAttachMoney,
  MdPeople,
  MdCheckCircle,
  MdHourglassTop,
  MdLocalShipping,
  MdStorefront,
  MdArrowUpward,
  MdArrowDownward,
  MdMoreVert,
  MdSync,
} from 'react-icons/md';
import { Link } from 'react-router-dom';
import { adminDashboardService } from '../../services/adminApi';

export const AdminDashboard = () => {
  const [loading, setLoading] = useState(false);
  const [liveData, setLiveData] = useState(null);
  const [backendOnline, setBackendOnline] = useState(false);

  useEffect(() => {
    fetchDashboardMetrics();
  }, []);

  const fetchDashboardMetrics = async () => {
    setLoading(true);
    try {
      const res = await adminDashboardService.getOverviewMetrics();
      if (res && res.success && res.data) {
        setLiveData(res.data.metrics);
        setBackendOnline(true);
      }
    } catch (err) {
      console.warn('Backend metrics fetch failed, using fallback metrics:', err);
      setBackendOnline(false);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      title: 'Total Gross GMV',
      value: liveData ? `₹${liveData.totalRevenue?.toLocaleString('en-IN')}` : '₹48,25,490',
      change: '+18.4%',
      isPositive: true,
      icon: MdAttachMoney,
      color: '#1E40AF',
      bg: '#EFF6FF',
      subtitle: backendOnline ? 'Live from Database' : 'vs last month',
    },
    {
      title: 'Platform Orders',
      value: liveData ? liveData.totalOrders?.toLocaleString('en-IN') : '3,842',
      change: '+12.6%',
      isPositive: true,
      icon: MdShoppingCart,
      color: '#10B981',
      bg: '#ECFDF5',
      subtitle: backendOnline ? 'Real-time sync' : '98.2% fulfillment rate',
    },
    {
      title: 'Registered Customers',
      value: liveData ? liveData.totalCustomers?.toLocaleString('en-IN') : '14,890',
      change: '+24.1%',
      isPositive: true,
      icon: MdPeople,
      color: '#8B5CF6',
      bg: '#F5F3FF',
      subtitle: backendOnline ? 'Synced PostgreSQL' : '4,120 repeat buyers',
    },
    {
      title: 'Verified Sellers',
      value: liveData ? liveData.totalSellers?.toLocaleString('en-IN') : '124',
      change: '+6 this week',
      isPositive: true,
      icon: MdStorefront,
      color: '#F59E0B',
      bg: '#FFFBEB',
      subtitle: backendOnline ? 'Active Vendors' : '18 KYC pending review',
    },
  ];

  const recentOrders = [
    { id: 'ORD-89210', customer: 'Mohammad Zeeshan', seller: 'Apex Tech Store', amount: '₹14,999', status: 'Delivered', date: 'Just now' },
    { id: 'ORD-89209', customer: 'Rahul Sharma', seller: 'Zara Elite Fashion', amount: '₹3,450', status: 'Shipped', date: '12 mins ago' },
    { id: 'ORD-89208', customer: 'Priya Verma', seller: 'Puma Sports Hub', amount: '₹2,899', status: 'Accepted', date: '25 mins ago' },
    { id: 'ORD-89207', customer: 'Aman Gupta', seller: 'Boat Lifestyle', amount: '₹1,299', status: 'Pending', date: '40 mins ago' },
    { id: 'ORD-89206', customer: 'Sneha Patel', seller: 'Nike Official Store', amount: '₹8,990', status: 'Delivered', date: '1 hour ago' },
  ];

  const pendingApprovals = [
    { title: 'Sony WH-1000XM5 Wireless Headphones', seller: 'Sony Electronics Store', category: 'Electronics', price: '₹29,990', date: 'Today' },
    { title: 'Men Slim Fit Checked Casual Shirt', seller: 'Raymond Fashion Hub', category: 'Fashion', price: '₹1,899', date: 'Today' },
    { title: 'Organic Kashmiri Saffron 5g Box', seller: 'Himalayan Organic Spices', category: 'Grocery', price: '₹1,450', date: 'Yesterday' },
  ];

  return (
    <div>
      {/* Top Welcome Banner */}
      <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Platform Executive Overview</h2>
          <p className="text-muted mb-0">
            Real-time multi-vendor performance across orders, revenue, inventory and seller operations.
          </p>
        </div>
        <div className="d-flex gap-2">
          <button
            onClick={fetchDashboardMetrics}
            disabled={loading}
            className="btn btn-outline-secondary rounded-3 px-3 py-2 fw-semibold d-flex align-items-center gap-1"
          >
            <MdSync className={loading ? 'spin' : ''} /> {loading ? 'Syncing...' : 'Sync Live DB'}
          </button>
          <Link to="/analytics/sales" className="btn btn-outline-primary rounded-3 px-3 py-2 fw-semibold">
            <MdTrendingUp className="me-1" /> View Deep Analytics
          </Link>
          <button className="btn btn-primary rounded-3 px-3 py-2 fw-semibold" style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}>
            ⚡ Export Monthly Report
          </button>
        </div>
      </div>

      {/* 4 Core Stat Cards */}
      <div className="row g-3 mb-4">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div key={idx} className="col-12 col-sm-6 col-xl-3">
              <div className="stat-card h-100">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <span className="text-muted small fw-semibold text-uppercase">{s.title}</span>
                    <h3 className="fw-bold text-dark mt-1 mb-0">{s.value}</h3>
                  </div>
                  <div className="stat-icon-wrapper" style={{ backgroundColor: s.bg }}>
                    <Icon size={26} color={s.color} />
                  </div>
                </div>
                <div className="d-flex align-items-center gap-1 pt-2 border-top border-light">
                  <span className={`small fw-bold d-flex align-items-center ${s.isPositive ? 'text-success' : 'text-danger'}`}>
                    {s.isPositive ? <MdArrowUpward size={14} /> : <MdArrowDownward size={14} />} {s.change}
                  </span>
                  <span className="text-muted small" style={{ fontSize: '12px' }}>{s.subtitle}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Middle Row: Quick Analytics Teaser + Pending Approvals */}
      <div className="row g-4 mb-4">
        {/* Sales Performance Summary */}
        <div className="col-12 col-lg-8">
          <div className="admin-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h5 className="fw-bold text-dark mb-1">Sales & Volume Trajectory</h5>
                <p className="text-muted small mb-0">Daily gross booking value across top Indian metro hubs</p>
              </div>
              <span className="badge bg-primary-soft text-primary px-3 py-2 rounded-pill fw-semibold">
                This Month (Nov 2026)
              </span>
            </div>

            {/* Custom Interactive SVG / Visual Chart Bar Simulation */}
            <div className="p-3 bg-light rounded-4 mb-3">
              <div className="d-flex justify-content-between align-items-end" style={{ height: '200px' }}>
                {[
                  { day: 'Mon', height: '65%', val: '₹1.4L' },
                  { day: 'Tue', height: '80%', val: '₹1.8L' },
                  { day: 'Wed', height: '70%', val: '₹1.5L' },
                  { day: 'Thu', height: '95%', val: '₹2.3L' },
                  { day: 'Fri', height: '85%', val: '₹1.9L' },
                  { day: 'Sat', height: '100%', val: '₹2.8L' },
                  { day: 'Sun', height: '90%', val: '₹2.2L' },
                ].map((bar, i) => (
                  <div key={i} className="d-flex flex-column align-items-center gap-2" style={{ width: '12%' }}>
                    <span className="text-muted small fw-bold" style={{ fontSize: '10px' }}>{bar.val}</span>
                    <div
                      className="w-100 rounded-3 shadow-xs"
                      style={{
                        height: bar.height,
                        background: i === 5 ? 'linear-gradient(180deg, #1E40AF 0%, #3B82F6 100%)' : '#CBD5E1',
                        transition: 'height 0.3s ease',
                      }}
                      title={`${bar.day}: ${bar.val}`}
                    />
                    <span className="fw-semibold small text-secondary">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="d-flex flex-wrap gap-4 pt-2">
              <div className="d-flex align-items-center gap-2">
                <div className="rounded-circle" style={{ width: '10px', height: '10px', backgroundColor: '#1E40AF' }} />
                <span className="small text-muted">Peak Day: <strong>Saturday (₹2.8 Lakhs)</strong></span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <div className="rounded-circle" style={{ width: '10px', height: '10px', backgroundColor: '#10B981' }} />
                <span className="small text-muted">Average Order Value: <strong>₹1,256</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Products Approval */}
        <div className="col-12 col-lg-4">
          <div className="admin-card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold text-dark mb-0">Pending Product Approvals</h5>
              <span className="badge bg-warning text-dark rounded-pill px-2 py-1">3 New</span>
            </div>
            <p className="text-muted small mb-3">Sellers added new items that need super admin verification.</p>

            <div className="d-flex flex-column gap-3">
              {pendingApprovals.map((item, idx) => (
                <div key={idx} className="p-3 bg-light rounded-3 border">
                  <div className="d-flex justify-content-between align-items-start">
                    <h6 className="fw-bold text-dark mb-1 text-truncate" style={{ maxWidth: '190px' }}>{item.title}</h6>
                    <span className="badge bg-success-soft text-success small">{item.price}</span>
                  </div>
                  <div className="d-flex align-items-center justify-content-between mt-1 text-muted small">
                    <span>By: <strong>{item.seller}</strong></span>
                    <span>{item.date}</span>
                  </div>
                  <div className="d-flex gap-2 mt-2 pt-2 border-top">
                    <button className="btn btn-sm btn-primary w-50 rounded-2 fw-semibold py-1">Approve</button>
                    <button className="btn btn-sm btn-outline-danger w-50 rounded-2 fw-semibold py-1">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Table: Recent Platform Orders */}
      <div className="admin-card p-4">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
          <div>
            <h5 className="fw-bold text-dark mb-0">Live Platform Orders</h5>
            <p className="text-muted small mb-0">Instant feed of customer orders placed across marketplace vendors.</p>
          </div>
          <Link to="/analytics/orders" className="btn btn-sm btn-light border fw-semibold">
            View All Orders ➔
          </Link>
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Vendor / Store</th>
                <th>Order Amount</th>
                <th>Status</th>
                <th>Timing</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((ord, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-primary">{ord.id}</td>
                  <td className="fw-semibold text-dark">{ord.customer}</td>
                  <td className="text-secondary">{ord.seller}</td>
                  <td className="fw-bold text-dark">{ord.amount}</td>
                  <td>
                    <span className={`badge-pill-soft ${
                      ord.status === 'Delivered' ? 'badge-success-soft' :
                      ord.status === 'Shipped' ? 'badge-primary-soft' :
                      ord.status === 'Accepted' ? 'badge-warning-soft' : 'badge-danger-soft'
                    }`}>
                      {ord.status}
                    </span>
                  </td>
                  <td className="text-muted small">{ord.date}</td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-secondary rounded-2 px-2 py-1">
                      Inspect
                    </button>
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

export default AdminDashboard;
