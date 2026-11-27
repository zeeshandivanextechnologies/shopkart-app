import React, { useState } from 'react';
import {
  MdPayment,
  MdDownload,
  MdCreditCard,
  MdCheckCircle,
} from 'react-icons/md';

export const PaymentReports = () => {
  const [gatewayVolume] = useState([
    { method: 'UPI (GPay, PhonePe, Paytm, CRED)', share: '64.2%', totalVolume: '₹30,97,964', transactionsCount: '2,466', mdrFeeIncurred: '₹0 (Zero MDR)' },
    { method: 'Credit & Debit Cards (Visa, Mastercard, RuPay)', share: '21.5%', totalVolume: '₹10,37,480', transactionsCount: '826', mdrFeeIncurred: '₹19,712' },
    { method: 'Cash on Delivery (COD)', share: '9.8%', totalVolume: '₹4,72,898', transactionsCount: '376', mdrFeeIncurred: '₹13,160 COD Fees' },
    { method: 'ShopKart Wallet Store Credit', share: '4.5%', totalVolume: '₹2,17,148', transactionsCount: '174', mdrFeeIncurred: '₹0 (Internal)' },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Payment Methods & Gateway Volume Reports</h2>
          <p className="text-muted mb-0">Breakdown of gross consumer spend by UPI, credit cards, COD and wallet store credits.</p>
        </div>
        <button className="btn btn-sm btn-primary rounded-3 d-flex align-items-center gap-1 fw-semibold" style={{ backgroundColor: '#1E40AF' }}>
          <MdDownload size={16} /> Export Gateway Reports
        </button>
      </div>

      {/* Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Payment Rail / Gateway</th>
                <th>Total Processed Volume</th>
                <th>Transactions Count</th>
                <th>Market Share (%)</th>
                <th className="text-end">MDR Processing Cost</th>
              </tr>
            </thead>
            <tbody>
              {gatewayVolume.map((g, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{g.method}</td>
                  <td className="fw-bold text-success">{g.totalVolume}</td>
                  <td className="fw-semibold text-primary">{g.transactionsCount} txns</td>
                  <td className="fw-bold text-dark">{g.share}</td>
                  <td className="text-end text-muted small">{g.mdrFeeIncurred}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PaymentReports;
