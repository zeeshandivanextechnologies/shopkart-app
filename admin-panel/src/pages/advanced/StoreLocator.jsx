import React, { useState } from 'react';
import {
  MdLocationOn,
  MdStore,
  MdPhone,
  MdAccessTime,
  MdAdd,
  MdDeleteOutline,
} from 'react-icons/md';

export const StoreLocator = () => {
  const [stores, setStores] = useState([
    {
      id: 'STR-01',
      name: 'ShopKart Experience Center - Indiranagar',
      address: '100ft Road, HAL 2nd Stage, Indiranagar',
      city: 'Bengaluru, Karnataka - 560038',
      phone: '+91 80 4123 4567',
      timing: '10:00 AM - 09:30 PM (Mon-Sun)',
      type: 'Flagship Experience Store',
      status: 'Open Now',
    },
    {
      id: 'STR-02',
      name: 'ShopKart Hub & Pickup Point - Bandra West',
      address: 'Linking Road, Near National College, Bandra West',
      city: 'Mumbai, Maharashtra - 400050',
      phone: '+91 22 2640 8899',
      timing: '10:00 AM - 10:00 PM (Daily)',
      type: 'Pickup & Trial Lounge',
      status: 'Open Now',
    },
    {
      id: 'STR-03',
      name: 'ShopKart Tech Store - Connaught Place',
      address: 'Block B, Inner Circle, Connaught Place',
      city: 'New Delhi - 110001',
      phone: '+91 11 2341 5566',
      timing: '10:30 AM - 09:00 PM',
      type: 'Experience Store',
      status: 'Open Now',
    },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Physical Store Locator & Click-and-Collect Hubs</h2>
          <p className="text-muted mb-0">Manage offline experience store addresses, phone numbers, operating hours and pickup points.</p>
        </div>
      </div>

      {/* Stores Grid */}
      <div className="row g-4">
        {stores.map((s) => (
          <div key={s.id} className="col-12 col-lg-4">
            <div className="admin-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span className="badge bg-primary-soft text-primary rounded-pill px-2 py-1">
                    {s.type}
                  </span>
                  <span className="badge-pill-soft badge-success-soft">{s.status}</span>
                </div>

                <h5 className="fw-bold text-dark mt-2 mb-2">{s.name}</h5>
                <p className="text-muted small mb-2 d-flex align-items-start gap-1">
                  <MdLocationOn size={16} color="#64748B" className="flex-shrink-0 mt-1" />
                  <span>{s.address}, {s.city}</span>
                </p>

                <div className="d-flex align-items-center gap-2 small text-secondary mb-1">
                  <MdPhone size={14} color="#1E40AF" /> {s.phone}
                </div>
                <div className="d-flex align-items-center gap-2 small text-muted">
                  <MdAccessTime size={14} /> {s.timing}
                </div>
              </div>

              <div className="pt-3 border-top mt-3 text-end text-muted small">
                Hub ID: <strong>{s.id}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoreLocator;
