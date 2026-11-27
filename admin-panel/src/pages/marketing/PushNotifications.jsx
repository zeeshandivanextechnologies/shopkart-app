import React, { useState } from 'react';
import {
  MdNotificationsActive,
  MdSend,
  MdCheckCircle,
  MdPhoneIphone,
  MdPeople,
  MdAccessTime,
  MdDeleteOutline,
} from 'react-icons/md';

export const PushNotifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 'NOTIF-01',
      title: '⚡ 2-Hour Flash Sale Is Live!',
      message: 'Grab premium noise-cancelling headphones at flat 50% off. Tap to claim before stock runs out!',
      audience: 'All Active Users (14,890 Devices)',
      sentTime: 'Today, 11:30 AM',
      openRate: '28.4%',
      status: 'Delivered',
    },
    {
      id: 'NOTIF-02',
      title: 'Cart Waiting! Complete Order For Free Shipping 🚚',
      message: 'Items in your cart are selling fast. Use coupon FREESHIP at checkout now.',
      audience: 'Abandoned Cart Segment (840 Users)',
      sentTime: 'Yesterday, 06:15 PM',
      openRate: '41.2%',
      status: 'Delivered',
    },
    {
      id: 'NOTIF-03',
      title: 'Winter Wardrobe Drops Are Here ❄️',
      message: 'Discover handpicked jackets, boots and winter hoodies starting from ₹899.',
      audience: 'Fashion Interested Buyers (5,200 Users)',
      sentTime: '18 Nov 2026',
      openRate: '24.9%',
      status: 'Delivered',
    },
  ]);

  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [audience, setAudience] = useState('ALL_USERS');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSendNotification = (e) => {
    e.preventDefault();
    const newNotif = {
      id: 'NOTIF-0' + (notifications.length + 1),
      title: title,
      message: message,
      audience: audience === 'ALL_USERS' ? 'All Active Users (14,890)' : 'Targeted Buyers',
      sentTime: 'Just now',
      openRate: 'Broadcasted',
      status: 'Delivered',
    };
    setNotifications([newNotif, ...notifications]);
    setTitle('');
    setMessage('');
    setSuccessMsg('FCM Push Notification broadcasted successfully to mobile devices!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Mobile Push Notifications Broadcast</h2>
          <p className="text-muted mb-0">Broadcast instant marketing notifications, abandoned cart nudges and sale alerts.</p>
        </div>
      </div>

      {successMsg && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="row g-4">
        {/* Left Column: Compose Notification */}
        <div className="col-12 col-lg-5">
          <div className="admin-card p-4">
            <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
              <MdNotificationsActive size={22} color="#1E40AF" /> Compose Broadcast
            </h5>
            <p className="text-muted small mb-4">Send instant message via Google Firebase Cloud Messaging (FCM).</p>

            <form onSubmit={handleSendNotification}>
              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Target Audience *</label>
                <select className="form-select" value={audience} onChange={(e) => setAudience(e.target.value)}>
                  <option value="ALL_USERS">All Registered Mobile App Users (14,890)</option>
                  <option value="ABANDONED_CART">Abandoned Cart Shoppers (Last 24 Hours)</option>
                  <option value="LOYAL_VIP">Gold & Diamond Loyalty Club Members</option>
                  <option value="INACTIVE">Inactive Customers (&gt; 30 Days)</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold text-secondary">Notification Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ⚡ Flash Sale Drop Alert!"
                  className="form-control"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <label className="form-label small fw-semibold text-secondary">Body Message *</label>
                <textarea
                  rows="3"
                  required
                  placeholder="e.g. Flat 50% Off on Sony headphones. Tap to buy now!"
                  className="form-control"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 py-2 rounded-3 fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm"
                style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
              >
                <MdSend size={18} /> Broadcast Notification Now
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Notification History & Open Rates */}
        <div className="col-12 col-lg-7">
          <div className="admin-card p-4">
            <h5 className="fw-bold text-dark mb-3">Recent Notification Broadcasts</h5>

            <div className="d-flex flex-column gap-3">
              {notifications.map((n) => (
                <div key={n.id} className="p-3 bg-light rounded-3 border">
                  <div className="d-flex justify-content-between align-items-start mb-1">
                    <h6 className="fw-bold text-dark mb-0">{n.title}</h6>
                    <span className="badge bg-success-soft text-success small">{n.status}</span>
                  </div>
                  <p className="text-muted small mb-2">{n.message}</p>
                  <div className="d-flex justify-content-between align-items-center pt-2 border-top text-muted small">
                    <span>Audience: <strong>{n.audience}</strong></span>
                    <span className="text-primary fw-bold">Open Rate: {n.openRate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PushNotifications;
