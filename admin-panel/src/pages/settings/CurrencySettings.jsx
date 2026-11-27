import React, { useState } from 'react';
import {
  MdAttachMoney,
  MdCheckCircle,
  MdSave,
  MdCurrencyRupee,
} from 'react-icons/md';

export const CurrencySettings = () => {
  const [currencies, setCurrencies] = useState([
    {
      code: 'INR',
      symbol: '₹',
      name: 'Indian Rupee',
      exchangeRate: '1.00 (Base)',
      isBase: true,
      status: 'Active',
    },
    {
      code: 'USD',
      symbol: '$',
      name: 'United States Dollar',
      exchangeRate: '86.50 INR',
      isBase: false,
      status: 'Active',
    },
    {
      code: 'AED',
      symbol: 'AED',
      name: 'UAE Dirham',
      exchangeRate: '23.55 INR',
      isBase: false,
      status: 'Active',
    },
    {
      code: 'EUR',
      symbol: '€',
      name: 'Euro',
      exchangeRate: '92.10 INR',
      isBase: false,
      status: 'Active',
    },
  ]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Currency & Conversion Rate Settings</h2>
          <p className="text-muted mb-0">Indian Rupee (INR ₹) base currency and foreign exchange conversions for international orders.</p>
        </div>
        <button
          onClick={handleSave}
          className="btn btn-primary rounded-3 fw-semibold px-4 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdSave size={18} /> Update Currency Rates
        </button>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Real-time foreign exchange currency rates saved across checkout!</span>
        </div>
      )}

      {/* Currencies Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Currency Code</th>
                <th>Currency Symbol</th>
                <th>Currency Name</th>
                <th>Exchange Rate</th>
                <th>Base Currency</th>
                <th className="text-end">Status</th>
              </tr>
            </thead>
            <tbody>
              {currencies.map((c) => (
                <tr key={c.code}>
                  <td className="fw-bold text-primary font-monospace">{c.code}</td>
                  <td className="fs-5 fw-bold text-dark">{c.symbol}</td>
                  <td className="fw-semibold text-dark">{c.name}</td>
                  <td className="fw-bold text-secondary">{c.exchangeRate}</td>
                  <td>
                    {c.isBase ? (
                      <span className="badge bg-success text-white rounded-pill px-2">System Base Currency</span>
                    ) : (
                      <span className="text-muted small">Forex Rate</span>
                    )}
                  </td>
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

export default CurrencySettings;
