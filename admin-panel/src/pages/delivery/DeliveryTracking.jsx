import React, { useState } from 'react';
import {
  MdLocationOn,
  MdSearch,
  MdLocalShipping,
  MdCheckCircle,
  MdDirectionsBike,
  MdPhone,
  MdPerson,
  MdRefresh,
} from 'react-icons/md';

export const DeliveryTracking = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState('ORD-89209');

  const liveShipments = [
    {
      orderId: 'ORD-89209',
      awb: 'BLR-981240182',
      customer: 'Rahul Sharma',
      phone: '+91 98111 22334',
      destCity: 'Mumbai, Maharashtra',
      carrier: 'BlueDart Express Core',
      status: 'Out for Delivery',
      rider: 'Ramesh Sawant (+91 98200 44556)',
      eta: 'Today by 4:30 PM',
      currentLocation: 'Bandra West Local Hub, Mumbai',
      timeline: [
        { time: '11:45 AM, Today', title: 'Out for Delivery', desc: 'Package with delivery executive Ramesh Sawant' },
        { time: '08:15 AM, Today', title: 'Arrived at Delivery Facility', desc: 'Bandra West Sorting Hub, Mumbai' },
        { time: '09:20 PM, Yesterday', title: 'In Transit', desc: 'Dispatched from Mumbai Central Air Cargo Hub' },
        { time: '02:30 PM, Yesterday', title: 'Picked Up by Courier', desc: 'Picked from Zara Elite Fashion Hub Warehouse' },
      ],
    },
    {
      orderId: 'ORD-89210',
      awb: 'DEL-441209841',
      customer: 'Mohammad Zeeshan',
      phone: '+91 97410 88990',
      destCity: 'Bengaluru, Karnataka',
      carrier: 'ShopKart HyperLocal Fleet',
      status: 'Rider En Route',
      rider: 'Kiran G (+91 97410 33445)',
      eta: 'In 25 Mins (2.4 Km away)',
      currentLocation: 'Near Koramangala Sony Signal, Bengaluru',
      timeline: [
        { time: '02:10 PM, Today', title: 'Rider En Route', desc: 'Live GPS Ping: Speed 34 km/h' },
        { time: '01:50 PM, Today', title: 'Package Collected', desc: 'Collected from Apex Tech Store Warehouse' },
      ],
    },
  ];

  const activeShipment = liveShipments.find((s) => s.orderId === selectedOrder) || liveShipments[0];

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Live Delivery GPS Tracking</h2>
          <p className="text-muted mb-0">Real-time parcel journey, courier telemetry pings and rider status.</p>
        </div>
        <button className="btn btn-outline-primary rounded-3 d-flex align-items-center gap-1 fw-semibold">
          <MdRefresh size={18} /> Refresh GPS Telemetry
        </button>
      </div>

      <div className="row g-4">
        {/* Left Column: Shipment Selector */}
        <div className="col-12 col-lg-5">
          <div className="admin-card p-3 mb-3">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <MdSearch size={18} color="#64748B" />
              </span>
              <input
                type="text"
                className="form-control border-start-0 shadow-none ps-0"
                placeholder="Search AWB or Order ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="d-flex flex-column gap-3">
            {liveShipments.map((ship) => (
              <div
                key={ship.orderId}
                className={`admin-card p-3 cursor-pointer border ${
                  selectedOrder === ship.orderId ? 'border-primary shadow-sm' : ''
                }`}
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedOrder(ship.orderId)}
              >
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <span className="fw-bold text-primary">{ship.orderId}</span>
                    <div className="text-muted small" style={{ fontSize: '11px' }}>AWB: {ship.awb}</div>
                  </div>
                  <span className="badge-pill-soft badge-primary-soft small">{ship.status}</span>
                </div>
                <div className="fw-semibold text-dark small">{ship.customer}</div>
                <div className="text-muted small">{ship.destCity}</div>
                <div className="d-flex justify-content-between align-items-center pt-2 mt-2 border-top">
                  <span className="badge bg-light text-secondary border small">{ship.carrier}</span>
                  <span className="text-success small fw-bold">{ship.eta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Live Telemetry & Tracking Map Simulation */}
        <div className="col-12 col-lg-7">
          <div className="admin-card p-4 mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h5 className="fw-bold text-dark mb-0">Active Telemetry: {activeShipment.orderId}</h5>
                <span className="text-muted small">Air Waybill: <strong>{activeShipment.awb}</strong></span>
              </div>
              <span className="badge bg-success-soft text-success px-3 py-2 rounded-pill fw-bold">
                {activeShipment.status}
              </span>
            </div>

            {/* Simulated Live GPS Map View */}
            <div
              className="rounded-4 p-4 text-white position-relative mb-4 overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)',
                minHeight: '190px',
              }}
            >
              <div className="position-relative" style={{ zIndex: 2 }}>
                <span className="badge bg-warning text-dark px-2 py-1 rounded-pill mb-2">
                  ● LIVE SATELLITE TELEMETRY
                </span>
                <h4 className="fw-bold mb-1">{activeShipment.currentLocation}</h4>
                <p className="text-white-50 small mb-3">Estimated Drop-off: {activeShipment.eta}</p>
                <div className="d-flex align-items-center gap-2 small">
                  <div className="rounded-circle bg-success" style={{ width: '10px', height: '10px' }} />
                  <span>Courier: <strong>{activeShipment.rider}</strong></span>
                </div>
              </div>
            </div>

            {/* Tracking Journey Timeline */}
            <h6 className="fw-bold text-dark mb-3">Transit Journey Checkpoints</h6>
            <div className="d-flex flex-column gap-3">
              {activeShipment.timeline.map((item, idx) => (
                <div key={idx} className="d-flex gap-3 position-relative">
                  <div className="d-flex flex-column align-items-center">
                    <div
                      className={`rounded-circle d-flex align-items-center justify-content-center text-white ${
                        idx === 0 ? 'bg-primary' : 'bg-secondary'
                      }`}
                      style={{ width: '24px', height: '24px', fontSize: '11px' }}
                    >
                      {idx + 1}
                    </div>
                    {idx < activeShipment.timeline.length - 1 && (
                      <div className="bg-light border" style={{ width: '2px', height: '40px' }} />
                    )}
                  </div>
                  <div>
                    <div className="fw-bold text-dark small">{item.title}</div>
                    <div className="text-muted small" style={{ fontSize: '12px' }}>{item.desc}</div>
                    <span className="text-secondary small" style={{ fontSize: '11px' }}>{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryTracking;
