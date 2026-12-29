import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Truck, Globe, Phone, ArrowRight } from 'lucide-react';
import { COMPANY } from '../data/siteData';

const COVERAGE_ZONES = [
  {
    zone: 'Manufacturing Base (Gujarat)',
    title: 'Rakhial Industrial Estate — Ahmedabad Head Office',
    detail:
      '14 Durga Industrial Estate, Nagarvel Hanuman Road, Rakhial, Ahmedabad - 380023. Ready stock warehousing, CNC beveling, dimensional inspection, and bulk dispatch.',
    highlight: 'Established 2014 · Direct Factory Pricing',
  },
  {
    zone: 'Gujarat Industrial Corridors',
    title: 'Ankleshwar · Bharuch · Vadodara · Vapi · Surat · Rajkot',
    detail:
      'Rapid dispatch across Gujarat’s chemical, petrochemical, pharmaceutical, dairy, and heavy engineering clusters with heat-traceable MTCs.',
    highlight: 'Same-Day / Next-Day Gujarat Dispatch',
  },
  {
    zone: 'Pan-India & Export Supply',
    title: 'EPC Contractors, Refineries & Global Export Destinations',
    detail:
      'Supplying 800+ industrial clients across India and global export markets with seaworthy wooden packaging, protective end-caps, and third-party inspection.',
    highlight: '7–15 Days Custom Fabrication Dispatch',
  },
];

export default function SupplyNetworkPage({ onOpenQuote }) {
  return (
    <>
      <section className="subpage-banner">
        <div className="w-container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / Manufacturing Base &amp; Supply Network
          </div>
          <h1 className="subpage-title">Manufacturing Facility &amp; Supply Network</h1>
          <p style={{ maxWidth: 760, color: 'rgba(255,255,255,0.9)', fontSize: '0.98rem' }}>
            Manufactured and stocked in Rakhial Industrial Estate, Ahmedabad — delivering across
            Gujarat, Pan-India EPC sites, and global export corridors.
          </p>
        </div>
      </section>

      <section className="products-section">
        <div className="w-container">
          <div className="blogs-grid-3" style={{ marginTop: 0 }}>
            {COVERAGE_ZONES.map((c, idx) => {
              const Icon = idx === 0 ? MapPin : idx === 1 ? Truck : Globe;
              return (
                <article
                  key={c.title}
                  className="offer-card"
                  style={{ borderTop: '4px solid var(--logo-blue)', display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--logo-blue)', fontWeight: 800, fontSize: '0.8rem', textTransform: 'uppercase' }}>
                    <Icon size={17} />
                    <span>{c.zone}</span>
                  </div>
                  <h2 style={{ fontSize: '1.15rem', fontWeight: 900, color: 'var(--navy-dark)', lineHeight: 1.28 }}>
                    {c.title}
                  </h2>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65, flex: 1 }}>
                    {c.detail}
                  </p>
                  <span className="prod-spec-pill" style={{ alignSelf: 'flex-start' }}>
                    {c.highlight}
                  </span>
                </article>
              );
            })}
          </div>

          <div className="blog-cta-banner" style={{ marginTop: 36 }}>
            <div>
              <strong style={{ fontSize: '1.1rem', display: 'block', marginBottom: 4 }}>
                Need Immediate Dispatch from Ahmedabad?
              </strong>
              <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.94rem' }}>
                {COMPANY.address}
              </span>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-gold-pill"
                onClick={() => onOpenQuote('Ahmedabad Dispatch & Logistics Inquiry')}
              >
                Request Dispatch Quote <ArrowRight size={15} />
              </button>
              <a href={COMPANY.phoneHref} className="btn-enrich btn-mint" style={{ height: 42, borderRadius: 999 }}>
                <Phone size={15} /> {COMPANY.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
