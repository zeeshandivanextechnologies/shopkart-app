import React, { useState } from 'react';
import {
  MdLiveTv,
  MdAdd,
  MdCheckCircle,
  MdVideocam,
  MdVisibility,
} from 'react-icons/md';

export const LiveShopping = () => {
  const [streams, setStreams] = useState([
    {
      id: 'LIV-01',
      title: 'Winter Fashion Drop: Styling Boots & Trench Coats Live',
      host: 'Sneha Roy (Celebrity Fashion Stylist)',
      viewersCount: 4890,
      productsTagged: 8,
      salesGenerated: '₹3,42,000',
      status: 'Live Now',
      scheduledTime: 'Started at 05:30 PM',
    },
    {
      id: 'LIV-02',
      title: 'Flagship Audio Unboxing & Bass Test Special',
      host: 'Tech Guru Mohit & Sony Reps',
      viewersCount: 0,
      productsTagged: 5,
      salesGenerated: '₹0',
      status: 'Scheduled',
      scheduledTime: 'Tomorrow, 07:00 PM',
    },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Live Video Shopping & Influencer Broadcasts</h2>
          <p className="text-muted mb-0">Schedule live commerce streams, tag in-stream buyable products and monitor real-time viewers.</p>
        </div>
      </div>

      {/* Streams Grid */}
      <div className="row g-4">
        {streams.map((st) => (
          <div key={st.id} className="col-12 col-lg-6">
            <div className="admin-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span className={`badge px-3 py-1 rounded-pill fw-bold ${
                    st.status === 'Live Now' ? 'bg-danger text-white' : 'bg-warning text-dark'
                  }`}>
                    {st.status === 'Live Now' && '● '} {st.status}
                  </span>
                  <span className="text-muted small">{st.scheduledTime}</span>
                </div>

                <h5 className="fw-bold text-dark mt-2 mb-1">{st.title}</h5>
                <div className="text-muted small mb-3">Host: <strong className="text-dark">{st.host}</strong></div>

                <div className="row g-2 mb-3">
                  <div className="col-4">
                    <div className="p-2 bg-light rounded-2 border text-center">
                      <div className="small text-muted" style={{ fontSize: '11px' }}>VIEWERS</div>
                      <div className="fw-bold text-danger">{st.viewersCount.toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="p-2 bg-light rounded-2 border text-center">
                      <div className="small text-muted" style={{ fontSize: '11px' }}>TAGGED SKUS</div>
                      <div className="fw-bold text-primary">{st.productsTagged} Items</div>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="p-2 bg-light rounded-2 border text-center">
                      <div className="small text-muted" style={{ fontSize: '11px' }}>LIVE SALES</div>
                      <div className="fw-bold text-success">{st.salesGenerated}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-top d-flex justify-content-between align-items-center text-muted small">
                <span>Stream ID: <strong>{st.id}</strong></span>
                <button className="btn btn-sm btn-outline-primary rounded-2 px-3">
                  Broadcast Console
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveShopping;
