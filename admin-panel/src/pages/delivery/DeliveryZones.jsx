import React, { useState } from 'react';
import {
  MdLocationOn,
  MdAdd,
  MdEdit,
  MdCheckCircle,
  MdSave,
  MdPublic,
} from 'react-icons/md';

export const DeliveryZones = () => {
  const [zones, setZones] = useState([
    {
      id: 'ZONE-A',
      name: 'Zone A - Metro Hubs',
      description: 'Major Tier 1 commercial metros with fast air connections and same-day delivery networks.',
      cities: 'Bengaluru, Mumbai, Delhi NCR, Hyderabad, Chennai, Kolkata, Pune',
      avgTransit: '24-36 Hours',
      basePincodes: '12,400+ PINs',
      activeCouriers: 'BlueDart, Delhivery, Shadowfax',
      status: 'Active',
    },
    {
      id: 'ZONE-B',
      name: 'Zone B - Tier 2 Urban Hubs',
      description: 'State capitals and high-growth cities with regional warehouse hubs.',
      cities: 'Ahmedabad, Jaipur, Lucknow, Chandigarh, Surat, Indore, Kochi, Bhopal',
      avgTransit: '48-72 Hours',
      basePincodes: '8,900+ PINs',
      activeCouriers: 'Delhivery, Ecom Express',
      status: 'Active',
    },
    {
      id: 'ZONE-C',
      name: 'Zone C - Regional & Semi-Urban',
      description: 'District headquarters and suburban semi-urban delivery centers.',
      cities: 'Pan-India tier 3 towns and rural postal divisions',
      avgTransit: '3-5 Working Days',
      basePincodes: '6,200+ PINs',
      activeCouriers: 'Delhivery Surface, India Post (Speed Post)',
      status: 'Active',
    },
    {
      id: 'ZONE-D',
      name: 'Zone D - Special & Remote Terrains',
      description: 'Himalayan belts, island territories and special transit routes.',
      cities: 'Jammu & Kashmir, Ladakh, North-East Seven Sisters, Andaman & Nicobar',
      avgTransit: '5-7 Working Days',
      basePincodes: '1,500+ PINs',
      activeCouriers: 'BlueDart Air Dedicated, India Post',
      status: 'Active',
    },
  ]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Delivery Geographic Zones</h2>
          <p className="text-muted mb-0">Configure zonal clustering for PIN code routing, transit SLAs and carrier mapping.</p>
        </div>
        <button
          onClick={handleSave}
          className="btn btn-primary rounded-3 fw-semibold px-4 py-2 d-flex align-items-center gap-2"
          style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
        >
          <MdSave size={18} /> Update Zone Matrix
        </button>
      </div>

      {savedSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>Delivery zones routing table synchronized with checkout calculation engine!</span>
        </div>
      )}

      {/* Zones Grid */}
      <div className="row g-4">
        {zones.map((z) => (
          <div key={z.id} className="col-12 col-lg-6">
            <div className="admin-card p-4 h-100">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div className="d-flex align-items-center gap-2">
                  <div
                    className="rounded-3 bg-primary-soft text-primary d-flex align-items-center justify-content-center fw-bold"
                    style={{ width: '40px', height: '40px', fontSize: '13px' }}
                  >
                    {z.id.split('-')[1]}
                  </div>
                  <div>
                    <h5 className="fw-bold text-dark mb-0">{z.name}</h5>
                    <span className="text-muted small">Transit SLA: <strong>{z.avgTransit}</strong></span>
                  </div>
                </div>
                <span className="badge-pill-soft badge-success-soft">{z.status}</span>
              </div>

              <p className="text-muted small mb-3">{z.description}</p>

              <div className="p-3 bg-light rounded-3 mb-3 border">
                <div className="small fw-semibold text-dark mb-1">Coverage Hubs:</div>
                <div className="text-muted small">{z.cities}</div>
              </div>

              <div className="d-flex justify-content-between align-items-center pt-2 border-top text-muted small">
                <span>PIN Code Coverage: <strong>{z.basePincodes}</strong></span>
                <span>Active Fleets: <strong>{z.activeCouriers.split(',')[0]}</strong></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeliveryZones;
