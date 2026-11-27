import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  MdCheckCircle,
  MdCancel,
  MdHourglassTop,
  MdArrowBack,
  MdVisibility,
  MdDownload,
  MdVerified,
  MdDescription,
  MdStorefront,
} from 'react-icons/md';

export const SellerKYC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [kycDocs, setKycDocs] = useState([
    {
      id: 1,
      title: 'GST Registration Certificate (Form GST REG-06)',
      docNumber: '29AAAAA0000A1Z5',
      status: 'Verified',
      uploadedDate: '12 Jan 2026',
      fileType: 'PDF Document (1.4 MB)',
    },
    {
      id: 2,
      title: 'Company / Business PAN Card Copy',
      docNumber: 'AAAAA0000A',
      status: 'Verified',
      uploadedDate: '12 Jan 2026',
      fileType: 'JPG Image (850 KB)',
    },
    {
      id: 3,
      title: 'Cancelled Cheque / Bank Account Proof',
      docNumber: 'HDFC Bank - A/C Ending in 2144',
      status: 'Verified',
      uploadedDate: '12 Jan 2026',
      fileType: 'PNG Image (620 KB)',
    },
    {
      id: 4,
      title: 'Warehouse Electricity Bill / Commercial Lease Deed',
      docNumber: 'BESCOM-9812450',
      status: 'Verified',
      uploadedDate: '13 Jan 2026',
      fileType: 'PDF Document (2.1 MB)',
    },
  ]);

  const [auditStatus, setAuditStatus] = useState('Approved');
  const [remarks, setRemarks] = useState('All government documents verified successfully with NSDL and GST portal.');

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="btn btn-sm btn-light border rounded-pill px-3 py-1 mb-2 d-inline-flex align-items-center gap-1"
          >
            <MdArrowBack size={16} /> Back to Seller
          </button>
          <div className="d-flex align-items-center gap-2">
            <h2 className="fw-bold mb-0 text-dark">Seller KYC Compliance & Documents</h2>
            <span className="badge bg-success-soft text-success px-2 py-1 rounded-pill">
              <MdVerified size={14} className="me-1" /> {auditStatus}
            </span>
          </div>
          <p className="text-muted mb-0 small mt-1">
            Vendor Reference: <strong>{id || 'SLR-801'}</strong> • Apex Tech Hub
          </p>
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-success rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-1">
            <MdCheckCircle size={18} /> Mark KYC Approved
          </button>
          <button className="btn btn-outline-danger rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-1">
            <MdCancel size={18} /> Reject Documents
          </button>
        </div>
      </div>

      {/* Verification Documents List */}
      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <div className="admin-card p-4 mb-4">
            <h5 className="fw-bold text-dark mb-1">Submitted Legal Documents</h5>
            <p className="text-muted small mb-4">Download or inspect uploaded files for GST, PAN and bank validity.</p>

            <div className="d-flex flex-column gap-3">
              {kycDocs.map((doc) => (
                <div key={doc.id} className="p-3 bg-light rounded-3 border d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
                  <div className="d-flex align-items-start gap-3">
                    <div
                      className="rounded-3 bg-white border p-2 text-primary d-flex align-items-center justify-content-center"
                      style={{ width: '48px', height: '48px' }}
                    >
                      <MdDescription size={26} color="#1E40AF" />
                    </div>
                    <div>
                      <h6 className="fw-bold text-dark mb-1">{doc.title}</h6>
                      <div className="text-muted small" style={{ fontSize: '12px' }}>
                        Doc Reference: <strong>{doc.docNumber}</strong> • {doc.fileType}
                      </div>
                      <div className="text-muted small mt-1">Uploaded: {doc.uploadedDate}</div>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-2">
                    <span className="badge-pill-soft badge-success-soft me-2">
                      {doc.status}
                    </span>
                    <button className="btn btn-sm btn-outline-secondary rounded-2 px-2 py-1" title="View Document">
                      <MdVisibility size={16} /> Inspect
                    </button>
                    <button className="btn btn-sm btn-primary rounded-2 px-2 py-1" title="Download">
                      <MdDownload size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Audit Notes & Compliance */}
        <div className="col-12 col-lg-4">
          <div className="admin-card p-4 mb-4">
            <h5 className="fw-bold text-dark mb-3">Super Admin KYC Audit</h5>

            <div className="mb-3">
              <label className="form-label small fw-semibold text-secondary">Compliance Decision</label>
              <select
                className="form-select shadow-none"
                value={auditStatus}
                onChange={(e) => setAuditStatus(e.target.value)}
              >
                <option value="Approved">Verified & Approved</option>
                <option value="Pending">Documents Under Review</option>
                <option value="Rejected">Rejected - Clarification Needed</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold text-secondary">Audit Remarks / Feedback</label>
              <textarea
                className="form-control"
                rows="4"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Add audit reasons or notes visible to the seller..."
              />
            </div>

            <button className="btn btn-primary w-100 py-2 rounded-3 fw-bold" style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}>
              Save Audit Record
            </button>
          </div>

          <div className="admin-card p-4">
            <h6 className="fw-bold text-dark mb-2">Automated Identity API Checks</h6>
            <div className="d-flex flex-column gap-2 small">
              <div className="d-flex justify-content-between align-items-center py-1 border-bottom">
                <span>GSTIN Active Status</span>
                <span className="text-success fw-bold">✓ Active (Regular)</span>
              </div>
              <div className="d-flex justify-content-between align-items-center py-1 border-bottom">
                <span>NSDL PAN Match</span>
                <span className="text-success fw-bold">✓ 100% Name Match</span>
              </div>
              <div className="d-flex justify-content-between align-items-center py-1">
                <span>Penny Drop Bank Check</span>
                <span className="text-success fw-bold">✓ Account Validated</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerKYC;
