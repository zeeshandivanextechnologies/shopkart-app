import React, { useState } from 'react';
import {
  MdSmartToy,
  MdCheckCircle,
  MdChat,
  MdAutoAwesome,
  MdTrendingUp,
} from 'react-icons/md';

export const AIShoppingAssistant = () => {
  const [metrics] = useState({
    conversationsHandled: 18420,
    successfulCheckoutAssists: 4890,
    resolutionRate: '88.4%',
    avgResponseSpeedMs: '420 ms',
  });

  const [recentQueries] = useState([
    { query: '"Suggest best formal black leather shoes under ₹3,000 for office wear"', intent: 'Product Discovery', converted: true },
    { query: '"When will my order ORD-89210 arrive at my home in Bengaluru?"', intent: 'Order Tracking', converted: true },
    { query: '"How do I initiate a doorstep size replacement for my shirt?"', intent: 'Support Resolution', converted: true },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">AI Shopping Assistant & Chat Concierge</h2>
          <p className="text-muted mb-0">Powered by Gemini AI conversational shopping agent helping buyers discover products & resolve queries.</p>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL ASSISTANT SESSIONS</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">18,420 Chats</h3>
            <span className="small text-success fw-semibold mt-1 d-block">+34% user engagement</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">AI ASSISTED SALES (GMV)</span>
            <h3 className="fw-bold text-success mt-2 mb-0">₹42.8 Lakhs</h3>
            <span className="small text-muted mt-1 d-block">4,890 checkout conversions</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">QUERY RESOLUTION RATE</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">88.4%</h3>
            <span className="small text-muted mt-1 d-block">Zero human agent escalation</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">LATENCY PERFORMANCE</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">&lt; 450 ms</h3>
            <span className="small text-muted mt-1 d-block">Powered by Gemini Flash AI</span>
          </div>
        </div>
      </div>

      {/* Queries Table */}
      <div className="admin-card p-4">
        <h5 className="fw-bold text-dark mb-3">Sample Customer AI Shopping Inquiries</h5>
        <div className="d-flex flex-column gap-3">
          {recentQueries.map((q, idx) => (
            <div key={idx} className="p-3 bg-light rounded-3 border d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-semibold text-dark small">{q.query}</div>
                <span className="badge bg-primary-soft text-primary mt-1">{q.intent}</span>
              </div>
              <span className="badge-pill-soft badge-success-soft">✓ Converted to Cart</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIShoppingAssistant;
