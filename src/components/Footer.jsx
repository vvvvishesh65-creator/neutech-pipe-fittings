import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Linkedin, Instagram, MessageCircle } from 'lucide-react';
import { COMPANY } from '../data/siteData';

function SocialIcon({ label }) {
  if (label === 'Facebook') return <Facebook size={15} />;
  if (label === 'LinkedIn') return <Linkedin size={15} />;
  if (label === 'Instagram') return <Instagram size={15} />;
  return <MessageCircle size={15} />;
}

export default function Footer() {
  return (
    <footer className="footer-enrich">
      <div className="w-container footer-grid">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img
              src={COMPANY.logo}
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

        <div className="footer-col">
          <h5>Company</h5>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">Our Story (Est. 2014)</Link></li>
            <li><Link to="/products">All Products (96)</Link></li>
            <li><Link to="/blogs">Technical Blogs</Link></li>
            <li><Link to="/engineering">Engineering &amp; Tools</Link></li>
            <li><Link to="/contact">Request Quote</Link></li>
            <li><a href={COMPANY.cataloguePdf} download>2026 PDF Catalogue</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Supply Guides</h5>
          <ul>
            <li><Link to="/ss-pipes-tubes-ahmedabad">SS Pipes &amp; Tubes</Link></li>
            <li><Link to="/duplex-2205-fittings-manufacturer">Duplex 2205 Fittings</Link></li>
            <li><Link to="/ss-buttweld-fittings-ahmedabad">Buttweld Elbows &amp; Tees</Link></li>
            <li><Link to="/ss-flanges-manufacturer-ahmedabad">SS Flanges (150#–2500#)</Link></li>
            <li><Link to="/ss-valves-clamps-fasteners-ahmedabad">Valves, Clamps &amp; Bolts</Link></li>
            <li><Link to="/ss-sheets-plates-coils-ahmedabad">Sheets, Plates &amp; Coils</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Engineering Tools</h5>
          <ul>
            <li><Link to="/engineering#calculator">SS Pipe Weight Calculator</Link></li>
            <li><Link to="/engineering#composition">Chemical Composition Table</Link></li>
            <li><Link to="/engineering#schedule">ASME B36.19M Pipe Chart</Link></li>
            <li><Link to="/engineering#guides">Buttweld vs Forged Guide</Link></li>
            <li><Link to="/engineering#faqs">Technical FAQs</Link></li>
          </ul>
        </div>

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
        </div>
      </div>
    </footer>
  );
}
