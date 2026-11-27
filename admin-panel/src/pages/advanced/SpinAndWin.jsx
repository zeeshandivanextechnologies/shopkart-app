import React, { useState } from 'react';
import {
  MdCasino,
  MdCheckCircle,
  MdEmojiEvents,
  MdSave,
  MdCardGiftcard,
} from 'react-icons/md';

export const SpinAndWin = () => {
  const [prizes, setPrizes] = useState([
    { id: 1, label: '₹100 Off Voucher', probability: '25%', wonToday: 142 },
    { id: 2, label: 'Free Delivery Pass', probability: '30%', wonToday: 210 },
    { id: 3, label: '50 ShopKart Coins', probability: '20%', wonToday: 110 },
    { id: 4, label: 'Flat 20% Off Fashion', probability: '15%', wonToday: 85 },
    { id: 5, label: 'Jackpot ₹500 Wallet Credit', probability: '2%', wonToday: 12 },
    { id: 6, label: 'Better Luck Next Time', probability: '8%', wonToday: 64 },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Gamification: Spin & Win Lucky Wheel</h2>
          <p className="text-muted mb-0">Configure daily in-app spin rewards, win probabilities and promotional voucher drops.</p>
        </div>
      </div>

      {/* Prizes Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Wheel Segment Prize</th>
                <th>Win Probability (%)</th>
                <th>Times Won Today</th>
                <th className="text-end">Status</th>
              </tr>
            </thead>
            <tbody>
              {prizes.map((p) => (
                <tr key={p.id}>
                  <td className="fw-bold text-dark">{p.label}</td>
                  <td className="fw-bold text-primary">{p.probability}</td>
                  <td>{p.wonToday} shoppers</td>
                  <td className="text-end">
                    <span className="badge-pill-soft badge-success-soft">Active Slot</span>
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

export default SpinAndWin;
