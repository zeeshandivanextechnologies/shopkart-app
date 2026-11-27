import React, { useState } from 'react';
import {
  MdNotificationsActive,
  MdCheckCircle,
  MdSave,
  MdToggleOn,
  MdToggleOff,
} from 'react-icons/md';

export const NotificationSettings = () => {
  const [channels, setChannels] = useState([
    { event: 'Customer Order Placed Successfully', push: true, email: true, sms: true },
    { event: 'Order Shipped / Courier In Transit', push: true, email: true, sms: true },
    { event: 'Out for Delivery (Rider Telemetry)', push: true, email: false, sms: true },
    { event: 'Order Delivered & Invoice Generated', push: true, email: true, sms: true },
    { event: 'Refund Initiated / Return Approved', push: true, email: true, sms: true },
    { event: 'Vendor Received New Order Request', push: true, email: true, sms: false },
    { event: 'Vendor KYC Approval Notification', push: true, email: true, sms: false },
  ]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const toggleSetting = (index, channel) => {
    const updated = [...channels];
    updated[index][channel] = !updated[index][channel];
    setChannels(updated);
  };

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Automated Notification Matrix</h2>
          <p className="text-muted mb-0">Define which order lifecycle events trigger Push Notifications, Transactional Emails, or SMS alerts.</p>
        </div>
        <button
          onClick={handleSave}
          className="btn btn-primary rounded-3 fw-semibold px-4 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdSave size={18} /> Save Notification Rules
        </button>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Notification dispatch rules updated across system event bus!</span>
        </div>
      )}

      {/* Matrix Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Lifecycle Trigger Event</th>
                <th className="text-center">Mobile Push (FCM)</th>
                <th className="text-center">Email Alert (SMTP)</th>
                <th className="text-center">Phone SMS (DLT)</th>
              </tr>
            </thead>
            <tbody>
              {channels.map((ch, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{ch.event}</td>
                  <td className="text-center">
                    <button
                      onClick={() => toggleSetting(idx, 'push')}
                      className="btn btn-link p-0 text-decoration-none"
                    >
                      {ch.push ? <MdToggleOn size={32} color="#10B981" /> : <MdToggleOff size={32} color="#94A3B8" />}
                    </button>
                  </td>
                  <td className="text-center">
                    <button
                      onClick={() => toggleSetting(idx, 'email')}
                      className="btn btn-link p-0 text-decoration-none"
                    >
                      {ch.email ? <MdToggleOn size={32} color="#10B981" /> : <MdToggleOff size={32} color="#94A3B8" />}
                    </button>
                  </td>
                  <td className="text-center">
                    <button
                      onClick={() => toggleSetting(idx, 'sms')}
                      className="btn btn-link p-0 text-decoration-none"
                    >
                      {ch.sms ? <MdToggleOn size={32} color="#10B981" /> : <MdToggleOff size={32} color="#94A3B8" />}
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

export default NotificationSettings;
