import React, { useState } from 'react';
import {
  MdStar,
  MdCheckCircle,
  MdDeleteOutline,
  MdThumbUp,
  MdSearch,
  MdFilterList,
  MdVisibility,
} from 'react-icons/md';

export const ProductReviews = () => {
  const [ratingFilter, setRatingFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const [reviews, setReviews] = useState([
    {
      id: 'REV-901',
      productTitle: 'Sony WH-1000XM5 Wireless Headphones',
      customerName: 'Mohammad Zeeshan',
      rating: 5,
      date: '21 Nov 2026',
      seller: 'Apex Tech Hub',
      comment: 'Exceptional noise cancellation! The audio clarity is pristine and battery lasts over 30 hours easily. Worth every rupee.',
      verifiedPurchase: true,
      status: 'Published',
    },
    {
      id: 'REV-902',
      productTitle: 'Nike Air Max 270 React Running Shoes',
      customerName: 'Rahul Sharma',
      rating: 5,
      date: '20 Nov 2026',
      seller: 'Nike Official Store',
      comment: 'Super light and comfortable for morning 5km runs. Size 9 fits true to standard. Fast delivery by ShopKart!',
      verifiedPurchase: true,
      status: 'Published',
    },
    {
      id: 'REV-903',
      productTitle: 'Boat Airdopes 141 Earbuds',
      customerName: 'Vikram Joshi',
      rating: 2,
      date: '19 Nov 2026',
      seller: 'Boat Lifestyle',
      comment: 'Left earbud has mild connection drops during gym sessions. Case build quality could be improved.',
      verifiedPurchase: true,
      status: 'Published',
    },
    {
      id: 'REV-904',
      productTitle: 'Organic Kashmiri Saffron 5g Luxury Box',
      customerName: 'Sneha Patel',
      rating: 5,
      date: '18 Nov 2026',
      seller: 'Himalayan Organics',
      comment: 'Deep crimson red color and genuine aroma. Made festive kheer and it was aromatic and rich.',
      verifiedPurchase: true,
      status: 'Published',
    },
  ]);

  const handleDeleteReview = (id) => {
    if (window.confirm('Are you sure you want to delete this customer review?')) {
      setReviews(reviews.filter((r) => r.id !== id));
    }
  };

  const filtered = reviews.filter((r) => {
    const matchesSearch =
      r.productTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.comment.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRating = ratingFilter === 'ALL' || r.rating === Number(ratingFilter);
    return matchesSearch && matchesRating;
  });

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Product Reviews & Ratings Moderation</h2>
          <p className="text-muted mb-0">Monitor verified customer feedback, detect spam, and manage platform rating authenticity.</p>
        </div>
      </div>

      {/* Filter Card */}
      <div className="admin-card p-3 mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-6">
            <div className="d-flex align-items-center bg-light rounded-3 px-3 py-2 border">
              <MdSearch size={18} color="#64748B" className="me-2" />
              <input
                type="text"
                className="form-control form-control-sm bg-transparent border-0 p-0 shadow-none"
                placeholder="Search by product, customer name or review text..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-6 col-md-3">
            <select
              className="form-select form-select-sm border rounded-3 py-2"
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
            >
              <option value="ALL">All Star Ratings</option>
              <option value="5">5 Stars Only</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>
          <div className="col-6 col-md-3 text-end text-muted small">
            {filtered.length} Reviews found
          </div>
        </div>
      </div>

      {/* Reviews Cards List */}
      <div className="d-flex flex-column gap-3">
        {filtered.map((r) => (
          <div key={r.id} className="admin-card p-4">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-start gap-2 mb-2">
              <div>
                <h6 className="fw-bold text-dark mb-1">{r.productTitle}</h6>
                <div className="d-flex align-items-center gap-2 small text-muted">
                  <span>Reviewed by: <strong className="text-dark">{r.customerName}</strong></span>
                  <span>•</span>
                  <span>Vendor: <strong>{r.seller}</strong></span>
                  <span>•</span>
                  <span>{r.date}</span>
                  {r.verifiedPurchase && (
                    <span className="badge bg-success-soft text-success">
                      <MdCheckCircle className="me-1" /> Verified Buyer
                    </span>
                  )}
                </div>
              </div>

              {/* Star Rating Badge */}
              <div className="d-flex align-items-center gap-1 bg-warning-soft px-3 py-1 rounded-pill">
                {[...Array(5)].map((_, i) => (
                  <MdStar
                    key={i}
                    size={16}
                    color={i < r.rating ? '#F59E0B' : '#E2E8F0'}
                  />
                ))}
                <span className="fw-bold text-dark small ms-1">{r.rating}.0</span>
              </div>
            </div>

            <p className="text-secondary small leading-relaxed bg-light p-3 rounded-3 border mb-3">
              "{r.comment}"
            </p>

            <div className="d-flex justify-content-between align-items-center">
              <span className="badge bg-primary-soft text-primary">Status: {r.status}</span>
              <button
                className="btn btn-sm btn-outline-danger d-flex align-items-center gap-1 rounded-2 px-3 py-1 fw-semibold"
                onClick={() => handleDeleteReview(r.id)}
              >
                <MdDeleteOutline size={16} /> Remove Review
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductReviews;
