import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Linkedin, Instagram, MessageCircle, FileDown } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import { SUPPLY_GUIDES } from '../data/guidesData';
import { assetUrl } from '../utils/assetUrl';

function SocialIcon({ label }) {
  if (label === 'Facebook') return <Facebook size={15} />;
  if (label === 'LinkedIn') return <Linkedin size={15} />;
  if (label === 'Instagram') return <Instagram size={15} />;
  return <MessageCircle size={15} />;
}

export default function Footer() {
  return (
    <footer className="footer-enrich">
      <div className="w-container footer-grid footer-grid-seo">
        {/* Column 1: Brand & Contact Summary */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img
              src={assetUrl(COMPANY.logo)}
              alt={`${COMPANY.name} Logo`}
              style={{ height: 42, background: '#fff', padding: 3, borderRadius: 4 }}
            />
            <strong style={{ color: '#fff', fontSize: '1.05rem' }}>{COMPANY.name}</strong>
          </div>
          <p className="footer-brand-desc">
            Established in {COMPANY.established} in Ahmedabad, Gujarat—manufacturer &amp; supplier of stainless steel
            pipes, flanges, valves, butt-weld fittings, and Duplex 2205 industrial components.
          </p>
          <div style={{ fontSize: '0.78rem', color: '#7a8296' }}>
            &copy; 2026 {COMPANY.name}. All rights reserved.
          </div>
          <div className="footer-socials">
            {COMPANY.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
              >
                <SocialIcon label={s.label} />
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links (Matching Uploaded Reference Image 1) */}
        <div className="footer-col">
          <h5>Quick Links</h5>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/products">Products (253)</Link></li>
            <li><Link to="/certifications">Certifications &amp; PMI</Link></li>
            <li><Link to="/branches">Supply Network</Link></li>
            <li><Link to="/catalogues">Download Catalogue</Link></li>
            <li><Link to="/blogs">Technical Insights</Link></li>
            <li><Link to="/faqs">FAQ&apos;s</Link></li>
            <li><Link to="/testimonials">Testimonials</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
          </ul>
        </div>

        {/* Column 3: 2-Column SEO Product Guides (Matching Uploaded Reference Image 2) */}
        <div className="footer-col">
          <h5>Product Guides (Ahmedabad)</h5>
          <ul
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '6px 14px',
              fontSize: '0.82rem',
            }}
          >
            {SUPPLY_GUIDES.map((g) => (
              <li key={g.slug}>
                <Link to={`/${g.slug}`}>{g.breadcrumb}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact Info & Engineering Links */}
        <div className="footer-col">
          <h5>Contact Us</h5>
          <div className="footer-contact-line">
            <MapPin size={15} color="#43c59e" style={{ flexShrink: 0, marginTop: 3 }} />
            <span>{COMPANY.address}</span>
          </div>
          <div className="footer-contact-line">
            <Phone size={15} color="#43c59e" style={{ flexShrink: 0, marginTop: 3 }} />
            <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
          </div>
          <div className="footer-contact-line">
            <Mail size={15} color="#43c59e" style={{ flexShrink: 0, marginTop: 3 }} />
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
            <Link to="/engineering#calculator" className="btn-gold-pill" style={{ padding: '7px 14px', fontSize: '0.76rem' }}>
              Weight Calculator
            </Link>
            <a
              href={assetUrl(COMPANY.cataloguePdf)}
              download
              className="btn-enrich btn-mint"
              style={{ height: 32, padding: '0 12px', fontSize: '0.74rem', borderRadius: 999 }}
            >
              <FileDown size={13} /> PDF
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
