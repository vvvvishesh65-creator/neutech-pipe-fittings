import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  Cog,
  ShieldCheck,
  FileText,
  Award,
  Layers,
  GitBranch,
  CircleDot,
  AlignJustify,
  Wrench,
  Gauge,
  Link2,
  Factory,
  Star,
  CheckCircle2,
  Ruler,
  Boxes,
  History,
  BadgeDollarSign,
  FlaskConical,
  Utensils,
  Pill,
  Ship,
  Building2,
  Minus,
  ArrowRight,
  BookOpen,
  Filter,
  Grid,
  Hammer,
  Droplets,
} from 'lucide-react';
import { BLOGS } from '../data/blogsData';
import { SUPPLY_GUIDES } from '../data/guidesData';
import { assetUrl } from '../utils/assetUrl';
import {
  COMPANY,
  HERO_SLIDES,
  CATEGORY_SHOWCASE,
  WHY_INVEST_GALLERY,
  FEATURES_6,
  GRADES,
  INDUSTRIES,
  TESTIMONIALS,
} from '../data/siteData';

function CategoryTabIcon({ catKey }) {
  const props = { size: 22, strokeWidth: 1.8 };
  switch (catKey) {
    case 'pipes':
      return <Minus {...props} />;
    case 'fittings':
      return <GitBranch {...props} />;
    case 'flanges':
      return <CircleDot {...props} />;
    case 'sheets':
      return <Layers {...props} />;
    case 'rods':
      return <AlignJustify {...props} />;
    case 'fasteners':
      return <Wrench {...props} />;
    case 'valves':
      return <Gauge {...props} />;
    case 'strainers':
      return <Filter {...props} />;
    case 'forged':
      return <Hammer {...props} />;
    case 'mscs':
      return <Cog {...props} />;
    case 'gi':
      return <Droplets {...props} />;
    case 'wiremesh':
      return <Grid {...props} />;
    case 'clamps':
      return <Link2 {...props} />;
    case 'fabrication':
      return <Factory {...props} />;
    default:
      return <Star {...props} />;
  }
}

function FeatureIcon({ iconKey }) {
  const props = { size: 24, strokeWidth: 1.9, color: '#43c59e' };
  switch (iconKey) {
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'check':
      return <CheckCircle2 {...props} />;
    case 'ruler':
      return <Ruler {...props} />;
    case 'boxes':
      return <Boxes {...props} />;
    case 'history':
      return <History {...props} />;
    default:
      return <BadgeDollarSign {...props} />;
  }
}

function IndustryIcon({ industryKey }) {
  const props = { size: 24, strokeWidth: 1.8, color: '#0077e6', style: { margin: '0 auto' } };
  switch (industryKey) {
    case 'oil':
      return <Factory {...props} />;
    case 'chemical':
      return <FlaskConical {...props} />;
    case 'food':
      return <Utensils {...props} />;
    case 'pharma':
      return <Pill {...props} />;
    case 'marine':
      return <Ship {...props} />;
    default:
      return <Building2 {...props} />;
  }
}

