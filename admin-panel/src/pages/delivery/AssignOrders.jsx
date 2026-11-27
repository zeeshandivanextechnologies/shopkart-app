import React, { useState } from 'react';
import {
  MdAssignmentTurnedIn,
  MdLocalShipping,
  MdSearch,
  MdCheckCircle,
  MdPerson,
  MdStorefront,
  MdSchedule,
  MdDirectionsBike,
} from 'react-icons/md';

export const AssignOrders = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [carrierFilter, setCarrierFilter] = useState('ALL');

  const [ordersToAssign, setOrdersToAssign] = useState([
    {
      id: 'ORD-89215',
      customer: 'Siddharth Roy',
      phone: '+91 98450 12345',
      deliveryAddress: 'Flat 402, Green Glen Layout, Bellandur, Bengaluru - 560103',
      seller: 'Apex Tech Hub',
      itemsCount: '1 Item (Sony Headphones)',
      weight: '0.8 Kg',
      orderType: 'Standard Air',
      assignedCarrier: '',
    },
    {
      id: 'ORD-89216',
      customer: 'Pooja Bhatt',
      phone: '+91 97112 44556',
      deliveryAddress: 'Tower B-14, DLF Phase 5, Gurugram, Haryana - 122009',
      seller: 'Zara Elite Fashion Hub',
      itemsCount: '3 Items (Casual Tops)',
      weight: '1.2 Kg',
      orderType: 'Express Surface',
      assignedCarrier: '',
    },
    {
      id: 'ORD-89217',
      customer: 'Arun Kumar',
      phone: '+91 99001 77889',
      deliveryAddress: '32/B, Anna Nagar West, Chennai, Tamil Nadu - 600040',
      seller: 'Puma Sports Outlet',
      itemsCount: '2 Pairs (Running Shoes)',
      weight: '2.4 Kg',
      orderType: 'Standard Surface',
      assignedCarrier: '',
    },
    {
      id: 'ORD-89218',
      customer: 'Neha Singhal',
      phone: '+91 98110 99887',
      deliveryAddress: 'Flat 101, Indiranagar 100ft Road, Bengaluru - 560038',
      seller: 'Bella Organic Cosmetics',
      itemsCount: '4 Items (Skincare Serum)',
      weight: '0.5 Kg',
      orderType: 'HyperLocal Express (90 Mins)',
      assignedCarrier: 'ShopKart HyperLocal Fleet - BLR',
    },
  ]);

  const [carriers] = useState([
    'BlueDart Express Core',
    'Delhivery Surface & Air',
    'ShopKart HyperLocal Fleet - BLR',
    'Shadowfax Quick Delivery',
  ]);

  const [successMessage, setSuccessMessage] = useState('');

  const handleSelectCarrier = (orderId, carrierName) => {
    setOrdersToAssign(
      ordersToAssign.map((ord) => (ord.id === orderId ? { ...ord, assignedCarrier: carrierName } : ord))
    );
  };

  const handleDispatch = (orderId) => {
    const target = ordersToAssign.find((o) => o.id === orderId);
    if (!target.assignedCarrier) {
      alert('Please select a delivery carrier first!');
      return;
    }
    setOrdersToAssign(ordersToAssign.filter((o) => o.id !== orderId));
    setSuccessMessage(`Order ${orderId} assigned to ${target.assignedCarrier} and AWB generated!`);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const filtered = ordersToAssign.filter((ord) => {
    return (
      ord.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ord.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ord.deliveryAddress.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Assign Orders to Couriers</h2>
          <p className="text-muted mb-0">Route verified seller orders to optimal 3PL carriers or in-house hyper-local riders.</p>
        </div>
        <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold">
          {ordersToAssign.length} Orders Awaiting Dispatch
        </span>
      </div>

      {successMessage && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} color="#10B981" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="admin-card p-3 mb-4">
        <div className="row g-2 align-items-center">
          <div className="col-12 col-md-8">
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0">
                <MdSearch size={19} color="#64748B" />
              </span>
              <input
                type="text"
                className="form-control border-start-0 shadow-none ps-0"
                placeholder="Search orders to assign by Order ID, Customer name or PIN code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-12 col-md-4 text-md-end">
            <span className="text-muted small fw-semibold">
              Pending Allocation: <strong>{filtered.length}</strong> orders
            </span>
          </div>
        </div>
      </div>

      {/* Orders List to Assign */}
      {filtered.length === 0 ? (
        <div className="admin-card p-5 text-center">
          <div
            className="rounded-circle bg-success-soft text-success d-inline-flex align-items-center justify-content-center mb-3"
            style={{ width: '64px', height: '64px' }}
          >
            <MdCheckCircle size={36} />
          </div>
          <h5 className="fw-bold text-dark">All Dispatches Allocated!</h5>
          <p className="text-muted small">No pending orders awaiting carrier assignment.</p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {filtered.map((ord) => (
            <div key={ord.id} className="admin-card p-4">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-2 pb-3 border-bottom mb-3">
                <div>
                  <div className="d-flex align-items-center gap-2">
                    <span className="fw-bold text-primary fs-6">{ord.id}</span>
                    <span className="badge bg-light text-dark border">{ord.orderType}</span>
                    <span className="badge bg-primary-soft text-primary">{ord.weight}</span>
                  </div>
                  <div className="text-muted small mt-1">
                    Pickup: <strong>{ord.seller}</strong> • Items: {ord.itemsCount}
                  </div>
                </div>

                <div className="text-md-end">
                  <span className="badge bg-warning-soft text-warning fw-bold px-3 py-1">
                    Ready For Dispatch
                  </span>
                </div>
              </div>

              <div className="row g-3 align-items-center">
                <div className="col-12 col-lg-7">
                  <div className="small text-secondary mb-1">
                    Customer: <strong className="text-dark">{ord.customer}</strong> ({ord.phone})
                  </div>
                  <div className="small text-muted">{ord.deliveryAddress}</div>
                </div>

                <div className="col-12 col-lg-5">
                  <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center gap-2">
                    <select
                      className="form-select form-select-sm"
                      value={ord.assignedCarrier}
                      onChange={(e) => handleSelectCarrier(ord.id, e.target.value)}
                    >
                      <option value="">-- Choose Courier Partner --</option>
                      {carriers.map((c, i) => (
                        <option key={i} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={() => handleDispatch(ord.id)}
                      className="btn btn-sm btn-primary rounded-2 px-3 py-2 fw-semibold text-nowrap"
                      style={{ backgroundColor: '#1E40AF', borderColor: '#1E40AF' }}
                    >
                      Generate AWB & Assign
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AssignOrders;
