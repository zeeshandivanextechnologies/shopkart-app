import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MdCheckCircle,
  MdCancel,
  MdHourglassTop,
  MdSearch,
  MdVisibility,
  MdStorefront,
  MdThumbUp,
  MdThumbDown,
} from 'react-icons/md';

export const ProductApproval = () => {
  const [pendingProducts, setPendingProducts] = useState([
    {
      id: 'APR-501',
      title: 'Men Slim Fit Checked Formal Shirt (Navy Blue)',
      sku: 'RYM-SLM-CHK',
      category: 'Fashion',
      seller: 'Zara Elite Fashion Store',
      sellerRating: '4.7 ★',
      price: 1899,
      mrp: 2999,
      stock: 85,
      submittedDate: '21 Nov 2026, 02:40 PM',
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&q=80',
      reason: 'Fresh winter collection arrival',
    },
    {
      id: 'APR-502',
      title: 'Organic Kashmiri Saffron 5g Luxury Wooden Box',
      sku: 'HIM-SAF-5G',
      category: 'Grocery',
      seller: 'Himalayan Organic Spices',
      sellerRating: '4.9 ★',
      price: 1450,
      mrp: 1800,
      stock: 26,
      submittedDate: '21 Nov 2026, 11:15 AM',
      image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=300&q=80',
      reason: 'ISO verified lab tested quality batch',
    },
    {
      id: 'APR-503',
      title: 'Noise ColorFit Ultra 3 Smartwatch (Deep Wine)',
      sku: 'NOI-U3-DW',
      category: 'Electronics',
      seller: 'GadgetZone Verified',
      sellerRating: '4.5 ★',
      price: 2499,
      mrp: 5999,
      stock: 120,
      submittedDate: '20 Nov 2026, 06:10 PM',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80',
      reason: 'Brand authorization certificate uploaded',
    },
  ]);

  const [notification, setNotification] = useState('');

  const handleApprove = (id, title) => {
    setPendingProducts(pendingProducts.filter((p) => p.id !== id));
    setNotification(`✅ "${title}" has been APPROVED! It is now live on the customer mobile app.`);
    setTimeout(() => setNotification(''), 4000);
  };

  const handleReject = (id, title) => {
    const reason = prompt('Please enter the reason for rejecting this product listing:', 'Incomplete description or non-standard image');
    if (reason) {
      setPendingProducts(pendingProducts.filter((p) => p.id !== id));
      setNotification(`⚠️ "${title}" has been REJECTED. Vendor notified with feedback: "${reason}"`);
      setTimeout(() => setNotification(''), 4000);
    }
  };

  return (
    <div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <div className="d-flex align-items-center gap-2">
            <h2 className="fw-bold mb-0 text-dark">Seller Product Approval Queue</h2>
            <span className="badge bg-warning text-dark rounded-pill px-3 py-1 fw-bold">
              {pendingProducts.length} Pending Actions
            </span>
          </div>
          <p className="text-muted mb-0">Review product catalog additions from sellers before they go live on ShopKart mobile app.</p>
        </div>
      </div>

      {notification && (
        <div className="alert alert-success d-flex align-items-center gap-2 rounded-3 mb-4 shadow-sm">
          <MdCheckCircle size={20} /> {notification}
        </div>
      )}

      {/* Pending Items List Cards */}
      <div className="d-flex flex-column gap-3">
        {pendingProducts.length === 0 ? (
          <div className="admin-card p-5 text-center">
            <div className="rounded-circle bg-success-soft text-success d-inline-flex p-3 mb-3">
              <MdCheckCircle size={48} />
            </div>
            <h4 className="fw-bold text-dark">All Caught Up!</h4>
            <p className="text-muted mb-3">There are no pending seller product approval requests at this moment.</p>
            <Link to="/products/all" className="btn btn-primary rounded-3 px-4 fw-semibold" style={{ backgroundColor: '#1E40AF' }}>
              Back to Catalog
            </Link>
          </div>
        ) : (
          pendingProducts.map((p) => (
            <div key={p.id} className="admin-card p-4">
              <div className="row g-3 align-items-center">
                {/* Image */}
                <div className="col-12 col-md-2 text-center">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="img-fluid rounded-3 border object-fit-cover shadow-xs"
                    style={{ maxHeight: '120px', width: '100%' }}
                  />
                </div>

                {/* Info */}
                <div className="col-12 col-md-6">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <span className="badge bg-light text-secondary border">{p.category}</span>
                    <span className="text-muted small">Submitted: {p.submittedDate}</span>
                  </div>
                  <h5 className="fw-bold text-dark mb-1">{p.title}</h5>
                  <div className="text-muted small mb-2">SKU: <strong>{p.sku}</strong> • Stock: <strong>{p.stock} units</strong></div>

                  <div className="d-flex align-items-center gap-2 small text-secondary">
                    <MdStorefront size={16} color="#1E40AF" />
                    <span>Submitted by: <strong>{p.seller}</strong> ({p.sellerRating})</span>
                  </div>
                  <div className="text-muted small mt-1" style={{ fontSize: '11.5px' }}>
                    Seller Note: <em>"{p.reason}"</em>
                  </div>
                </div>

                {/* Price */}
                <div className="col-6 col-md-2 text-md-center">
                  <div className="text-muted small text-uppercase fw-semibold">Listing Price</div>
                  <h4 className="fw-bold text-dark mb-0">₹{p.price.toLocaleString()}</h4>
                  <div className="text-muted text-decoration-line-through small">₹{p.mrp.toLocaleString()}</div>
                </div>

                {/* Actions */}
                <div className="col-6 col-md-2 text-end">
                  <div className="d-flex flex-column gap-2">
                    <button
                      className="btn btn-success d-flex align-items-center justify-content-center gap-1 rounded-3 py-2 fw-bold shadow-xs"
                      onClick={() => handleApprove(p.id, p.title)}
                    >
                      <MdThumbUp size={16} /> Approve & Publish
                    </button>
                    <button
                      className="btn btn-outline-danger d-flex align-items-center justify-content-center gap-1 rounded-3 py-2 fw-semibold"
                      onClick={() => handleReject(p.id, p.title)}
                    >
                      <MdThumbDown size={16} /> Reject with Note
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductApproval;
