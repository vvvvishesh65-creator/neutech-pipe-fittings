import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileCheck2, CheckCircle2, ArrowRight, FileDown } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

const QA_PILLARS = [
  {
    code: 'EN 10204 3.1 MTC',
    title: 'Heat-Number Mill Test Certificates',
    detail:
      'Every stainless steel pipe, butt-weld fitting, flange, and valve can be supplied with EN 10204 3.1 chemical & mechanical Mill Test Certificates traced to raw mill heat numbers.',
  },
  {
    code: '100% PMI VERIFIED',
    title: 'Positive Material Identification',
    detail:
      'Alloy composition verification prevents mix-ups across SS 304, 304L, 316, 316L, 321, 347, 904L, and Duplex UNS S32205 before dispatch from our Rakhial facility.',
  },
  {
    code: 'HYDROSTATIC & NDT',
    title: 'Pressure, Ultrasonic & Radiographic Checks',
    detail:
      'Valves and pressure piping components undergo hydrostatic leak testing, visual weld-bevel checks, Ultrasonic Testing, and Radiographic seam inspection upon request.',
  },
  {
    code: 'THIRD-PARTY READY',
    title: 'TUV · SGS · Lloyd’s · EIL · IBR Support',
    detail:
      'Our Ahmedabad quality desk coordinates witness testing and third-party inspection clearance (TUV, SGS, Lloyd’s, EIL, IBR) for EPC and export consignments.',
  },
  {
    code: 'ASME / ASTM / DIN',
    title: 'Strict Dimensional Conformity',
    detail:
      'CNC-beveled butt-weld ends, flange serrations, and wall tolerances inspected against ASME B16.9, ASME B16.5, ASME B16.11, ASTM A312, A403, A182, and A815.',
  },
  {
    code: 'EXPORT PACKAGING',
    title: 'Protective End-Caps & Seaworthy Cases',
    detail:
      'Every order ships with protective plastic end-caps, grade stenciling, moisture barriers, and seaworthy wooden crates for safe domestic and global transit.',
  },
];

export default function CertificationsPage({ onOpenQuote }) {
  return (
    <>
      <section className="subpage-banner">
        <div className="w-container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / Certifications &amp; PMI Quality Assurance
          </div>
          <h1 className="subpage-title">Certifications, PMI &amp; Quality Inspection</h1>
          <p style={{ maxWidth: 760, color: 'rgba(255,255,255,0.9)', fontSize: '0.98rem' }}>
            99% Quality Assured manufacturing &amp; supply from {COMPANY.legalName} — backed by EN
            10204 3.1 MTC traceability, PMI verification, and dimensional inspection.
          </p>
        </div>
      </section>

      <section className="products-section">
        <div className="w-container">
          <div className="features-grid-6" style={{ color: 'var(--text-main)' }}>
            {QA_PILLARS.map((item) => (
              <article
                key={item.code}
                className="offer-card"
                style={{ borderTop: '4px solid var(--gold)', display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--gold-dark)', fontWeight: 900, fontSize: '0.82rem', letterSpacing: '0.06em' }}>
                  <ShieldCheck size={18} />
                  <span>{item.code}</span>
                </div>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 900, color: 'var(--navy-dark)', lineHeight: 1.25 }}>
                  {item.title}
                </h2>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                  {item.detail}
                </p>
              </article>
            ))}
          </div>

          <div className="qa-box-clean" style={{ marginTop: 40, background: 'var(--white)', padding: 28 }}>
            <h2 style={{ color: 'var(--navy-dark)', fontSize: '1.4rem', fontWeight: 900, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
              <FileCheck2 size={22} color="#43c59e" /> Request Sample MTC &amp; Quality Dossier
            </h2>
            <p style={{ color: 'var(--text-main)', lineHeight: 1.7, marginBottom: 18 }}>
              Share your project QAP (Quality Assurance Plan) or third-party inspection requirements with
              our Rakhial, Ahmedabad engineering team for prompt compliance confirmation.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-enrich btn-mint"
                onClick={() => onOpenQuote('Quality / EN 10204 3.1 MTC Inquiry')}
              >
                Request QA Compliance <ArrowRight size={15} />
              </button>
              <a href={assetUrl(COMPANY.cataloguePdf)} download className="btn-enrich btn-navy">
                <FileDown size={15} /> Download 2026 Catalogue
              </a>
              <Link to="/engineering#composition" className="btn-gold-pill" style={{ height: 52 }}>
                <CheckCircle2 size={15} /> View Chemical Composition Table
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
