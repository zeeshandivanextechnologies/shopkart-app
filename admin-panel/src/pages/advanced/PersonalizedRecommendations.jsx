import React, { useState } from 'react';
import {
  MdAutoAwesome,
  MdCheckCircle,
  MdSave,
  MdTrendingUp,
} from 'react-icons/md';

export const PersonalizedRecommendations = () => {
  const [modelSettings, setModelSettings] = useState({
    collaborativeFiltering: true,
    frequentlyBoughtTogether: true,
    categoryAffinityMultiplier: '1.5x',
    trendingWeight: '30%',
    recentViewsWeight: '40%',
    repurchaseAlerts: true,
  });

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">AI Personalized Recommendations Engine</h2>
          <p className="text-muted mb-0">Configure collaborative filtering, frequently bought together bundles and customer affinity scoring.</p>
        </div>
      </div>

      {/* Recommendation Engine Cards */}
      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <div className="admin-card p-4">
            <h5 className="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
              <MdAutoAwesome size={22} color="#1E40AF" /> Algorithmic Recommendation Modules
            </h5>
            <p className="text-muted small mb-4">Live machine learning recommendation models active on the mobile app home & product screens.</p>

            <div className="d-flex flex-column gap-3">
              <div className="p-3 bg-light rounded-3 border d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="fw-bold text-dark mb-1">Frequently Bought Together Bundles</h6>
                  <span className="text-muted small">Cross-sells complementary items (e.g., Phone + Screen Protector + Fast Charger)</span>
                </div>
                <span className="badge-pill-soft badge-success-soft">Active (24% Boost)</span>
              </div>

              <div className="p-3 bg-light rounded-3 border d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="fw-bold text-dark mb-1">Affinity Collaborative Filtering</h6>
                  <span className="text-muted small">Recommends products based on what shoppers with similar cart history purchased</span>
                </div>
                <span className="badge-pill-soft badge-success-soft">Active (31% Boost)</span>
              </div>

              <div className="p-3 bg-light rounded-3 border d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="fw-bold text-dark mb-1">Smart Replenishment Nudges</h6>
                  <span className="text-muted small">Predicts grocery & personal care exhaustion cycles and prompts 1-tap reorders</span>
                </div>
                <span className="badge-pill-soft badge-success-soft">Active (18% Boost)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalizedRecommendations;
