import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Phone, MessageCircle, FileDown } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import { getGuideBySlug, SUPPLY_GUIDES } from '../data/guidesData';
import { assetUrl } from '../utils/assetUrl';

export default function GuidePage({ slug, onOpenQuote }) {
  const guide = getGuideBySlug(slug) || SUPPLY_GUIDES[0];

  return (
    <>
      <section className="subpage-banner">
        <div className="w-container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / <Link to="/products">Supply Guides</Link> / {guide.breadcrumb}
          </div>
          <h1 className="subpage-title">{guide.title}</h1>
          <p style={{ maxWidth: 760, color: 'rgba(255,255,255,0.9)', fontSize: '0.98rem' }}>
            {guide.subtitle}
          </p>
        </div>
      </section>

      <section className="detail-section">
        <div className="w-container">
          <div className="detail-grid">
            <div>
              <div className="detail-img-frame">
                <img src={assetUrl(guide.image)} alt={guide.title} />
              </div>
              <button
                type="button"
                className="btn-enrich btn-mint"
                style={{ width: '100%', marginBottom: 10 }}
                onClick={() => onOpenQuote(guide.title)}
              >
                Request Direct Quote <ArrowRight size={15} />
              </button>
              <a
                href={assetUrl(COMPANY.cataloguePdf)}
                download
                className="btn-enrich btn-navy"
                style={{ width: '100%' }}
              >
                <FileDown size={15} /> Download 2026 PDF Catalogue
              </a>
            </div>

            <div>
              <span className="detail-pill-tag">{guide.breadcrumb}</span>
              <h2
                style={{
                  fontSize: '1.9rem',
                  fontWeight: 900,
                  color: 'var(--navy-dark)',
                  margin: '12px 0 14px',
                  lineHeight: 1.2,
                }}
              >
                Certified Manufacturing &amp; Ready Stock Supply
              </h2>
              {guide.body.map((para, i) => (
                <p
                  key={i}
                  style={{
                    fontSize: '1.02rem',
                    color: 'var(--text-main)',
                    lineHeight: 1.72,
                    marginBottom: 14,
                  }}
                >
                  {para}
                </p>
              ))}

              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '20px 0 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                {guide.highlights.map((h) => (
                  <li
                    key={h}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      color: 'var(--navy-dark)',
                      fontWeight: 700,
                      fontSize: '0.94rem',
                    }}
                  >
                    <CheckCircle2
                      size={18}
                      color="#c48d24"
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link
                  to={`/products?category=${encodeURIComponent(guide.categoryFilter)}`}
                  className="btn-enrich btn-navy"
                >
                  Browse Matching Products <ArrowRight size={15} />
                </Link>
                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-enrich btn-mint"
                >
                  <MessageCircle size={15} /> WhatsApp Desk
                </a>
                <a href={COMPANY.phoneHref} className="btn-gold-pill" style={{ height: 52 }}>
                  <Phone size={15} /> {COMPANY.phone}
                </a>
              </div>
            </div>
          </div>

          {guide.faqs?.length > 0 && (
            <div className="qa-box-clean" style={{ marginTop: 40, borderLeftColor: 'var(--gold)' }}>
              <h3 style={{ color: 'var(--navy-dark)', fontSize: '1.2rem', fontWeight: 900, marginBottom: 12 }}>
                Key Procurement Questions
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {guide.faqs.map((f) => (
                  <div key={f.q}>
                    <strong style={{ color: 'var(--navy-dark)', display: 'block', marginBottom: 3 }}>
                      {f.q}
                    </strong>
                    <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--text-main)' }}>
                      {f.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="products-section" style={{ padding: '56px 0' }}>
        <div className="w-container">
          <h2 className="thin-heading dark" style={{ marginBottom: 20 }}>
            All Ahmedabad &amp; Industrial Supply Guides
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
            {SUPPLY_GUIDES.map((g) => (
              <Link
                key={g.slug}
                to={`/${g.slug}`}
                className={`filter-pill ${g.slug === guide.slug ? 'active' : ''}`}
              >
                {g.breadcrumb}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
