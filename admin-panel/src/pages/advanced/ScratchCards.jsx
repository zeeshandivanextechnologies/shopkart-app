import React, { useState } from 'react';
import {
  MdRedeem,
  MdCheckCircle,
  MdAttachMoney,
  MdConfirmationNumber,
} from 'react-icons/md';

export const ScratchCards = () => {
  const [cards] = useState([
    {
      id: 'SC-01',
      event: 'Post-Checkout Reward Card (Orders > ₹499)',
      maxReward: 'Up to ₹200 Cashback',
      unlockedToday: 340,
      claimedCount: 312,
      status: 'Active',
    },
    {
      id: 'SC-02',
      event: 'First Order Welcome Surprise Card',
      maxReward: 'Flat ₹100 Off Next Order',
      unlockedToday: 180,
      claimedCount: 165,
      status: 'Active',
    },
    {
      id: 'SC-03',
      event: 'Weekend Festive Mystery Scratch Box',
      maxReward: 'Up to 500 ShopKart Coins',
      unlockedToday: 520,
      claimedCount: 490,
      status: 'Active',
    },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Mystery Scratch Cards & Surprise Rewards</h2>
          <p className="text-muted mb-0">Post-purchase gamified scratch card rewards, instant cashback credits and mystery drops.</p>
        </div>
      </div>

      {/* Cards Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Scratch Card Campaign</th>
                <th>Potential Reward Value</th>
                <th>Unlocked Today</th>
                <th>Successfully Claimed</th>
                <th className="text-end">Status</th>
              </tr>
            </thead>
            <tbody>
              {cards.map((c) => (
                <tr key={c.id}>
                  <td className="fw-bold text-dark">{c.event}</td>
                  <td className="fw-bold text-success">{c.maxReward}</td>
                  <td className="fw-semibold text-primary">{c.unlockedToday} cards</td>
                  <td>{c.claimedCount} claimed</td>
                  <td className="text-end">
                    <span className="badge-pill-soft badge-success-soft">{c.status}</span>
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

export default ScratchCards;
