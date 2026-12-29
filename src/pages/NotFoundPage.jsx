import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section
      className="subpage-banner"
      style={{ padding: '120px 0 90px', textAlign: 'center', minHeight: '60vh' }}
    >
      <div className="w-container">
        <div style={{ fontSize: '4.5rem', fontWeight: 900, color: '#43c59e', lineHeight: 1 }}>
          404
        </div>
        <h1 className="subpage-title" style={{ marginTop: 12 }}>
          Page Not Found
        </h1>
        <p style={{ maxWidth: 560, margin: '14px auto 28px', color: 'rgba(255,255,255,0.85)' }}>
          The page or product route you requested may have moved. Browse all 96 stainless steel
          &amp; Duplex 2205 products or return home.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Link to="/" className="btn-enrich btn-mint">
            Back to Home
          </Link>
          <Link to="/products" className="btn-enrich btn-navy">
            Browse 96 Products
          </Link>
        </div>
      </div>
    </section>
  );
}
