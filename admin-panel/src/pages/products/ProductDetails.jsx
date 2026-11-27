import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  MdArrowBack,
  MdEdit,
  MdCheckCircle,
  MdStar,
  MdLocalShipping,
  MdStorefront,
  MdLayers,
  MdDeleteOutline,
  MdInventory,
} from 'react-icons/md';

export const ProductDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const product = {
    id: id || 'PRD-101',
    title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones (Silver)',
    sku: 'SNY-WH-1000XM5-SLV',
    category: 'Electronics & Audio',
    brand: 'Sony India Pvt Ltd',
    seller: 'Apex Tech Hub (Verified Silver Merchant)',
    sellerRating: '4.8 ★',
    price: 29990,
    mrp: 34990,
    discount: '14% OFF',
    stock: 42,
    rating: 4.8,
    reviewsCount: 148,
    status: 'Approved',
    description:
      'The Sony WH-1000XM5 headphones rewrite the rules for distraction-free listening. Two processors control 8 microphones for unprecedented noise cancellation and exceptional call quality. Newly developed driver delivers unmatched high-res audio.',
    features: [
      'Two processors and 8 microphones for industry-leading ANC',
      'Up to 30-hour battery life with quick charging (3 min charge = 3 hours playback)',
      'Ultra-comfortable, lightweight design with soft fit leather',
      'Crystal clear hands-free calling with 4 beamforming microphones',
    ],
    variants: [
      { name: 'Platinum Silver', sku: 'SNY-WH-1000XM5-SLV', stock: 24, price: '₹29,990' },
      { name: 'Midnight Black', sku: 'SNY-WH-1000XM5-BLK', stock: 12, price: '₹29,990' },
      { name: 'Smoky White Edition', sku: 'SNY-WH-1000XM5-WHT', stock: 6, price: '₹30,990' },
    ],
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
  };

  return (
    <div>
      {/* Top Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div className="d-flex align-items-center gap-3">
          <button
            className="btn btn-light border rounded-3 p-2 d-flex align-items-center justify-content-center"
            onClick={() => navigate(-1)}
          >
            <MdArrowBack size={20} />
          </button>
          <div>
            <div className="d-flex align-items-center gap-2">
              <h2 className="fw-bold mb-0 text-dark">Product Inspection</h2>
              <span className="badge bg-success-soft text-success rounded-pill px-2 py-1">
                {product.status} (Live)
              </span>
            </div>
            <p className="text-muted mb-0">ID: {product.id} • SKU: {product.sku}</p>
          </div>
        </div>
        <div className="d-flex gap-2">
          <Link to={`/products/variants/${product.id}`} className="btn btn-outline-primary rounded-3 px-3 fw-semibold">
            <MdLayers className="me-1" /> View All Variants
          </Link>
          <Link to={`/products/edit/${product.id}`} className="btn btn-primary rounded-3 px-3 fw-semibold" style={{ backgroundColor: '#1E40AF' }}>
            <MdEdit className="me-1" /> Edit Product
          </Link>
        </div>
      </div>

      <div className="row g-4">
        {/* Left Column: Image & Seller Info */}
        <div className="col-12 col-lg-5">
          <div className="admin-card p-4 mb-4 text-center">
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid rounded-4 object-fit-cover shadow-sm mb-3"
              style={{ maxHeight: '320px', width: '100%' }}
            />
            <div className="d-flex justify-content-center gap-2">
              <span className="badge bg-primary-soft text-primary px-3 py-2 rounded-pill fw-semibold">
                Category: {product.category}
              </span>
              <span className="badge bg-warning-soft text-warning px-3 py-2 rounded-pill fw-bold">
                <MdStar className="me-1" /> {product.rating} ({product.reviewsCount} Reviews)
              </span>
            </div>
          </div>

          {/* Seller / Vendor Box */}
          <div className="admin-card p-4 mb-4">
            <h6 className="fw-bold text-dark text-uppercase small mb-3">Merchant / Vendor Details</h6>
            <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3 border">
              <div
                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold"
                style={{ width: '44px', height: '44px' }}
              >
                <MdStorefront size={22} />
              </div>
              <div>
                <h6 className="fw-bold text-dark mb-0">{product.seller}</h6>
                <div className="text-muted small">Merchant Rating: <strong className="text-warning">{product.sellerRating}</strong></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Title, Pricing, Specs, Variants */}
        <div className="col-12 col-lg-7">
          <div className="admin-card p-4 mb-4">
            <span className="badge bg-light text-secondary border mb-2">{product.brand}</span>
            <h3 className="fw-bold text-dark mb-2">{product.title}</h3>

            {/* Price Box */}
            <div className="d-flex align-items-baseline gap-3 my-3 p-3 bg-light rounded-3 border">
              <h2 className="fw-bold text-primary mb-0">₹{product.price.toLocaleString()}</h2>
              <span className="text-muted text-decoration-line-through fs-5">₹{product.mrp.toLocaleString()}</span>
              <span className="badge bg-success-soft text-success px-2 py-1 fw-bold">{product.discount}</span>
              <span className="ms-auto fw-bold text-dark">
                Inventory: <span className="text-success">{product.stock} units left</span>
              </span>
            </div>

            <h6 className="fw-bold text-dark mt-4 mb-2">Description</h6>
            <p className="text-secondary leading-relaxed small mb-4">{product.description}</p>

            <h6 className="fw-bold text-dark mb-2">Key Highlights & Specifications</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
              {product.features.map((feat, idx) => (
                <li key={idx} className="d-flex align-items-start gap-2 small text-secondary">
                  <MdCheckCircle size={18} color="#10B981" className="flex-shrink-0 mt-1" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {/* Attached Variants */}
            <h6 className="fw-bold text-dark mb-2">Live SKU Variants ({product.variants.length})</h6>
            <div className="table-responsive border rounded-3 overflow-hidden">
              <table className="admin-table mb-0">
                <thead>
                  <tr>
                    <th>Variant Name</th>
                    <th>SKU</th>
                    <th>Stock</th>
                    <th className="text-end">Listing Price</th>
                  </tr>
                </thead>
                <tbody>
                  {product.variants.map((v, i) => (
                    <tr key={i}>
                      <td className="fw-semibold text-dark">{v.name}</td>
                      <td className="text-muted small">{v.sku}</td>
                      <td><span className="fw-bold text-success">{v.stock} pcs</span></td>
                      <td className="text-end fw-bold text-dark">{v.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
