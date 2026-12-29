import React from 'react';
import { Link } from 'react-router-dom';
import { FileDown, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { COMPANY, GRADES } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

export default function CataloguesPage({ onOpenQuote }) {
  return (
    <>
      <section className="subpage-banner">
        <div className="w-container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / Download Catalogue
          </div>
          <h1 className="subpage-title">2026 Engineering Catalogue &amp; Grade Matrix</h1>
          <p style={{ maxWidth: 760, color: 'rgba(255,255,255,0.9)', fontSize: '0.98rem' }}>
            Download the official {COMPANY.name} 2026 PDF product catalogue covering SS 304, 304L,
            316, 316L, 321, 347, 904L, and flagship Duplex 2205 piping components.
          </p>
        </div>
      </section>

      <section className="detail-section">
        <div className="w-container">
          <div className="detail-grid">
            <div className="offer-card" style={{ borderTop: '5px solid var(--gold)', padding: 34 }}>
              <span className="detail-pill-tag">Official 2026 PDF Edition</span>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--navy-dark)', margin: '14px 0 12px' }}>
                Neutech Pipe Fittings Product Catalogue 2026
              </h2>
              <p style={{ color: 'var(--text-main)', lineHeight: 1.7, marginBottom: 20 }}>
                Includes dimensional tables, available schedules (Sch 5S–XXS), ASME B16.9 / B16.5 /
                A815 standards, flagship Duplex 2205 pipe caps, long &amp; short stub ends, elbows,
                tees, reducers, and complete Ahmedabad contact details.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href={assetUrl(COMPANY.cataloguePdf)} download className="btn-gold-pill" style={{ height: 50 }}>
                  <FileDown size={17} /> Download 2026 PDF Catalogue
                </a>
                <button
                  type="button"
                  className="btn-enrich btn-navy"
                  onClick={() => onOpenQuote('Bulk Catalogue & Price List Inquiry')}
                >
                  Request Custom Price Quote <ArrowRight size={15} />
                </button>
              </div>
            </div>

            <div className="offer-card" style={{ padding: 32 }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--navy-dark)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Layers size={20} color="#0077e6" /> Stocked Material Grades
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {GRADES.map((g) => (
                  <div
                    key={g.name}
                    style={{
                      padding: '12px 16px',
                      borderRadius: 6,
                      background: g.specialty ? '#f2fbf8' : 'var(--bg-soft)',
                      borderLeft: `4px solid ${g.specialty ? 'var(--mint)' : 'var(--logo-blue)'}`,
                    }}
                  >
                    <strong style={{ color: 'var(--navy-dark)', display: 'block', marginBottom: 2 }}>
                      {g.name}
                    </strong>
                    <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{g.desc}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 20 }}>
                <Link to="/products" className="back-link" style={{ marginBottom: 0 }}>
                  <CheckCircle2 size={16} /> Browse All 96 Products Online &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
