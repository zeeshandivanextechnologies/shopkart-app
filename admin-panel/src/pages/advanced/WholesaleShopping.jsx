import React, { useState } from 'react';
import {
  MdBusiness,
  MdCheckCircle,
  MdAttachMoney,
  MdDownload,
} from 'react-icons/md';

export const WholesaleShopping = () => {
  const [b2bBuyers] = useState([
    {
      company: 'TechWorld Retail Chain Pvt Ltd',
      gstin: '29AABCT1234D1Z5',
      contact: 'Rajesh Kulkarni (+91 98220 11223)',
      ordersCount: 14,
      totalSpend: '₹14,80,000',
      tier: 'Tier 1 Wholesale (15% Bulk Margin)',
      status: 'Verified Business',
    },
    {
      company: 'Metro Garments & Boutiques',
      gstin: '27AABCM5678E1Z9',
      contact: 'Sunita Jain (+91 98111 44556)',
      ordersCount: 8,
      totalSpend: '₹6,40,000',
      tier: 'Tier 2 Wholesale (10% Bulk Margin)',
      status: 'Verified Business',
    },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">B2B Wholesale & Bulk Buying Accounts</h2>
          <p className="text-muted mb-0">GST-registered corporate accounts, minimum order quantity (MOQ) slabs and wholesale volume pricing.</p>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL WHOLESALE GMV</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">₹21,20,000</h3>
            <span className="small text-success fw-semibold mt-1 d-block">+31% corporate sales</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">VERIFIED B2B ENTERPRISES</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">128 Businesses</h3>
            <span className="small text-muted mt-1 d-block">With verified GSTIN certificates</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">AVERAGE B2B ORDER VALUE</span>
            <h3 className="fw-bold text-success mt-2 mb-0">₹96,360</h3>
            <span className="small text-muted mt-1 d-block">Bulk case-pack fulfillment</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TAX INVOICE INPUT CREDIT</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">100% ITC Compliant</h3>
            <span className="small text-muted mt-1 d-block">Direct GSTR-1 e-Invoicing</span>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Corporate Buyer</th>
                <th>GSTIN Number</th>
                <th>Key Account Contact</th>
                <th>Bulk Orders</th>
                <th>Total Volume</th>
                <th>Pricing Tier</th>
                <th className="text-end">Account Status</th>
              </tr>
            </thead>
            <tbody>
              {b2bBuyers.map((b, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{b.company}</td>
                  <td className="text-muted small font-monospace">{b.gstin}</td>
                  <td className="text-secondary small">{b.contact}</td>
                  <td className="fw-semibold text-primary">{b.ordersCount} orders</td>
                  <td className="fw-bold text-success">{b.totalSpend}</td>
                  <td>
                    <span className="badge bg-light text-dark border">{b.tier}</span>
                  </td>
                  <td className="text-end">
                    <span className="badge-pill-soft badge-success-soft">{b.status}</span>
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

export default WholesaleShopping;
