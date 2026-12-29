import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

export default function TestimonialsPage({ onOpenQuote }) {
  return (
    <>
      <section className="subpage-banner">
        <div className="w-container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / Testimonials
          </div>
          <h1 className="subpage-title">Client Reviews &amp; Industrial Trust</h1>
          <p style={{ maxWidth: 760, color: 'rgba(255,255,255,0.9)', fontSize: '0.98rem' }}>
            Trusted by 800+ industrial clients worldwide with a 4.8 / 5 rating across 150+ verified
            reviews for precision stainless steel &amp; Duplex 2205 supply.
          </p>
        </div>
      </section>

      <section className="products-section">
        <div className="w-container">
          <div className="blogs-grid-3" style={{ marginTop: 0 }}>
            {TESTIMONIALS.map((t) => (
              <article
                key={t.name}
                className="offer-card"
                style={{ display: 'flex', flexDirection: 'column', gap: 14, borderTop: '4px solid var(--gold)' }}
              >
                <img
                  src={assetUrl(t.img)}
                  alt={t.name}
                  style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 4 }}
                />
                <div style={{ display: 'flex', gap: 4, color: 'var(--gold)' }}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={16} fill="#dca63c" color="#dca63c" />
                  ))}
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', lineHeight: 1.65, flex: 1 }}>
                  {t.quote}
                </p>
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: 12 }}>
                  <strong style={{ display: 'block', color: 'var(--navy-dark)' }}>{t.name}</strong>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.loc}</span>
                </div>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <button
              type="button"
              className="btn-gold-pill"
              onClick={() => onOpenQuote('New Project Supplier Inquiry')}
            >
              Start Your Order With Neutech <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
