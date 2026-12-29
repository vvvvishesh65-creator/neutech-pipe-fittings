import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Users, Boxes, CheckCheck } from 'lucide-react';
import { COMPANY } from '../data/siteData';

const MILESTONES = [
  { icon: CalendarCheck, label: 'Established', value: '2014', color: '#0077e6' },
  { icon: Users, label: 'Happy Clients', value: '800+', color: '#0077e6' },
  { icon: Boxes, label: 'SS Products Range', value: '1000+', color: '#0077e6' },
  { icon: CheckCheck, label: 'Quality Assured', value: '99%', color: '#43c59e' },
];

export default function AboutPage() {
  return (
    <>
      <header className="inner-hero">
        <div className="w-container">
          <h1>About {COMPANY.name}</h1>
          <p>
            Established in {COMPANY.established} in Ahmedabad, Gujarat — leading manufacturer &amp;
            supplier of premium stainless steel pipes, fittings, flanges, valves, and Duplex 2205
            solutions.
          </p>
        </div>
      </header>

      <section className="intro-section">
        <div className="w-container intro-grid">
          <div className="intro-copy">
            <h2 className="section-title-cap">Our Story &amp; Engineering Commitment</h2>
            <p>
              Experience the difference of premium stainless steel pipes and fittings that elevate
              your industrial projects to new heights. Established in{' '}
              <strong>{COMPANY.established}</strong> at Rakhial Industrial Estate in Ahmedabad,
              Gujarat, <strong>Neutech Pipe Fittings</strong> serves over 800 clients across Oil
              &amp; Gas, Pharmaceutical, Chemical, Food &amp; Beverage, Marine, and Construction
              sectors.
            </p>
            <p>
              Building a successful piping system begins with the right design and alloy selection.
              Our engineering team supports consultation, dimensional compliance (ASME, ASTM, DIN,
              JIS), and reliable bulk supply across more than 1000+ stainless steel products.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
              <Link to="/products" className="btn-enrich btn-navy">
                Explore Products
              </Link>
              <a href={COMPANY.cataloguePdf} download className="btn-enrich btn-mint">
                Download 2026 PDF Catalogue
              </a>
            </div>
          </div>

          <div>
            <div className="offer-card">
              <div className="offer-card-label">Company Milestones:</div>
              <div className="offer-list">
                {MILESTONES.map((m) => {
                  const Icon = m.icon;
                  return (
                    <div key={m.label} className="offer-item">
                      <div className="offer-item-left">
                        <Icon size={20} color={m.color} />
                        <span>{m.label}</span>
                      </div>
                      <strong style={{ color: 'var(--navy-dark)' }}>{m.value}</strong>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grades-strip">
        <div className="w-container">
          <div className="browser-grid">
            <div className="offer-card" style={{ borderTop: '4px solid var(--mint)', padding: 34 }}>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 900,
                  color: 'var(--navy-dark)',
                  marginBottom: 14,
                }}
              >
                Our Mission
              </h3>
              <p style={{ fontSize: '1rem', color: 'var(--text-main)', lineHeight: 1.75 }}>
                Unmatched Excellence in Pipe Fittings: Explore our wide range of superior stainless
                steel pipes, butt-weld fittings, flanges, valves, and Duplex 2205 products
                engineered for safety, precision, and long service life.
              </p>
            </div>
            <div
              className="offer-card"
              style={{ borderTop: '4px solid var(--logo-blue)', padding: 34 }}
            >
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 900,
                  color: 'var(--navy-dark)',
                  marginBottom: 14,
                }}
              >
                Our Vision
              </h3>
              <p style={{ fontSize: '1rem', color: 'var(--text-main)', lineHeight: 1.75 }}>
                To deliver comprehensive, compliant, and cost-effective piping system
                solutions—assessing project requirements, ensuring strict ASME/ASTM/DIN conformity,
                and supporting industrial clients worldwide with dependable supply.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
