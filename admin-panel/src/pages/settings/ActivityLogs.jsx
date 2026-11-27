import React, { useState } from 'react';
import {
  MdHistory,
  MdSearch,
  MdFilterList,
  MdDownload,
  MdSecurity,
  MdPerson,
} from 'react-icons/md';

export const ActivityLogs = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const [logs] = useState([
    {
      id: 'LOG-88901',
      adminUser: 'Boss (Super Admin)',
      action: 'Seller Approved: Apex Tech Hub (SLR-801)',
      module: 'Seller Management',
      ipAddress: '103.21.144.12 (Bengaluru, IN)',
      timestamp: '21 Nov 2026, 03:15 PM',
      status: 'Success',
    },
    {
      id: 'LOG-88902',
      adminUser: 'Vikas Sharma (Staff)',
      action: 'Updated Product Stock: Sony Headphones (+42 units)',
      module: 'Catalog Stock',
      ipAddress: '49.207.210.45 (Mumbai, IN)',
      timestamp: '21 Nov 2026, 02:40 PM',
      status: 'Success',
    },
    {
      id: 'LOG-88903',
      adminUser: 'Pooja Verma (Staff)',
      action: 'Assigned Courier: ORD-89215 to BlueDart Air',
      module: 'Delivery Logistics',
      ipAddress: '122.161.88.90 (Delhi, IN)',
      timestamp: '21 Nov 2026, 01:25 PM',
      status: 'Success',
    },
    {
      id: 'LOG-88904',
      adminUser: 'Boss (Super Admin)',
      action: 'Disbursed Seller Payout: ₹4,29,200 (UTR Generated)',
      module: 'Finance Settlements',
      ipAddress: '103.21.144.12 (Bengaluru, IN)',
      timestamp: '20 Nov 2026, 05:45 PM',
      status: 'Success',
    },
    {
      id: 'LOG-88905',
      adminUser: 'Unknown / System Firewall',
      action: 'Failed Login Attempt: 3 wrong passwords entered',
      module: 'Auth Security',
      ipAddress: '194.26.29.110 (Flagged IP)',
      timestamp: '20 Nov 2026, 04:10 AM',
      status: 'Blocked',
    },
  ]);

  const filtered = logs.filter(
    (l) =>
      l.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.adminUser.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.module.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.ipAddress.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">System Security & Staff Activity Audit Logs</h2>
          <p className="text-muted mb-0">Immutable audit trail of administrator actions, stock updates, financial releases and security alerts.</p>
        </div>
        <button className="btn btn-outline-primary rounded-3 d-flex align-items-center gap-1 fw-semibold">
          <MdDownload size={16} /> Export Audit Log CSV
        </button>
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
            placeholder="Search audit trail by administrator, event action, module or IP address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Logs Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Audit ID</th>
                <th>Staff / Admin</th>
                <th>Action Executed</th>
                <th>Target Module</th>
                <th>Source IP Address</th>
                <th>Timestamp</th>
                <th className="text-end">Result</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((log) => (
                <tr key={log.id}>
                  <td className="fw-bold text-primary font-monospace">{log.id}</td>
                  <td>
                    <div className="fw-semibold text-dark">{log.adminUser}</div>
                  </td>
                  <td>
                    <div className="text-dark small fw-semibold">{log.action}</div>
                  </td>
                  <td>
                    <span className="badge bg-light text-secondary border">{log.module}</span>
                  </td>
                  <td className="text-muted small font-monospace">{log.ipAddress}</td>
                  <td className="text-muted small">{log.timestamp}</td>
                  <td className="text-end">
                    <span
                      className={`badge-pill-soft ${
                        log.status === 'Success' ? 'badge-success-soft' : 'badge-danger-soft'
                      }`}
                    >
                      {log.status}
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

export default ActivityLogs;
