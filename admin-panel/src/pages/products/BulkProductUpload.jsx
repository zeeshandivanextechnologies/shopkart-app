import React, { useState } from 'react';
import {
  MdCloudUpload,
  MdDownload,
  MdCheckCircle,
  MdInsertDriveFile,
  MdWarning,
} from 'react-icons/md';

export const BulkProductUpload = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
      alert('Please choose an Excel (.xlsx) or CSV file first');
      return;
    }
    setUploading(true);
    setUploadStatus(null);

    setTimeout(() => {
      setUploading(false);
      setUploadStatus({
        success: true,
        totalParsed: 45,
        imported: 43,
        errors: 2,
        fileName: selectedFile.name,
      });
      setSelectedFile(null);
    }, 1500);
  };

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Bulk Product CSV & Excel Upload</h2>
          <p className="text-muted mb-0">Upload thousands of marketplace product listings and variants in seconds via batch files.</p>
        </div>
        <button className="btn btn-outline-primary d-flex align-items-center gap-2 rounded-3 px-3 py-2 fw-semibold">
          <MdDownload size={18} /> Download CSV Template
        </button>
      </div>

      <div className="row g-4">
        {/* Upload Box */}
        <div className="col-12 col-lg-7">
          <div className="admin-card p-4">
            <h5 className="fw-bold text-dark mb-3">Upload Product Catalog File</h5>

            <div
              className="rounded-4 border border-2 border-dashed p-5 text-center bg-light mb-3"
              style={{ borderColor: '#CBD5E1' }}
            >
              <MdCloudUpload size={54} color="#1E40AF" className="mb-3" />
              <h5 className="fw-bold text-dark mb-1">
                {selectedFile ? selectedFile.name : 'Drag and drop your spreadsheet here'}
              </h5>
              <p className="text-muted small mb-3">
                Supports .CSV, .XLSX, and .XLS files (up to 25 MB or 5,000 SKUs per upload)
              </p>

              <label className="btn btn-primary rounded-3 px-4 py-2 fw-bold cursor-pointer" style={{ backgroundColor: '#1E40AF' }}>
                Browse File
                <input
                  type="file"
                  accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                  className="d-none"
                  onChange={handleFileChange}
                />
              </label>
            </div>

            {selectedFile && (
              <div className="p-3 bg-light rounded-3 border d-flex align-items-center justify-content-between mb-3">
                <div className="d-flex align-items-center gap-2">
                  <MdInsertDriveFile size={24} color="#1E40AF" />
                  <div>
                    <div className="fw-semibold text-dark small">{selectedFile.name}</div>
                    <div className="text-muted" style={{ fontSize: '11px' }}>
                      {(selectedFile.size / 1024).toFixed(1)} KB
                    </div>
                  </div>
                </div>
                <button
                  className="btn btn-primary rounded-3 px-4 py-2 fw-bold"
                  style={{ backgroundColor: '#1E40AF' }}
                  onClick={handleUpload}
                  disabled={uploading}
                >
                  {uploading ? 'Processing Batch...' : 'Start Import ➔'}
                </button>
              </div>
            )}

            {uploadStatus && (
              <div className="alert alert-success rounded-3 p-3 mt-3">
                <div className="d-flex align-items-center gap-2 fw-bold mb-1">
                  <MdCheckCircle size={20} /> Batch Import Processed Successfully!
                </div>
                <div className="small">
                  • <strong>{uploadStatus.imported}</strong> products successfully parsed and inserted into PostgreSQL.
                </div>
                <div className="small text-danger">
                  • <strong>{uploadStatus.errors}</strong> rows skipped due to invalid SKU barcode format.
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Instructions Card */}
        <div className="col-12 col-lg-5">
          <div className="admin-card p-4">
            <h5 className="fw-bold text-dark mb-3">Formatting Guidelines</h5>
            <ol className="list-group list-group-numbered list-group-flush small">
              <li className="list-group-item px-0 text-secondary">
                Do not alter the header column names in the official CSV template.
              </li>
              <li className="list-group-item px-0 text-secondary">
                <strong>SKU</strong> values must be globally unique across all sellers.
              </li>
              <li className="list-group-item px-0 text-secondary">
                <strong>Selling Price</strong> cannot be higher than the <strong>MRP</strong>.
              </li>
              <li className="list-group-item px-0 text-secondary">
                Image URLs must be direct public links (Unsplash, AWS S3, Cloudinary).
              </li>
              <li className="list-group-item px-0 text-secondary">
                Variants should share the identical <strong>Parent SKU</strong>.
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkProductUpload;
