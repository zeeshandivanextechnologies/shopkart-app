import React, { useState } from 'react';
import {
  MdAccountBalance,
  MdDownload,
  MdCheckCircle,
  MdSave,
  MdReceipt,
  MdFileDownload,
} from 'react-icons/md';

export const GSTTaxManagement = () => {
  const [gstSummary] = useState({
    totalTaxCollected: '₹4,34,294',
    cgst: '₹2,17,147',
    sgst: '₹2,17,147',
    igst: '₹1,42,800',
    tcsCollected: '₹48,255 (1% TCS under GST)',
    filingCycle: 'GSTR-8 (E-Commerce Operator Monthly Filing)',
    dueDate: '10 Dec 2026',
  });

  const [taxSlabs, setTaxSlabs] = useState([
    { slab: '5% GST Slab', items: 'Packaged Spices, Essential Food items, Footwear < ₹1,000', rate: '5%' },
    { slab: '12% GST Slab', items: 'Apparel > ₹1,000, Processed Foods, Home Utilities', rate: '12%' },
    { slab: '18% GST Slab', items: 'Consumer Electronics, Headphones, Laptops, Personal Care', rate: '18%' },
    { slab: '28% GST Slab', items: 'Luxury Goods, High-End Audio & Automotive Accessories', rate: '28%' },
  ]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleDownloadGSTR8 = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">GST & Tax Compliance (GSTR-8)</h2>
          <p className="text-muted mb-0">Indian GST compliance, 1% TCS deduction from marketplace vendors and tax invoice reconciliation.</p>
        </div>
        <button
          onClick={handleDownloadGSTR8}
          className="btn btn-primary rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdFileDownload size={18} /> Generate GSTR-8 JSON / Excel
        </button>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>GSTR-8 E-Commerce Tax Report generated and ready for direct filing on the GST Portal!</span>
        </div>
      )}

      {/* 4 Tax Metrics */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL OUTPUT GST COLLECTED</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">{gstSummary.totalTaxCollected}</h3>
            <span className="small text-muted mt-1 d-block">Collected from buyer invoices</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">1% TCS DEDUCTED (SEC 52)</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">{gstSummary.tcsCollected.split(' ')[0]}</h3>
            <span className="small text-success fw-semibold mt-1 d-block">1% Tax Collected at Source</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">GSTR-8 FILING STATUS</span>
            <h3 className="fw-bold text-success mt-2 mb-0">Ready to File</h3>
            <span className="small text-danger fw-semibold mt-1 d-block">Due by {gstSummary.dueDate}</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">REGISTERED GSTIN</span>
            <h3 className="fw-bold text-dark mt-2 mb-0" style={{ fontSize: '15px' }}>29AAAAA0000A1Z5</h3>
            <span className="small text-muted mt-1 d-block">Karnataka Regular GSTIN</span>
          </div>
        </div>
      </div>

      {/* Tax Slabs Table */}
      <div className="admin-card p-4">
        <h5 className="fw-bold text-dark mb-1">Catalog GST Tax Slab Mapping</h5>
        <p className="text-muted small mb-4">Harmonised System of Nomenclature (HSN) rates applied at customer checkout.</p>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>GST Slab</th>
                <th>Catalog Categories Included</th>
                <th>Standard Rate</th>
                <th className="text-end">Status</th>
              </tr>
            </thead>
            <tbody>
              {taxSlabs.map((s, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{s.slab}</td>
                  <td className="text-secondary small">{s.items}</td>
                  <td>
                    <span className="badge bg-primary-soft text-primary fw-bold fs-6">{s.rate}</span>
                  </td>
                  <td className="text-end">
                    <span className="badge-pill-soft badge-success-soft">Active Tax Rule</span>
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

export default GSTTaxManagement;
