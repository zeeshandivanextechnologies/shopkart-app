import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  MdArrowBack,
  MdStar,
  MdDeleteOutline,
  MdCheckCircle,
} from 'react-icons/md';

export const CustomerReviews = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const reviews = [
    {
      id: 'REV-901',
      productTitle: 'Sony WH-1000XM5 Wireless Headphones',
      rating: 5,
      date: '21 Nov 2026',
      seller: 'Apex Tech Hub',
      comment: 'Exceptional noise cancellation! The audio clarity is pristine and battery lasts over 30 hours easily. Worth every rupee.',
    },
    {
      id: 'REV-902',
      productTitle: 'Nike Air Max 270 React Running Shoes',
      rating: 5,
      date: '20 Nov 2026',
      seller: 'Nike Official Store',
      comment: 'Super light and comfortable for morning 5km runs. Size 9 fits true to standard. Fast delivery by ShopKart!',
    },
    {
      id: 'REV-908',
      productTitle: 'Boat Airdopes 141 & Fast Charger Bundle',
      rating: 4,
      date: '16 Oct 2026',
      seller: 'Boat Lifestyle',
      comment: 'Decent sound quality for the price tag. Bass is punchy.',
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
            <h2 className="fw-bold mb-0 text-dark">Customer Reviews Log</h2>
            <span className="badge bg-primary text-white rounded-pill">{id || 'CUST-1001'}</span>
          </div>
          <p className="text-muted mb-0">Inspect all product ratings and written feedback submitted by this customer.</p>
        </div>
      </div>

      <div className="d-flex flex-column gap-3">
        {reviews.map((r) => (
          <div key={r.id} className="admin-card p-4">
            <div className="d-flex justify-content-between align-items-start mb-2">
              <div>
                <h6 className="fw-bold text-dark mb-1">{r.productTitle}</h6>
                <div className="text-muted small">Merchant: <strong>{r.seller}</strong> • {r.date}</div>
              </div>
              <div className="d-flex align-items-center gap-1 bg-warning-soft px-3 py-1 rounded-pill">
                {[...Array(5)].map((_, i) => (
                  <MdStar
                    key={i}
                    size={15}
                    color={i < r.rating ? '#F59E0B' : '#E2E8F0'}
                  />
                ))}
                <span className="fw-bold text-dark small ms-1">{r.rating}.0</span>
              </div>
            </div>

            <p className="bg-light p-3 rounded-3 text-secondary small border mb-0">
              "{r.comment}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerReviews;
