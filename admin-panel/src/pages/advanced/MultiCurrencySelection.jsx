import React, { useState } from 'react';
import {
  MdAttachMoney,
  MdCheckCircle,
  MdCurrencyRupee,
} from 'react-icons/md';

export const MultiCurrencySelection = () => {
  const [currencies] = useState([
    { code: 'INR', symbol: '₹', name: 'Indian Rupee', rate: '1.00 (Base)', isBase: true },
    { code: 'USD', symbol: '$', name: 'US Dollar', rate: '86.50 INR', isBase: false },
    { code: 'AED', symbol: 'AED', name: 'UAE Dirham', rate: '23.55 INR', isBase: false },
    { code: 'EUR', symbol: '€', name: 'Euro', rate: '92.10 INR', isBase: false },
    { code: 'GBP', symbol: '£', name: 'British Pound', rate: '110.20 INR', isBase: false },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Multi-Currency & Global Exchange Matrix</h2>
          <p className="text-muted mb-0">Configure international consumer pricing, multi-currency display symbols and conversion rates.</p>
        </div>
      </div>

      {/* Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Currency Code</th>
                <th>Symbol</th>
                <th>Currency Name</th>
                <th>Conversion vs INR Base</th>
                <th className="text-end">Status</th>
              </tr>
            </thead>
            <tbody>
              {currencies.map((c) => (
                <tr key={c.code}>
                  <td className="fw-bold text-primary font-monospace">{c.code}</td>
                  <td className="fs-5 fw-bold text-dark">{c.symbol}</td>
                  <td className="fw-semibold text-dark">{c.name}</td>
                  <td className="fw-bold text-secondary">{c.rate}</td>
                  <td className="text-end">
                    <span className="badge-pill-soft badge-success-soft">
                      {c.isBase ? 'System Base' : 'Active Forex'}
                    </span>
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

export default MultiCurrencySelection;
