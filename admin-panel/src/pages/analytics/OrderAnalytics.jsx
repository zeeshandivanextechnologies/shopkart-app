import React, { useState } from 'react';
import {
  MdShoppingCart,
  MdCheckCircle,
  MdLocalShipping,
  MdCancel,
  MdReplay,
  MdSearch,
  MdFilterList,
} from 'react-icons/md';

export const OrderAnalytics = () => {
  const [statusFilter, setStatusFilter] = useState('ALL');

  const orderKpis = [
    { title: 'TOTAL ORDERS', count: '3,842', rate: '100%', color: '#1E40AF', bg: '#EFF6FF' },
    { title: 'DELIVERED', count: '3,410', rate: '88.7%', color: '#10B981', bg: '#ECFDF5' },
    { title: 'IN TRANSIT / DISPATCHED', count: '298', rate: '7.8%', color: '#3B82F6', bg: '#EFF6FF' },
    { title: 'RETURNS / CANCELLED', count: '134', rate: '3.5%', color: '#EF4444', bg: '#FEF2F2' },
  ];

  const allOrders = [
    { id: 'ORD-89210', customer: 'Mohammad Zeeshan', phone: '+91 8290818632', seller: 'Apex Tech Store', items: 3, total: '₹14,999', payment: 'Online (UPI)', status: 'Delivered', date: '21 Nov 2026' },
    { id: 'ORD-89209', customer: 'Rahul Sharma', phone: '+91 9811223344', seller: 'Zara Elite Fashion', items: 1, total: '₹3,450', payment: 'Credit Card', status: 'Shipped', date: '21 Nov 2026' },
    { id: 'ORD-89208', customer: 'Priya Verma', phone: '+91 9722334455', seller: 'Puma Sports Hub', items: 2, total: '₹2,899', payment: 'Cash on Delivery', status: 'Accepted', date: '21 Nov 2026' },
    { id: 'ORD-89207', customer: 'Aman Gupta', phone: '+91 9633445566', seller: 'Boat Lifestyle', items: 1, total: '₹1,299', payment: 'Online (UPI)', status: 'Pending', date: '21 Nov 2026' },
    { id: 'ORD-89206', customer: 'Sneha Patel', phone: '+91 9544556677', seller: 'Nike Official Store', items: 2, total: '₹8,990', payment: 'Online (NetBanking)', status: 'Delivered', date: '20 Nov 2026' },
    { id: 'ORD-89205', customer: 'Vikram Joshi', phone: '+91 9455667788', seller: 'Himalayan Organics', items: 4, total: '₹1,850', payment: 'Cash on Delivery', status: 'Cancelled', date: '20 Nov 2026' },
  ];

  const filteredOrders = statusFilter === 'ALL'
    ? allOrders
    : allOrders.filter(o => o.status.toUpperCase() === statusFilter);

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Order Analytics & Fulfillment</h2>
          <p className="text-muted mb-0">Track order lifecycle velocity, dispatch SLA compliance and cancellation rates.</p>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="row g-3 mb-4">
        {orderKpis.map((kpi, idx) => (
          <div key={idx} className="col-12 col-sm-6 col-xl-3">
            <div className="stat-card">
              <span className="text-muted small fw-bold">{kpi.title}</span>
              <div className="d-flex justify-content-between align-items-baseline mt-2 mb-1">
                <h3 className="fw-bold text-dark mb-0">{kpi.count}</h3>
                <span className="badge rounded-pill px-2 py-1 small fw-bold" style={{ backgroundColor: kpi.bg, color: kpi.color }}>
                  {kpi.rate}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Orders Filter & Table */}
      <div className="admin-card p-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3">
          <div className="d-flex flex-wrap gap-2">
            {['ALL', 'DELIVERED', 'SHIPPED', 'ACCEPTED', 'PENDING', 'CANCELLED'].map((st) => (
              <button
                key={st}
                className={`btn btn-sm rounded-pill px-3 py-1 fw-semibold ${
                  statusFilter === st ? 'btn-primary' : 'btn-light border'
                }`}
                onClick={() => setStatusFilter(st)}
              >
                {st}
              </button>
            ))}
          </div>

          <span className="text-muted small">Showing {filteredOrders.length} orders</span>
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer Name</th>
                <th>Contact</th>
                <th>Seller</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((ord, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-primary">{ord.id}</td>
                  <td className="fw-semibold text-dark">{ord.customer}</td>
                  <td className="text-muted small">{ord.phone}</td>
                  <td className="text-secondary">{ord.seller}</td>
                  <td>{ord.items}</td>
                  <td className="fw-bold text-dark">{ord.total}</td>
                  <td><span className="badge bg-light text-dark border">{ord.payment}</span></td>
                  <td>
                    <span className={`badge-pill-soft ${
                      ord.status === 'Delivered' ? 'badge-success-soft' :
                      ord.status === 'Shipped' ? 'badge-primary-soft' :
                      ord.status === 'Accepted' ? 'badge-warning-soft' :
                      ord.status === 'Pending' ? 'badge-warning-soft' : 'badge-danger-soft'
                    }`}>
                      {ord.status}
                    </span>
                  </td>
                  <td className="text-muted small">{ord.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrderAnalytics;
