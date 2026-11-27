import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MdLocalShipping,
  MdAdd,
  MdSearch,
  MdCheckCircle,
  MdHourglassTop,
  MdBlock,
  MdVisibility,
  MdPhone,
  MdLocationOn,
  MdStar,
  MdDirectionsBike,
  MdTwoWheeler,
  MdAssignmentTurnedIn,
} from 'react-icons/md';

export const AllDeliveryPartners = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const [partners, setPartners] = useState([
    {
      id: 'DLV-401',
      name: 'BlueDart Express Core',
      type: '3PL Integrated Logistics',
      contactPerson: 'Suresh Raina',
      phone: '+91 98220 11223',
      city: 'Pan India (Tier 1 & Tier 2)',
      activeRiders: 1240,
      activeDeliveries: 420,
      deliveredTotal: '1,42,800',
      rating: 4.8,
      status: 'Active',
      avgTime: '24-48 Hours',
    },
    {
      id: 'DLV-402',
      name: 'Delhivery Surface & Air',
      type: '3PL National Courier',
      contactPerson: 'Amitabh Sen',
      phone: '+91 98111 88776',
      city: 'Pan India (28,000+ PINs)',
      activeRiders: 2100,
      activeDeliveries: 680,
      deliveredTotal: '2,90,500',
      rating: 4.7,
      status: 'Active',
      avgTime: '24-72 Hours',
    },
    {
      id: 'DLV-403',
      name: 'ShopKart HyperLocal Fleet - BLR',
      type: 'In-House Rider Fleet',
      contactPerson: 'Kiran Gowda',
      phone: '+91 97410 33445',
      city: 'Bengaluru Metro Hub',
      activeRiders: 45,
      activeDeliveries: 38,
      deliveredTotal: '14,200',
      rating: 4.9,
      status: 'Active',
      avgTime: '45-90 Mins',
    },
    {
      id: 'DLV-404',
      name: 'Shadowfax Quick Delivery',
      type: 'On-Demand Bike Courier',
      contactPerson: 'Farhan Zaidi',
      phone: '+91 99881 22334',
      city: 'Delhi NCR, Mumbai, Pune',
      activeRiders: 320,
      activeDeliveries: 95,
      deliveredTotal: '58,400',
      rating: 4.6,
      status: 'Active',
      avgTime: '2-4 Hours',
    },
    {
      id: 'DLV-405',
      name: 'Ecom Express Logistics',
      type: 'E-Commerce Dedicated',
      contactPerson: 'Deepak Tyagi',
      phone: '+91 98711 44556',
      city: 'Northern & Central Hubs',
      activeRiders: 540,
      activeDeliveries: 110,
      deliveredTotal: '88,900',
      rating: 4.4,
      status: 'Under Maintenance',
      avgTime: '48-72 Hours',
    },
  ]);

  const filtered = partners.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">All Delivery Partners & 3PL Fleets</h2>
          <p className="text-muted mb-0">Manage nationwide courier aggregators, in-house hyper-local riders and SLA performance.</p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/delivery/add" className="btn btn-primary rounded-3 fw-semibold px-3 py-2 d-flex align-items-center gap-2">
            <MdAdd size={20} /> Add Delivery Partner
          </Link>
        </div>
      </div>

      {/* Top 4 Metrics */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">INTEGRATED COURIER PARTNERS</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">5 Active Carriers</h3>
            <span className="small text-success fw-semibold mt-1 d-block">99.4% API uptime</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">LIVE IN-TRANSIT ORDERS</span>
            <h3 className="fw-bold text-primary mt-2 mb-0">1,343 Parcels</h3>
            <Link to="/delivery/tracking" className="small text-primary fw-semibold mt-1 d-block text-decoration-none">
              Live GPS Tracking ➔
            </Link>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">ACTIVE RIDERS ON ROAD</span>
            <h3 className="fw-bold text-success mt-2 mb-0">4,245 Couriers</h3>
            <span className="small text-muted mt-1 d-block">Across Pan-India networks</span>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="stat-card">
            <span className="text-muted small fw-bold">TOTAL DELIVERED TO DATE</span>
            <h3 className="fw-bold text-dark mt-2 mb-0">5.94 Lakhs</h3>
            <span className="small text-muted mt-1 d-block">Average 4.8★ delivery rating</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="admin-card p-3 mb-4">
        <div className="row g-2 align-items-center">
          <div className="col-12 col-md-6 col-lg-7">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <MdSearch size={19} color="#64748B" />
              </span>
              <input
                type="text"
                className="form-control border-start-0 shadow-none ps-0"
                placeholder="Search by partner name, ID, type or coverage city..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-12 col-sm-6 col-md-3 col-lg-3">
            <select
              className="form-select shadow-none"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Partner Status</option>
              <option value="Active">Active Carrier</option>
              <option value="Under Maintenance">Under Maintenance</option>
            </select>
          </div>
          <div className="col-12 col-sm-6 col-md-3 col-lg-2 text-end">
            <span className="text-muted small fw-semibold">
              Showing <strong>{filtered.length}</strong> partners
            </span>
          </div>
        </div>
      </div>

      {/* Partners Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Partner / Courier Fleet</th>
                <th>Type / Model</th>
                <th>Contact & Node</th>
                <th>Coverage Region</th>
                <th>Active Runs</th>
                <th>SLA Speed</th>
                <th>Rating</th>
                <th>Status</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className="rounded-3 d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0"
                        style={{ width: '40px', height: '40px', backgroundColor: '#1E40AF', fontSize: '13px' }}
                      >
                        <MdLocalShipping size={20} />
                      </div>
                      <div>
                        <div className="fw-bold text-dark">{p.name}</div>
                        <span className="text-muted small" style={{ fontSize: '11px' }}>ID: {p.id}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge bg-light text-dark border">{p.type}</span>
                  </td>
                  <td>
                    <div className="fw-semibold text-dark">{p.contactPerson}</div>
                    <span className="text-muted small">{p.phone}</span>
                  </td>
                  <td>
                    <span className="text-secondary small d-flex align-items-center gap-1">
                      <MdLocationOn size={14} color="#64748B" /> {p.city}
                    </span>
                  </td>
                  <td>
                    <span className="fw-bold text-primary">{p.activeDeliveries}</span>
                    <span className="text-muted small"> in transit</span>
                  </td>
                  <td className="fw-semibold text-dark">{p.avgTime}</td>
                  <td>
                    <div className="d-flex align-items-center gap-1 text-warning fw-bold small">
                      <MdStar size={16} /> {p.rating}
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge-pill-soft ${
                        p.status === 'Active' ? 'badge-success-soft' : 'badge-warning-soft'
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="text-end">
                    <div className="d-flex justify-content-end gap-1">
                      <button
                        className="btn btn-sm btn-outline-primary rounded-2 px-2 py-1"
                        onClick={() => navigate('/delivery/assign')}
                        title="Assign Orders"
                      >
                        Assign
                      </button>
                      <button
                        className="btn btn-sm btn-light border rounded-2 px-2 py-1"
                        onClick={() => navigate('/delivery/tracking')}
                        title="Live GPS Tracking"
                      >
                        Track
                      </button>
                    </div>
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

export default AllDeliveryPartners;
