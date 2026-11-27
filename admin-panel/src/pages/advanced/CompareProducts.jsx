import React, { useState } from 'react';
import {
  MdCompare,
  MdSearch,
  MdCheckCircle,
  MdTrendingUp,
} from 'react-icons/md';

export const CompareProducts = () => {
  const [comparisons] = useState([
    {
      group: 'Flagship Headphones Face-Off',
      productA: 'Sony WH-1000XM5 (₹29,990)',
      productB: 'Bose QuietComfort 45 (₹26,900)',
      category: 'Electronics & Audio',
      comparisonsRun: 4890,
      winningProduct: 'Sony WH-1000XM5 (68% conversion)',
    },
    {
      group: 'Pro Running Sneakers Duel',
      productA: 'Nike Air Max 270 (₹9,499)',
      productB: 'Puma Velocity Nitro 2 (₹7,999)',
      category: 'Footwear & Sports',
      comparisonsRun: 3410,
      winningProduct: 'Nike Air Max 270 (59% conversion)',
    },
    {
      group: 'Budget TWS Earbuds Showdown',
      productA: 'Boat Airdopes 441 (₹1,499)',
      productB: 'Noise Buds VS104 (₹1,299)',
      category: 'Electronics',
      comparisonsRun: 8120,
      winningProduct: 'Boat Airdopes 441 (74% conversion)',
    },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Side-by-Side Product Comparison Analytics</h2>
          <p className="text-muted mb-0">Track which products customers compare before purchase and understand feature decision drivers.</p>
        </div>
      </div>

      {/* Comparisons Table */}
      <div className="admin-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Comparison Battleground</th>
                <th>Competitor Product A</th>
                <th>Competitor Product B</th>
                <th>Category</th>
                <th>Customer Comparison Count</th>
                <th className="text-end">Checkout Winner</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((c, idx) => (
                <tr key={idx}>
                  <td className="fw-bold text-dark">{c.group}</td>
                  <td className="text-secondary small">{c.productA}</td>
                  <td className="text-secondary small">{c.productB}</td>
                  <td>
                    <span className="badge bg-light text-dark border">{c.category}</span>
                  </td>
                  <td className="fw-bold text-primary">{c.comparisonsRun.toLocaleString()} times</td>
                  <td className="text-end fw-bold text-success small">{c.winningProduct}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CompareProducts;
