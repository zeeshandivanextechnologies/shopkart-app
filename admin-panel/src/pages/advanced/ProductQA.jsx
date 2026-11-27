import React, { useState } from 'react';
import {
  MdQuestionAnswer,
  MdCheckCircle,
  MdSend,
  MdStorefront,
} from 'react-icons/md';

export const ProductQA = () => {
  const [qaList, setQaList] = useState([
    {
      id: 'QA-801',
      product: 'Sony WH-1000XM5 Headphones',
      question: 'Does this model support simultaneous connection with two Bluetooth devices (Laptop + Phone)?',
      askedBy: 'Arun K (Verified Buyer)',
      answer: 'Yes! It features multi-point Bluetooth pairing, allowing seamless switching between your laptop and mobile.',
      answeredBy: 'Apex Tech Hub (Official Seller)',
      status: 'Approved',
    },
    {
      id: 'QA-802',
      product: 'Nike Air Max 270 React Shoes',
      question: 'Should I order true-to-size or one size larger for broad feet?',
      askedBy: 'Mohit S',
      answer: 'For wider feet, we recommend ordering half a size larger for maximum comfort during running.',
      answeredBy: 'Nike Official Store (Seller)',
      status: 'Approved',
    },
    {
      id: 'QA-803',
      product: 'Organic Kashmiri Saffron 5g',
      question: 'Is this saffron laboratory tested for natural crocin purity levels?',
      askedBy: 'Sunita P',
      answer: 'Yes, our saffron is Grade-1 ISO certified with verified laboratory crocin test reports attached in the box.',
      answeredBy: 'Himalayan Organic Spices',
      status: 'Approved',
    },
  ]);

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1 text-dark">Product Q&A & Customer Inquiries</h2>
          <p className="text-muted mb-0">Moderate buyer inquiries, verify seller responses and publish answers on product detail pages.</p>
        </div>
      </div>

      {/* QA List */}
      <div className="d-flex flex-column gap-3">
        {qaList.map((qa) => (
          <div key={qa.id} className="admin-card p-4">
            <div className="d-flex justify-content-between align-items-start mb-2">
              <span className="badge bg-primary-soft text-primary fw-bold">{qa.product}</span>
              <span className="badge-pill-soft badge-success-soft">{qa.status}</span>
            </div>

            <h6 className="fw-bold text-dark mt-2 mb-1">Q: {qa.question}</h6>
            <div className="text-muted small mb-3">Asked by {qa.askedBy}</div>

            <div className="p-3 bg-light rounded-3 border">
              <div className="small text-dark fw-semibold mb-1">A: {qa.answer}</div>
              <div className="small text-success fw-bold">✓ Answered by: {qa.answeredBy}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductQA;
