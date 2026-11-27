import React, { useState } from 'react';
import {
  MdHistory,
  MdVisibility,
  MdTrendingUp,
  MdShoppingCart,
} from 'react-icons/md';

export const RecentlyViewed = () => {
  const [recentInsights] = useState([
    {
      product: 'Sony WH-1000XM5 Wireless Headphones',
      category: 'Electronics',
      impressionsToday: 14890,
      uniqueShoppers: 8420,
      cartAddRate: '18.4%',
      avgTimeOnPage: '2m 45s',
    },
    {
      product: 'Nike Air Max 270 React Running Shoes',
      category: 'Footwear',
      impressionsToday: 11240,
      uniqueShoppers: 6890,
      cartAddRate: '15.2%',
      avgTimeOnPage: '2m 10s',
    },
    {
      product: 'Boat Airdopes 441 TWS Earbuds',
      category: 'Audio',
      impressionsToday: 24500,
      uniqueShoppers: 16400,
      cartAddRate: '24.8%',
      avgTimeOnPage: '1m 50s',
    },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Recently Viewed Products & Browsing History</h2>
          <p className="text-muted mb-0">Track real-time shopper browsing intent, time spent on catalog items and add-to-cart conversions.</p>
        </div>
      </div>

      {/* Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product Item</th>
                <th>Category</th>
                <th>Views Today</th>
                <th>Unique Shoppers</th>
                <th>Add-to-Cart Conversion</th>
                <th className="text-end">Avg Browsing Duration</th>
              </tr>
            </thead>
            <tbody>
              {recentInsights.map((r, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{r.product}</td>
                  <td>
                    <span className="badge bg-light text-dark border">{r.category}</span>
                  </td>
                  <td className="fw-bold text-primary">{r.impressionsToday.toLocaleString()} views</td>
                  <td>{r.uniqueShoppers.toLocaleString()} users</td>
                  <td className="fw-bold text-success">{r.cartAddRate}</td>
                  <td className="text-end text-muted small">{r.avgTimeOnPage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RecentlyViewed;
