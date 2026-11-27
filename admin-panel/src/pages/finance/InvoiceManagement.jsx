import React, { useState } from 'react';
import {
  MdReceipt,
  MdSearch,
  MdDownload,
  MdVisibility,
  MdCheckCircle,
  MdEmail,
  MdPrint,
} from 'react-icons/md';

export const InvoiceManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const [invoices, setInvoices] = useState([
    {
      invoiceNo: 'INV-2026-901',
      orderId: 'ORD-89210',
      customer: 'Mohammad Zeeshan',
      seller: 'Apex Tech Hub',
      amount: '₹14,999',
      taxAmount: '₹2,288',
      date: '21 Nov 2026',
      status: 'Paid',
    },
    {
      invoiceNo: 'INV-2026-902',
      orderId: 'ORD-89209',
      customer: 'Rahul Sharma',
      seller: 'Zara Elite Fashion Hub',
      amount: '₹3,450',
      taxAmount: '₹369',
      date: '21 Nov 2026',
      status: 'Paid',
    },
    {
      invoiceNo: 'INV-2026-903',
      orderId: 'ORD-89208',
      customer: 'Priya Verma',
      seller: 'Puma Sports Outlet',
      amount: '₹2,899',
      taxAmount: '₹260',
      date: '20 Nov 2026',
      status: 'Paid',
    },
    {
      invoiceNo: 'INV-2026-904',
      orderId: 'ORD-89207',
      customer: 'Aman Gupta',
      seller: 'Boat Lifestyle Store',
      amount: '₹1,299',
      taxAmount: '₹198',
      date: '20 Nov 2026',
      status: 'Paid',
    },
  ]);

  const [previewInvoice, setPreviewInvoice] = useState(null);

  const filtered = invoices.filter(
    (inv) =>
      inv.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.seller.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Automated GST Tax Invoices</h2>
          <p className="text-muted mb-0">Download, print and inspect customer tax invoices generated across all marketplace orders.</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="admin-card p-3 mb-4">
        <div className="input-group">
          <span className="input-group-text bg-light border-end-0">
            <MdSearch size={19} color="#64748B" />
          </span>
          <input
            type="text"
            className="form-control border-start-0 shadow-none ps-0"
            placeholder="Search by Invoice Number, Order ID, Customer or Vendor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Invoices Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Invoice No</th>
                <th>Order Reference</th>
                <th>Customer Name</th>
                <th>Merchant Store</th>
                <th>Total Bill</th>
                <th>GST Component</th>
                <th>Issued Date</th>
                <th>Status</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => (
                <tr key={inv.invoiceNo}>
                  <td className="fw-bold text-primary font-monospace">{inv.invoiceNo}</td>
                  <td>
                    <span className="badge bg-light text-dark border">{inv.orderId}</span>
                  </td>
                  <td className="fw-semibold text-dark">{inv.customer}</td>
                  <td className="text-secondary small">{inv.seller}</td>
                  <td className="fw-bold text-dark">{inv.amount}</td>
                  <td className="text-muted small">{inv.taxAmount}</td>
                  <td className="text-muted small">{inv.date}</td>
                  <td>
                    <span className="badge-pill-soft badge-success-soft">{inv.status}</span>
                  </td>
                  <td className="text-end">
                    <div className="d-flex justify-content-end gap-1">
                      <button
                        className="btn btn-sm btn-light border p-1 rounded-2"
                        title="Inspect Tax Invoice"
                        onClick={() => setPreviewInvoice(inv)}
                      >
                        <MdVisibility size={16} color="#1E40AF" />
                      </button>
                      <button className="btn btn-sm btn-light border p-1 rounded-2" title="Download PDF">
                        <MdDownload size={16} color="#10B981" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Modal Preview */}
      {previewInvoice && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(3px)' }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
              <div className="modal-header text-white p-3" style={{ background: 'linear-gradient(135deg, #1E40AF, #3B82F6)' }}>
                <h5 className="modal-title fw-bold">Tax Invoice: {previewInvoice.invoiceNo}</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setPreviewInvoice(null)} />
              </div>
              <div className="modal-body p-4">
                <div className="d-flex justify-content-between align-items-start border-bottom pb-3 mb-3">
                  <div>
                    <h5 className="fw-bold text-primary mb-1">ShopKart Marketplace Pvt Ltd</h5>
                    <div className="text-muted small">GSTIN: 29AAAAA0000A1Z5</div>
                    <div className="text-muted small">Electronics City, Bengaluru, KA - 560100</div>
                  </div>
                  <div className="text-end">
                    <h6 className="fw-bold text-dark mb-0">{previewInvoice.invoiceNo}</h6>
                    <div className="text-muted small">Order: {previewInvoice.orderId}</div>
                    <div className="text-muted small">Date: {previewInvoice.date}</div>
                  </div>
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-6">
                    <span className="text-muted small d-block">Billed To (Customer):</span>
                    <strong className="text-dark">{previewInvoice.customer}</strong>
                    <div className="text-muted small">Consumer B2C Purchase</div>
                  </div>
                  <div className="col-6 text-end">
                    <span className="text-muted small d-block">Sold By (Seller):</span>
                    <strong className="text-dark">{previewInvoice.seller}</strong>
                    <div className="text-muted small">Verified Marketplace Partner</div>
                  </div>
                </div>

                <div className="p-3 bg-light rounded-3 d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <div className="fw-bold text-dark">Invoice Total (Inclusive of Taxes)</div>
                    <div className="text-muted small">Includes GST & Doorstep Logistics Fee</div>
                  </div>
                  <h4 className="fw-bold text-success mb-0">{previewInvoice.amount}</h4>
                </div>
              </div>
              <div className="modal-footer bg-light p-3">
                <button type="button" className="btn btn-outline-secondary rounded-3" onClick={() => setPreviewInvoice(null)}>
                  Close
                </button>
                <button type="button" className="btn btn-primary rounded-3 fw-bold d-flex align-items-center gap-1" style={{ backgroundColor: '#1E40AF' }}>
                  <MdPrint size={16} /> Print Tax Invoice
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceManagement;
