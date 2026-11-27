import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  MdArrowBack,
  MdShoppingCart,
  MdCheckCircle,
  MdLocalShipping,
  MdVisibility,
} from 'react-icons/md';

export const CustomerOrders = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const customerOrders = [
    {
      id: 'ORD-89210',
      product: 'Sony WH-1000XM5 Wireless Headphones (Silver)',
      seller: 'Apex Tech Hub',
      amount: '₹29,990',
      status: 'Delivered',
      date: '21 Nov 2026',
      itemsCount: 1,
    },
    {
      id: 'ORD-89140',
      product: 'Nike Air Max 270 React Running Shoes',
      seller: 'Nike Official Store',
      amount: '₹9,499',
      status: 'Delivered',
      date: '02 Nov 2026',
      itemsCount: 1,
    },
    {
      id: 'ORD-88910',
      product: 'Boat Airdopes 141 & Fast Charger Bundle',
      seller: 'Boat Lifestyle',
      amount: '₹1,899',
      status: 'Delivered',
      date: '14 Oct 2026',
      itemsCount: 2,
    },
    {
      id: 'ORD-88450',
      product: 'Men Slim Fit Checked Formal Shirt (Navy)',
      seller: 'Zara Elite Fashion',
      amount: '₹1,899',
      status: 'Delivered',
      date: '28 Sep 2026',
      itemsCount: 1,
    },
  ];

  return (
    <div>
      <div className="d-flex align-items-center gap-3 mb-4">
        <button
          className="btn btn-light border rounded-3 p-2 d-flex align-items-center justify-content-center"
          onClick={() => navigate(-1)}
        >
          <MdArrowBack size={20} />
        </button>
        <div>
          <div className="d-flex align-items-center gap-2">
            <h2 className="fw-bold mb-0 text-dark">Customer Order History</h2>
            <span className="badge bg-primary text-white rounded-pill">{id || 'CUST-1001'}</span>
          </div>
          <p className="text-muted mb-0">Showing all lifetime orders placed by this customer across platform sellers.</p>
        </div>
      </div>

      <div className="admin-card p-4">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID & Date</th>
                <th>Purchased Product</th>
                <th>Merchant</th>
                <th>Order Total</th>
                <th>Items</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {customerOrders.map((ord) => (
                <tr key={ord.id}>
                  <td>
                    <div className="fw-bold text-primary">{ord.id}</div>
                    <div className="text-muted small">{ord.date}</div>
                  </td>
                  <td className="fw-semibold text-dark">{ord.product}</td>
                  <td className="text-secondary small">{ord.seller}</td>
                  <td className="fw-bold text-dark">{ord.amount}</td>
                  <td>{ord.itemsCount}</td>
                  <td>
                    <span className="badge-pill-soft badge-success-soft">{ord.status}</span>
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

export default CustomerOrders;
