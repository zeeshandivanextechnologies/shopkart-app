import React, { useState } from 'react';
import {
  MdShoppingCart,
  MdSearch,
  MdVisibility,
  MdLocalShipping,
  MdCheckCircle,
  MdCancel,
  MdHourglassTop,
  MdReplay,
} from 'react-icons/md';

export const OrdersView = ({ filterStatus = 'ALL', pageTitle = 'All Marketplace Orders', pageSubtitle = 'Complete master log of customer purchases across verified sellers.' }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const [orders, setOrders] = useState([
    {
      id: 'ORD-89210',
      customer: 'Mohammad Zeeshan',
      phone: '+91 8290818632',
      seller: 'Apex Tech Hub',
      product: 'Sony WH-1000XM5 Wireless Headphones',
      itemsCount: 1,
      total: '₹29,990',
      paymentMethod: 'UPI (PhonePe)',
      status: 'Delivered',
      date: '21 Nov 2026, 03:15 PM',
      deliveryPartner: 'BlueDart Express',
      trackingNo: 'BLU-89210452',
    },
    {
      id: 'ORD-89209',
      customer: 'Rahul Sharma',
      phone: '+91 9811223344',
      seller: 'Zara Elite Fashion',
      product: 'Men Slim Fit Checked Formal Shirt (Navy)',
      itemsCount: 2,
      total: '₹3,798',
      paymentMethod: 'Credit Card (HDFC)',
      status: 'Shipped',
      date: '21 Nov 2026, 01:20 PM',
      deliveryPartner: 'Delhivery Surface',
      trackingNo: 'DEL-90812738',
    },
    {
      id: 'ORD-89208',
      customer: 'Priya Verma',
      phone: '+91 9722334455',
      seller: 'Puma Sports Official',
      product: 'Running Shoes & Sports Cap Bundle',
      itemsCount: 2,
      total: '₹2,899',
      paymentMethod: 'Cash on Delivery',
      status: 'Processing',
      date: '21 Nov 2026, 12:45 PM',
      deliveryPartner: 'Pending Dispatch',
      trackingNo: 'TBD',
    },
    {
      id: 'ORD-89207',
      customer: 'Aman Gupta',
      phone: '+91 9633445566',
      seller: 'Boat Lifestyle',
      product: 'Boat Airdopes 141 True Wireless',
      itemsCount: 1,
      total: '₹1,299',
      paymentMethod: 'UPI (Google Pay)',
      status: 'New',
      date: '21 Nov 2026, 11:30 AM',
      deliveryPartner: 'Awaiting Vendor Pickup',
      trackingNo: 'TBD',
    },
    {
      id: 'ORD-89206',
      customer: 'Sneha Patel',
      phone: '+91 9544556677',
      seller: 'Nike Official Store',
      product: 'Nike Air Max 270 React Blue',
      itemsCount: 1,
      total: '₹9,499',
      paymentMethod: 'NetBanking (SBI)',
      status: 'Delivered',
      date: '20 Nov 2026, 05:10 PM',
      deliveryPartner: 'BlueDart Express',
      trackingNo: 'BLU-78192301',
    },
    {
      id: 'ORD-89205',
      customer: 'Vikram Joshi',
      phone: '+91 9455667788',
      seller: 'Himalayan Organics',
      product: 'Organic Kashmiri Saffron 5g',
      itemsCount: 1,
      total: '₹1,450',
      paymentMethod: 'Cash on Delivery',
      status: 'Cancelled',
      date: '20 Nov 2026, 02:00 PM',
      deliveryPartner: 'Cancelled by Buyer',
      trackingNo: 'N/A',
    },
    {
      id: 'ORD-89204',
      customer: 'Kavita Sundaram',
      phone: '+91 9444112233',
      seller: 'Zara Elite Fashion',
      product: 'Women Floral Summer Dress',
      itemsCount: 1,
      total: '₹2,499',
      paymentMethod: 'UPI (Paytm)',
      status: 'Returned',
      date: '19 Nov 2026, 04:30 PM',
      deliveryPartner: 'Reverse Logistics Pickup',
      trackingNo: 'DEL-REV-49210',
    },
  ]);

  const [inspectOrder, setInspectOrder] = useState(null);

  const filtered = orders.filter((o) => {
    const matchesFilter =
      filterStatus === 'ALL' || o.status.toUpperCase() === filterStatus.toUpperCase();
    const matchesSearch =
      o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.seller.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.product.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <div className="d-flex align-items-center gap-2">
            <h2 className="fw-bold mb-0 text-dark">{pageTitle}</h2>
            <span className="badge bg-primary-soft text-primary rounded-pill px-3 py-1 fw-bold">
              {filtered.length} Orders
            </span>
          </div>
          <p className="text-muted mb-0">{pageSubtitle}</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="admin-card p-3 mb-4">
        <div className="d-flex align-items-center bg-light rounded-3 px-3 py-2 border" style={{ maxWidth: '420px' }}>
          <MdSearch size={18} color="#64748B" className="me-2" />
          <input
            type="text"
            className="form-control form-control-sm bg-transparent border-0 p-0 shadow-none"
            placeholder="Search order ID, buyer, seller or item..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="admin-card p-4">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID & Date</th>
                <th>Customer</th>
                <th>Merchant</th>
                <th>Purchased Item</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Courier / AWB</th>
                <th className="text-end">Inspect</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((ord) => (
                <tr key={ord.id}>
                  <td>
                    <div className="fw-bold text-primary">{ord.id}</div>
                    <div className="text-muted small" style={{ fontSize: '11px' }}>{ord.date}</div>
                  </td>
                  <td>
                    <div className="fw-bold text-dark">{ord.customer}</div>
                    <div className="text-muted small">{ord.phone}</div>
                  </td>
                  <td className="text-secondary small fw-semibold">{ord.seller}</td>
                  <td style={{ maxWidth: '200px' }}>
                    <div className="text-dark small fw-semibold text-truncate">{ord.product}</div>
                    <div className="text-muted small">{ord.itemsCount} item(s)</div>
                  </td>
                  <td className="fw-bold text-dark">{ord.total}</td>
                  <td><span className="badge bg-light text-dark border small">{ord.paymentMethod}</span></td>
                  <td>
                    <span
                      className={`badge-pill-soft ${
                        ord.status === 'Delivered'
                          ? 'badge-success-soft'
                          : ord.status === 'Shipped'
                          ? 'badge-primary-soft'
                          : ord.status === 'Processing' || ord.status === 'New'
                          ? 'badge-warning-soft'
                          : 'badge-danger-soft'
                      }`}
                    >
                      {ord.status}
                    </span>
                  </td>
                  <td className="text-muted small">
                    <div>{ord.deliveryPartner}</div>
                    <div className="font-monospace fw-bold text-secondary" style={{ fontSize: '11px' }}>
                      {ord.trackingNo}
                    </div>
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-light border p-1 rounded-2"
                      title="Inspect Order Details"
                      onClick={() => setInspectOrder(ord)}
                    >
                      <MdVisibility size={16} color="#1E40AF" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Inspection Modal */}
      {inspectOrder && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)' }}>
          <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: '480px' }}>
            <div className="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
              <div className="modal-header bg-primary text-white p-3">
                <div>
                  <h5 className="modal-title fw-bold text-white mb-0">Order: {inspectOrder.id}</h5>
                  <div className="text-white-50 small">{inspectOrder.date}</div>
                </div>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setInspectOrder(null)}
                />
              </div>
              <div className="modal-body p-4">
                <div className="p-3 bg-light rounded-3 border mb-3">
                  <div className="text-muted small">CUSTOMER DETAILS</div>
                  <div className="fw-bold text-dark">{inspectOrder.customer}</div>
                  <div className="text-secondary small">{inspectOrder.phone}</div>
                </div>

                <div className="p-3 bg-light rounded-3 border mb-3">
                  <div className="text-muted small">ITEM & VENDOR</div>
                  <div className="fw-bold text-dark">{inspectOrder.product}</div>
                  <div className="text-secondary small">Merchant: {inspectOrder.seller}</div>
                  <div className="fw-bold text-primary mt-2">Total Paid: {inspectOrder.total} ({inspectOrder.paymentMethod})</div>
                </div>

                <div className="p-3 bg-light rounded-3 border mb-3">
                  <div className="text-muted small">DISPATCH & COURIER TRACKING</div>
                  <div className="fw-semibold text-dark">{inspectOrder.deliveryPartner}</div>
                  <div className="font-monospace small text-muted">AWB Code: {inspectOrder.trackingNo}</div>
                </div>

                <div className="d-flex justify-content-end">
                  <button
                    className="btn btn-outline-secondary rounded-3 px-4"
                    onClick={() => setInspectOrder(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
