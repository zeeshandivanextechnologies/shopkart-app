import React, { useState } from 'react';
import {
  MdCardGiftcard,
  MdAdd,
  MdCheckCircle,
  MdSearch,
  MdDeleteOutline,
} from 'react-icons/md';

export const GiftCards = () => {
  const [cards, setCards] = useState([
    {
      id: 'GC-101',
      title: 'ShopKart Festive Celebration Card',
      denominations: '₹500, ₹1,000, ₹2,000, ₹5,000',
      activePurchased: 1420,
      totalRedeemed: '₹18,45,000',
      expiry: '1 Year from Issuance',
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500&q=80',
    },
    {
      id: 'GC-102',
      title: 'Birthday & Anniversary Surprise E-Gift',
      denominations: '₹1,000, ₹2,500, ₹5,000',
      activePurchased: 890,
      totalRedeemed: '₹12,10,000',
      expiry: '1 Year from Issuance',
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=500&q=80',
    },
    {
      id: 'GC-103',
      title: 'Corporate Rewards & Employee Perk Card',
      denominations: '₹2,000, ₹5,000, ₹10,000',
      activePurchased: 340,
      totalRedeemed: '₹24,50,000',
      expiry: '1 Year from Issuance',
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1526178613552-2b45c6c302f0?w=500&q=80',
    },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Digital Gift Cards & E-Vouchers</h2>
          <p className="text-muted mb-0">Manage digital gift card designs, custom denominations and checkout redemption balances.</p>
        </div>
      </div>

      {/* Grid */}
      <div className="row g-4">
        {cards.map((c) => (
          <div key={c.id} className="col-12 col-md-4">
            <div className="admin-card overflow-hidden h-100 d-flex flex-column justify-content-between">
              <div className="position-relative" style={{ height: '160px' }}>
                <img src={c.image} alt={c.title} className="w-100 h-100" style={{ objectFit: 'cover' }} />
                <span className="position-absolute top-0 end-0 m-2 badge-pill-soft badge-success-soft">
                  {c.status}
                </span>
              </div>

              <div className="p-3 d-flex flex-column justify-content-between flex-grow-1">
                <div>
                  <h6 className="fw-bold text-dark mb-1">{c.title}</h6>
                  <div className="text-muted small mb-2">Options: {c.denominations}</div>
                  <div className="p-2 bg-light rounded-2 border text-muted small mb-3">
                    Redeemed to date: <strong className="text-success">{c.totalRedeemed}</strong>
                  </div>
                </div>

                <div className="pt-2 border-top text-muted small">
                  Purchased: <strong>{c.activePurchased} Cards</strong>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GiftCards;
