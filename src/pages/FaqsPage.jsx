import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { FAQS, COMPANY } from '../data/siteData';

const EXTRA_FAQS = [
  ...FAQS,
  {
    q: '5. What packaging and dispatch options do you offer from Ahmedabad?',
    a: 'All stainless steel pipes, flanges, valves, and butt-weld fittings ship from Rakhial Industrial Estate, Ahmedabad with protective plastic end-caps, grade marking, and seaworthy wooden cases for domestic and international dispatch.',
  },
  {
    q: '6. Can I get matched flanges, gaskets, and SS fasteners in a single order?',
    a: 'Yes. Neutech supplies ASME B16.5 flanges, PTFE/EPDM/Silicone gaskets, ASTM A193/A194 stud bolts, hex bolts, nuts, and pipe clamps together as a single-source BOM shipment.',
  },
];

export default function FaqsPage({ onOpenQuote }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <>
      <section className="subpage-banner">
        <div className="w-container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / FAQ&apos;s
          </div>
          <h1 className="subpage-title">Frequently Asked Questions</h1>
          <p style={{ maxWidth: 760, color: 'rgba(255,255,255,0.9)', fontSize: '0.98rem' }}>
            Answers regarding {COMPANY.name} stock availability, EN 10204 3.1 MTC traceability,
            Duplex 2205 specialty fittings, and Ahmedabad dispatch.
          </p>
        </div>
      </section>

      <section className="products-section">
        <div className="w-container">
          <div className="faq-list">
            {EXTRA_FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <button
              type="button"
              className="btn-gold-pill"
              onClick={() => onOpenQuote('Technical FAQ Consultation')}
            >
              Ask Our Engineering Team <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