export default function HomePage({ onOpenQuote }) {
  const [heroIdx, setHeroIdx] = useState(0);
  const [activeCatKey, setActiveCatKey] = useState(CATEGORY_SHOWCASE[0].key);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [trustIdx, setTrustIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const activeSlide = HERO_SLIDES[heroIdx] || HERO_SLIDES[0];
  const activeCategory =
    CATEGORY_SHOWCASE.find((c) => c.key === activeCatKey) || CATEGORY_SHOWCASE[0];
  const activeGallery = WHY_INVEST_GALLERY[galleryIdx] || WHY_INVEST_GALLERY[0];
  const activeTrust = TESTIMONIALS[trustIdx] || TESTIMONIALS[0];

  return (
    <>
      {/* 1. FULL-BLEED HERO CAROUSEL */}
      <section className="hero-main" id="intro">
        <div className="hero-slides">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.img}
              role="img"
              aria-label={slide.alt}
              className={`hero-slide ${idx === heroIdx ? 'active' : ''}`}
              style={{ backgroundImage: `url('${assetUrl(slide.img)}')` }}
            />
          ))}
        </div>

        <button
          type="button"
          className="hero-arrow prev"
          aria-label="Previous slide"
          onClick={() =>
            setHeroIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
        >
          &lsaquo;
        </button>
        <button
          type="button"
          className="hero-arrow next"
          aria-label="Next slide"
          onClick={() => setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
        >
          &rsaquo;
        </button>

        <div className="w-container" style={{ height: '100%' }}>
          <div className="hero-overlay-content">
            <h1 className="hero-title" key={activeSlide.img}>
              {activeSlide.titleLines.map((line, i) => (
                <React.Fragment key={line}>
                  {i > 0 && <br />}
                  {line}
                </React.Fragment>
              ))}
            </h1>
            <p className="hero-subtitle" key={`${activeSlide.img}-sub`}>
              {activeSlide.subtitle}
            </p>

            <div className="hero-btn-row">
              <button
                type="button"
                className="btn-enrich btn-mint"
                onClick={() => onOpenQuote('General Stainless Steel Inquiry')}
              >
                Free Quote
              </button>
              <Link to="/products" className="btn-enrich btn-navy">
                View SS Products
              </Link>
            </div>

            <a href="#overview" className="hero-learn-more">
              <span>Learn more</span>
              <ChevronDown size={18} style={{ marginTop: 6 }} />
            </a>
          </div>
        </div>

        <div className="hero-dots">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.img}
              type="button"
              className={`hero-dot ${idx === heroIdx ? 'active' : ''}`}
              aria-label={`Slide ${idx + 1}: ${s.titleLines.join(' ')}`}
              onClick={() => setHeroIdx(idx)}
            />
          ))}
        </div>
      </section>

      {/* 2. INTRO / VALUE PROPOSITION */}
      <section className="intro-section" id="overview">
        <div className="w-container intro-grid">
          <div className="intro-copy">
            <h2 className="section-title-cap">
              WHEN YOU THINK STAINLESS STEEL,
              <br />
              YOU THINK STRENGTH.
            </h2>
            <p>
              Established in {COMPANY.established} in Ahmedabad, Gujarat,{' '}
              <strong>Neutech Pipe Fittings</strong> is a trusted manufacturer and supplier of
              premium stainless steel pipes, flanges, industrial valves, butt-weld fittings, tubes,
              sheets, fasteners, and custom fabrication components serving over 800 clients
              worldwide.
            </p>
            <p>
              From ASTM A312 seamless pipes and ANSI/DIN flanges to specialty Duplex 2205 caps,
              Y-strainers, and sanitary tri-clamp fittings, we support Rakhial, Vatva, Naroda,
              Odhav, Kathwada, Changodar, and Sanand GIDC industrial units in Ahmedabad and Pan-India{' '}
              <strong>Cost-effectively, Efficiently, and Quickly</strong>.
            </p>
          </div>

          <div>
            <div className="offer-card">
              <div className="offer-card-label">What we offer:</div>
              <div className="offer-list">
                <Link to="/products" className="offer-item">
                  <div className="offer-item-left">
                    <Cog size={20} color="#0077e6" />
                    <span>1000+ SS Products Range</span>
                  </div>
                  <ChevronRight size={17} color="#7a8296" />
                </Link>
                <Link to="/products?category=Specialty+Products" className="offer-item">
                  <div className="offer-item-left">
                    <ShieldCheck size={20} color="#0077e6" />
                    <span>Duplex 2205 &amp; Sanitary Specialty</span>
                  </div>
                  <ChevronRight size={17} color="#7a8296" />
                </Link>
                <a href={assetUrl(COMPANY.cataloguePdf)} download className="offer-item">
                  <div className="offer-item-left">
                    <FileText size={20} color="#0077e6" />
                    <span>{COMPANY.catalogueTitle}</span>
                  </div>
                  <ChevronRight size={17} color="#7a8296" />
                </a>
              </div>
            </div>

            <div className="cert-badge-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Award size={32} color="#43c59e" style={{ flexShrink: 0 }} />
                <strong>ISO CERTIFIED &bull; 99% QUALITY ASSURED STAINLESS STEEL</strong>
              </div>
              <div className="cert-pill-blue">
                20+ YRS
                <br />
                EXP
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BLUEPRINT BLUE PRODUCT CATEGORIES SHOWCASE */}
      <section className="blueprint-showcase" id="categories">
        <div className="w-container">
          <h2 className="thin-heading uppercase">PRODUCT CATEGORIES</h2>
          <p className="thin-sub">
            Comprehensive stainless steel solutions for Oil &amp; Gas, Pharmaceutical, Chemical, Food
            &amp; Beverage, Marine, and Construction industries—available in SS 304, 316, 321, Duplex
            2205, and 904L.
          </p>

          <div className="cat-tabs-row">
            {CATEGORY_SHOWCASE.map((cat) => (
              <button
                key={cat.key}
                type="button"
                className={`cat-tab-btn ${activeCatKey === cat.key ? 'active' : ''}`}
                onClick={() => setActiveCatKey(cat.key)}
              >
                <CategoryTabIcon catKey={cat.key} />
                <span>{cat.tabLabel}</span>
              </button>
            ))}
          </div>

          <div className="showcase-stage">
            <div className="showcase-photo-wrap">
              <img src={assetUrl(activeCategory.img)} alt={activeCategory.title} />
            </div>

            <div className="showcase-overlay-card">
              <div className="showcase-overlay-head">
                <Layers size={24} color="#43c59e" />
                <h3>{activeCategory.title}</h3>
              </div>
              <p>{activeCategory.desc}</p>
              <Link to={activeCategory.to} className="btn-enrich btn-navy">
                More Details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SINGLE-ITEM PRODUCT GALLERY & WHY INVEST */}
      <section className="browser-section" id="why-invest">
        <div className="w-container browser-grid">
          <div className="gallery-frame">
            <img
              src={assetUrl(activeGallery.img)}
              alt={activeGallery.label}
              className="gallery-main-img"
            />
            <div className="gallery-thumbs">
              {WHY_INVEST_GALLERY.map((g, idx) => (
                <img
                  key={g.img}
                  src={assetUrl(g.img)}
                  alt={g.label}
                  className={`gallery-thumb ${idx === galleryIdx ? 'active' : ''}`}
                  onClick={() => setGalleryIdx(idx)}
                />
              ))}
            </div>
            <div className="gallery-trust-bar">
              <img src={assetUrl(COMPANY.logo)} alt="Neutech Badge" />
              <span>Precision single-item stainless &amp; Duplex fittings from Rakhial, Ahmedabad</span>
            </div>
          </div>

          <div>
            <h2 className="section-title-cap">
              WHY INVEST IN NEUTECH
              <br />
              SOLUTIONS
            </h2>
            <p style={{ fontSize: '1.02rem', marginBottom: 18, lineHeight: 1.7 }}>
              With over <strong>20+ years of stainless steel manufacturing expertise</strong>{' '}
              (established 2014) and more than <strong>800+ happy clients worldwide</strong>,
              Neutech Pipe Fittings supplies precision-engineered piping components built for
              demanding industrial environments.
            </p>
            <p style={{ fontSize: '1.02rem', marginBottom: 28, lineHeight: 1.7 }}>
              Located in <strong>Durga Industrial Estate, Rakhial, Ahmedabad</strong>, we maintain
              ready stock across <strong>1000+ SS products</strong>—delivering direct manufacturer
              pricing, strict quality checks, and dependable service across India and global export
              markets.
            </p>
            <Link to="/about" className="btn-enrich btn-navy">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* 5. 6-FEATURE DARK INDIGO GRID */}
      <section className="main-features" id="features">
        <div
          className="main-features-bg"
          style={{ backgroundImage: `url('${assetUrl('/assets/qa_manufacturing.jpg')}')` }}
        />
        <div className="w-container features-grid-6">
          {FEATURES_6.map((feat) => (
            <div key={feat.title} className="feature-cell">
              <div className="feature-cell-head">
                <FeatureIcon iconKey={feat.icon} />
                <h3>{feat.title}</h3>
              </div>
              <p>{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. AVAILABLE GRADES & INDUSTRIES SERVED */}
      <section className="grades-strip" id="grades">
        <div className="w-container">
          <h2 className="thin-heading dark">Available Stainless Steel Grades</h2>
          <p className="thin-sub dark">
            Certified raw materials conforming to ASTM, ASME, DIN, JIS, and EN standards
          </p>

          <div className="grades-row">
            {GRADES.map((g) => (
              <div
                key={g.name}
                className={`grade-box ${g.specialty ? 'specialty' : ''}`}
              >
                <h4>{g.name}</h4>
                <p>{g.desc}</p>
              </div>
            ))}
          </div>

          <div id="industries" style={{ marginTop: 54 }}>
            <h2 className="thin-heading dark" style={{ fontSize: '1.75rem' }}>
              Industries We Serve
            </h2>
            <div className="industries-row">
              {INDUSTRIES.map((ind) => (
                <div key={ind.key} className="industry-pill">
                  <IndustryIcon industryKey={ind.key} />
                  <strong>{ind.title}</strong>
                  <span>{ind.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. LATEST BLOGS / TECHNICAL INSIGHTS (NAVY SHOWCASE) */}
      <section className="section-navy-blogs" id="latest-blogs">
        <div className="w-container">
          <h2 className="thin-heading uppercase" style={{ color: '#ffffff' }}>
            LATEST TECHNICAL INSIGHTS
          </h2>
          <p className="thin-sub" style={{ color: 'rgba(255,255,255,0.86)' }}>
            Engineering articles, Duplex 2205 metallurgy briefs, ASME schedule guides, and ASTM
            selection insights from our Ahmedabad desk.
          </p>

          <div className="blogs-grid-3">
            {BLOGS.slice(0, 3).map((post) => (
              <article key={post.id} className="blog-card-neutech">
                <div className="blog-media-neutech">
                  <img src={assetUrl(post.image)} alt={post.imageAlt || post.title} loading="lazy" />
                </div>
                <div className="blog-body-neutech">
                  <div className="blog-meta-neutech">{post.date}</div>
                  <h3 className="blog-title-neutech">{post.title}</h3>
                  <p className="blog-excerpt-neutech">{post.excerpt}</p>
                  <Link to={`/blogs/${post.id}`} className="blog-read-more">
                    READ MORE <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 34 }}>
            <Link to="/blogs" className="btn-gold-pill">
              <BookOpen size={16} /> View All Technical Articles ({BLOGS.length})
            </Link>
          </div>
        </div>
      </section>

      {/* 8. CLIENT TRUST CAROUSEL */}
      <section className="testimonials-section" id="testimonials">
        <div className="w-container">
          <h2 className="thin-heading dark">Why our customers love us?</h2>
          <p className="thin-sub dark">
            Trusted by 800+ industrial clients across India and worldwide (4.8 &#9733; across 150+
            reviews):
          </p>

          <div className="testimonial-stage">
            <button
              type="button"
              className="testimonial-arrow prev"
              aria-label="Previous testimonial"
              onClick={() =>
                setTrustIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
            >
              &lsaquo;
            </button>
            <div className="testimonial-card-enrich">
              <div className="testimonial-photo-col">
                <img src={assetUrl(activeTrust.img)} alt={activeTrust.name} />
                <strong>{activeTrust.name}</strong>
                <span>{activeTrust.loc}</span>
              </div>
              <div className="testimonial-quote">{activeTrust.quote}</div>
            </div>
            <button
              type="button"
              className="testimonial-arrow next"
              aria-label="Next testimonial"
              onClick={() => setTrustIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
            >
              &rsaquo;
            </button>
          </div>
        </div>
      </section>

      {/* 9. AHMEDABAD & INDUSTRIAL SEO SUPPLY GUIDES */}
      <section className="grades-strip" style={{ padding: '52px 0' }}>
        <div className="w-container">
          <h2 className="thin-heading dark" style={{ fontSize: '1.75rem' }}>
            Product &amp; Industry Supply Guides
          </h2>
          <p className="thin-sub dark" style={{ marginBottom: 24 }}>
            Explore dedicated technical specification pages for Ahmedabad, Rakhial, Gujarat &amp;
            global export buyers
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
            {SUPPLY_GUIDES.map((g) => (
              <Link key={g.slug} to={`/${g.slug}`} className="filter-pill">
                {g.breadcrumb}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA SECTION */}
      <section className="cta-section">
        <div className="w-container cta-grid">
          <div>
            <h2 className="cta-headline">Build your next Piping Project with us now.</h2>
            <p className="cta-sub">
              Contact our Ahmedabad manufacturing team for direct factory quotes on SS pipes,
              butt-weld fittings, flanges, valves, and Duplex 2205 specialty components.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/contact" className="btn-enrich btn-mint">
                Get a Free Quote
              </Link>
              <a href={assetUrl(COMPANY.cataloguePdf)} download className="btn-enrich btn-navy">
                Download 2026 Catalogue
              </a>
            </div>
          </div>

          <div className="cta-visual-wrap">
            <img src={assetUrl('/media/poster.png')} alt="Neutech Stainless Steel Piping Components" />
          </div>
        </div>
      </section>
    </>
  );
}
