import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Phone, Mail, MessageCircle, ChevronDown, Menu, X } from 'lucide-react';
import { COMPANY, NAV_ITEMS } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

export default function Navbar({ onOpenQuote }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, search, hash]);

  return (
    <header className="site-header">
      <div className="top-bar-fusion">
        <div className="w-container top-bar-inner">
          <div className="top-bar-left">
            <a href={COMPANY.phoneHref} className="top-bar-item">
              <Phone size={13} strokeWidth={2.2} />
              <span>{COMPANY.phone}</span>
            </a>
            <span className="top-bar-divider" />
            <a href={`mailto:${COMPANY.email}`} className="top-bar-item">
              <Mail size={14} strokeWidth={2.1} />
              <span>{COMPANY.email}</span>
            </a>
          </div>
          <div className="top-bar-right">
            <span className="top-bar-badge">{COMPANY.locationBadge}</span>
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="top-bar-item"
            >
              <MessageCircle size={14} strokeWidth={2.2} />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>

      <nav className="navbar-fusion" aria-label="Main navigation">
        <div className="w-container nav-wrap">
          <Link to="/" className="brand-lockup" onClick={() => setMobileOpen(false)}>
            <img src={assetUrl(COMPANY.logo)} alt={`${COMPANY.name} Logo`} />
            <div className="brand-wordmark">
              <strong>{COMPANY.name}</strong>
              <span>{COMPANY.tagline}</span>
            </div>
          </Link>

          <div className="nav-right">
            <ul className={`nav-links ${mobileOpen ? 'open' : ''}`} id="navLinks">
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="nav-item">
                  {item.download ? (
                    <a
                      href={assetUrl(item.href)}
                      download
                      className="nav-link"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <NavLink
                      to={item.to}
                      end={Boolean(item.end)}
                      className={({ isActive }) => {
                        const productDetailActive =
                          item.to === '/products' && pathname.startsWith('/product/');
                        const aboutActive =
                          item.to === '/about' && pathname.startsWith('/about-us');
                        return `nav-link ${isActive || productDetailActive || aboutActive ? 'active' : ''}`;
                      }}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span>{item.label}</span>
                      {item.children && <ChevronDown size={13} strokeWidth={2.4} />}
                    </NavLink>
                  )}

                  {item.children && (
                    <div className="nav-dropdown">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.to + sub.label}
                          to={sub.to}
                          onClick={() => setMobileOpen(false)}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <div className="nav-ctas">
              <button
                type="button"
                className="btn-gold-pill"
                onClick={() => onOpenQuote('General Stainless Steel Inquiry')}
              >
                Get Quote
              </button>
              <button
                type="button"
                className="hamburger-btn"
                id="hamburgerBtn"
                aria-label="Toggle navigation"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
