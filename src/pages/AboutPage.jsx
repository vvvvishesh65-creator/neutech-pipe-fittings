import React from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  MapPin,
  Boxes,
  ShieldCheck,
  Layers,
  Ruler,
  Headphones,
  Factory,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  FlaskConical,
  Pill,
  Utensils,
  Ship,
  Zap,
  Cog,
  Droplets,
  Wrench,
  Globe,
  Calculator,
  FileSpreadsheet,
  BookOpen,
  MessageCircle,
  Phone,
  ClipboardCheck,
  SearchCheck,
  PackageCheck,
} from 'lucide-react';
import { COMPANY } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

const MILESTONES = [
  { icon: CalendarCheck, label: 'Established', value: '2014', color: '#0077e6' },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Rakhial Ind. Estate, Ahmedabad',
    color: '#0077e6',
  },
  {
    icon: Boxes,
    label: 'Product Focus',
    value: 'Pipes, Fittings & Flanges',
    color: '#0077e6',
  },
  {
    icon: ShieldCheck,
    label: 'Standards Focus',
    value: 'ASTM · ASME · DIN',
    color: '#43c59e',
  },
];

const WHY_CHOOSE_CARDS = [
  {
    icon: Layers,
    title: 'Product Specialization',
    desc: 'Focused expertise across stainless steel pipes, tubes, flanges, butt-weld fittings, and industrial piping components.',
  },
  {
    icon: FlaskConical,
    title: 'Material Knowledge',
    desc: 'Practical metallurgical understanding of stainless steel grades, material specifications, and industrial operating conditions.',
  },
  {
    icon: Boxes,
    title: 'Product Range',
    desc: 'Comprehensive range of elbows, tees, reducers, stub ends, flanges, valves, and fasteners for varied piping systems.',
  },
  {
    icon: Ruler,
    title: 'Dimensional Focus',
    desc: 'Careful attention to product dimensions, wall schedules (Sch 5S–XXS), and applicable technical tolerances.',
  },
  {
    icon: Headphones,
    title: 'Customer-Focused Service',
    desc: 'Supporting EPC contractors, OEM buyers, and plant engineers with technical information and prompt quotation support.',
  },
  {
    icon: Factory,
    title: 'Industrial Applications',
    desc: 'Piping components built to support chemical, pharmaceutical, food, oil & gas, marine, and general engineering lines.',
  },
];

const PRODUCT_EXPERTISE = [
  {
    title: 'Stainless Steel Pipes',
    img: '/assets/prod_pipes.jpg',
    desc: 'Process and structural stainless steel pipes for industrial fluid transport and plant utilities.',
    to: '/ss-pipes-tubes-ahmedabad',
  },
  {
    title: 'Stainless Steel Tubes',
    img: '/media/categories/ss_pipe_and_tubes_PaB3KpA.png',
    desc: 'Instrumentation, heat exchanger, and mirror-finished tubing with tight OD tolerances.',
    to: '/ss-instrumentation-polished-tubes',
  },
  {
    title: 'Seamless and Welded Pipes',
    img: '/assets/prod_pipes.jpg',
    desc: 'ASTM A312 seamless and welded ERW configurations across standard and heavy wall schedules.',
    to: '/ss-seamless-erw-pipes-ahmedabad',
  },
  {
    title: 'Long and Short Stub Ends',
    img: '/assets/prod_stubends.jpg',
    desc: 'ASME B16.9 Long Pattern and MSS SP-43 Short Pattern lap-joint stub ends for flanged spools.',
    to: '/ss-stub-ends-manufacturer-ahmedabad',
  },
  {
    title: 'Stainless Steel Elbows',
    img: '/assets/prod_elbows.jpg',
    desc: '45° and 90° Long Radius, Short Radius, and sanitary elbows with CNC-beveled weld ends.',
    to: '/product/90-elbow-ss304-ss304',
  },
  {
    title: 'Stainless Steel Tees',
    img: '/assets/prod_tees.jpg',
    desc: 'Equal and reducing tees engineered for reliable branch flow distribution in main headers.',
    to: '/product/equal-tee-ss304-ss304',
  },
  {
    title: 'Stainless Steel Reducers',
    img: '/assets/prod_reducers.jpg',
    desc: 'Concentric and eccentric butt-weld reducers for smooth inline pipeline diameter transitions.',
    to: '/product/reducer-concentric-ss316-ss316',
  },
  {
    title: 'Stainless Steel Flanges',
    img: '/media/categories/ss_flanges_9POrRwl.webp',
    desc: 'Weld-Neck, Slip-On, Blind, Socket-Weld, Lap-Joint, and Spectacle Blind industrial flanges.',
    to: '/ss-flanges-manufacturer-ahmedabad',
  },
  {
    title: 'Buttweld Fittings',
    img: '/media/categories/ss_pipe_fitting_uzSjUFN.jpg',
    desc: 'ASTM A403 / A815 bevel-ended elbows, tees, reducers, pipe caps, and stub ends.',
    to: '/ss-buttweld-fittings-ahmedabad',
  },
  {
    title: 'Forged Fittings',
    img: '/media/categories/ss_pipe_fitting_uzSjUFN.jpg',
    desc: 'High-pressure ASTM A182 socket-weld, screwed couplings, barrel/hex nipples, and weldolets.',
    to: '/ss-forged-weldolets-ahmedabad',
  },
  {
    title: 'Sheets, Plates and Coils',
    img: '/media/categories/Stainless_Steel_Sheets_Plates__Coils_zsYgGLI.png',
    desc: 'ASTM A240 2B, No.4 Satin, Mirror, Perforated sheets, chequered plates, and industrial coils.',
    to: '/ss-sheets-plates-coils-ahmedabad',
  },
  {
    title: 'Industrial Valves and Fasteners',
    img: '/media/categories/Stainless_Steel_Valves_VOFZb4Q.jpeg',
    desc: 'SS ball & gate valves paired with corrosion-resistant bolts, stud bolts, nuts, and pipe clamps.',
    to: '/ss-valves-manufacturer-ahmedabad',
  },
];

const GRADE_EXPERTISE = [
  {
    grade: 'SS 304',
    tag: 'Austenitic Workhorse',
    desc: 'Widely selected 18% Cr / 8% Ni grade offering balanced corrosion resistance and formability for food, water, and general process piping.',
  },
  {
    grade: 'SS 304L',
    tag: 'Low-Carbon Weld Grade',
    desc: 'Carbon capped at ≤0.03% to minimize carbide precipitation in heat-affected zones during fabrication of welded pipelines and vessels.',
  },
  {
    grade: 'SS 316',
    tag: 'Molybdenum Alloyed',
    desc: 'Enhanced with 2–3% molybdenum for improved pitting and crevice resistance in mild chloride, brine, and chemical environments.',
  },
  {
    grade: 'SS 316L',
    tag: 'Pharma & Marine Grade',
    desc: 'Extra-low-carbon molybdenum grade suited for welded chemical headers, coastal service, and hygienic pharmaceutical lines.',
  },
  {
    grade: 'SS 321',
    tag: 'Titanium Stabilized',
    desc: 'Stabilized with titanium to resist intergranular sensitization across elevated temperature cycles (approx. 425°C–815°C).',
  },
  {
    grade: 'SS 310S',
    tag: 'High-Temperature Service',
    desc: 'High chromium-nickel alloy designed for thermal oxidation resistance in boilers, furnace manifolds, and heat-recovery ducts.',
  },
  {
    grade: 'Duplex 2205',
    tag: 'Dual-Phase Specialty',
    desc: 'Ferritic-austenitic UNS S32205 alloy providing roughly double austenitic yield strength and strong chloride pitting resistance.',
    specialty: true,
  },
];

const SECTORS = [
  {
    icon: Factory,
    name: 'Oil and Gas',
    desc: 'Seamless pipes, weld-neck flanges, and butt-weld fittings for upstream and downstream utility manifolds.',
  },
  {
    icon: FlaskConical,
    name: 'Petrochemical',
    desc: 'High-pressure forged fittings, spectacle blinds, and heat-resistant alloy piping lines.',
  },
  {
    icon: Droplets,
    name: 'Chemical Processing',
    desc: 'Corrosion-resistant SS 316L, SS 904L, and Duplex 2205 components for acidic transfer loops.',
  },
  {
    icon: Pill,
    name: 'Pharmaceutical',
    desc: 'Clean, hygienic SS 316L tubing, Tri-Clamp ferrules, PTFE/EPDM gaskets, and stub-end assemblies.',
  },
  {
    icon: Utensils,
    name: 'Food and Beverage',
    desc: 'Sanitary 90° elbows, mirror-finished tubes, and SS 304 process piping built for washdown hygiene.',
  },
  {
    icon: Ship,
    name: 'Marine and Shipbuilding',
    desc: 'Molybdenum and Duplex piping solutions resisting salt spray and coastal chloride exposure.',
  },
  {
    icon: Zap,
    name: 'Power Generation',
    desc: 'Stabilized SS 321 and SS 310S components for steam, condenser, and boiler utility circuits.',
  },
  {
    icon: Cog,
    name: 'Industrial Machinery',
    desc: 'Precision bars, fasteners, pipe clamps, manifolds, and OEM skid piping assemblies.',
  },
  {
    icon: Droplets,
    name: 'Water Treatment',
    desc: 'Desalination, RO skid, and effluent treatment headers in SS 316L and Duplex 2205.',
  },
  {
    icon: Wrench,
    name: 'General Engineering',
    desc: 'Structural stainless sheets, plates, brackets, and industrial hardware for custom fabrication.',
  },
];

const QUALITY_STEPS = [
  {
    step: '01',
    icon: FlaskConical,
    title: 'Material Selection',
    desc: 'Matching stainless steel & duplex grades (304, 316L, 321, 2205) cleanly against service temperature and corrosion requirements.',
  },
  {
    step: '02',
    icon: ClipboardCheck,
    title: 'Product Specification Review',
    desc: 'Verifying nominal pipe size (NPS), schedule thickness, flange rating, and applicable ASTM / ASME codes prior to fulfillment.',
  },
  {
    step: '03',
    icon: Factory,
    title: 'Manufacturing & Sourcing',
    desc: 'Forming and sourcing pipes, butt-weld fittings, and flanges with attention to wall uniformity and weld-bevel preparation.',
  },
  {
    step: '04',
    icon: Ruler,
    title: 'Dimensional Verification',
    desc: 'Checking outside diameter, center-to-end dimensions, bolt-hole pitch, and thread accuracy against ASME dimensional tables.',
  },
  {
    step: '05',
    icon: SearchCheck,
    title: 'Final Product Inspection',
    desc: 'Visual surface checks, heat/grade marking review, and documentation support before export or domestic dispatch.',
  },
  {
    step: '06',
    icon: PackageCheck,
    title: 'Customer Enquiry & Support',
    desc: 'Responsive technical clarification, quotation preparation, and protective packaging coordination from Ahmedabad.',
  },
];

const TARGET_MARKETS = [
  'India',
  'Canada',
  'United States',
  'United Kingdom',
  'Germany',
  'UAE',
  'Saudi Arabia',
  'Australia',
];

const ENGINEERING_CARDS = [
  {
    icon: Calculator,
    title: 'Pipe Weight Calculator',
    desc: 'Calculate unit kg/m, per-piece weight, and metric tons by OD, wall thickness, length, and alloy density.',
    to: '/engineering#calculator',
  },
  {
    icon: Layers,
    title: 'Stainless Steel Grade Comparison',
    desc: 'Compare SS 304, 304L, 316, 316L, 321, 347, 904L, and Duplex 2205 industrial suitability.',
    to: '/engineering#composition',
  },
  {
    icon: FileSpreadsheet,
    title: 'Chemical Composition Chart',
    desc: 'Reference ASTM / AISI Chromium, Nickel, Molybdenum, Carbon, and Nitrogen elemental limits.',
    to: '/engineering#composition',
  },
  {
    icon: Ruler,
    title: 'Pipe Size & Schedule Chart',
    desc: 'ASME B36.19M & B36.10M outer diameter and wall thickness chart across Sch 5S to Sch XXS.',
    to: '/engineering#schedule',
  },
  {
    icon: Cog,
    title: 'Buttweld vs Forged Dimension Guide',
    desc: 'Side-by-side comparison of ASME B16.9 schedule fittings vs ASME B16.11 pressure-class fittings.',
    to: '/engineering#guides',
  },
  {
    icon: BookOpen,
    title: 'Technical Blog & Engineering FAQs',
    desc: 'In-depth selection articles on elbows, stub ends, flanges, valves, and piping BOM accuracy.',
    to: '/blogs',
  },
];

export default function AboutPage({ onOpenQuote }) {
  return (
    <div className="about-page-wrap">
      {/* 3. HERO SECTION */}
      <header className="inner-hero about-hero-enhanced">
        <div
          className="about-hero-bg"
          style={{ backgroundImage: `url('${assetUrl('/assets/cover_hero.jpg')}')` }}
        />
        <div className="w-container about-hero-inner">
          <div className="breadcrumb-line" style={{ marginBottom: 14 }}>
            <Link to="/">Home</Link> / About Neutech Pipe Fittings LLP
          </div>
          <h1>About Neutech Pipe Fittings LLP</h1>
          <p className="about-hero-subtitle">
            Engineering Precision. Delivering Industrial Piping Solutions.
          </p>
          <p className="about-hero-copy">
            Based in Ahmedabad, Gujarat, India, Neutech Pipe Fittings specializes in{' '}
            <Link to="/ss-pipes-tubes-ahmedabad" className="about-inline-link">
              Stainless Steel Pipes
            </Link>
            , tubes,{' '}
            <Link to="/ss-buttweld-fittings-ahmedabad" className="about-inline-link">
              Stainless Steel Pipe Fittings
            </Link>
            ,{' '}
            <Link to="/ss-flanges-manufacturer-ahmedabad" className="about-inline-link">
              Stainless Steel Flanges
            </Link>{' '}
            and related piping solutions. We focus on material quality, dimensional accuracy and
            dependable solutions for demanding industrial applications.
          </p>
        </div>
      </header>

      {/* 4 & 5. COMPANY STORY & MILESTONES */}
      <section className="intro-section">
        <div className="w-container intro-grid">
          <div className="intro-copy">
            <h2 className="section-title-cap">Our Story &amp; Engineering Commitment</h2>
            <p>
              <strong>Neutech Pipe Fittings LLP</strong> is an{' '}
              <strong>Ahmedabad-based industrial piping products company</strong> specializing in{' '}
              <strong>stainless steel pipes, tubes and precision-engineered pipe fittings</strong>.
            </p>
            <p>
              Our focus is on serving industrial requirements through a comprehensive range of
              stainless steel products, including{' '}
              <Link to="/product/90-elbow-ss304-ss304" className="about-text-link">
                Stainless Steel Elbows
              </Link>
              ,{' '}
              <Link to="/product/equal-tee-ss304-ss304" className="about-text-link">
                Stainless Steel Tees
              </Link>
              ,{' '}
              <Link to="/product/reducer-concentric-ss316-ss316" className="about-text-link">
                Stainless Steel Reducers
              </Link>
              ,{' '}
              <Link to="/ss-stub-ends-manufacturer-ahmedabad" className="about-text-link">
                Stainless Steel Stub Ends
              </Link>
              ,{' '}
              <Link to="/ss-flanges-manufacturer-ahmedabad" className="about-text-link">
                Stainless Steel Flanges
              </Link>
              , pipes and other industrial piping components.
            </p>
            <p>
              We understand that every industrial piping system requires{' '}
              <strong>
                careful material selection, dimensional accuracy and dependable product quality
              </strong>
              .
            </p>
            <p>
              From stainless steel grades such as{' '}
              <strong>SS 304, SS 304L, SS 316 and SS 316L</strong> to specialized{' '}
              <strong>duplex stainless steel solutions</strong>, we aim to provide products suited
              to a wide range of industrial applications.
            </p>
            <p>
              Our commitment is to combine{' '}
              <strong>product knowledge, manufacturing expertise and customer-focused service</strong>{' '}
              to support industrial projects in <strong>India and international markets</strong>.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 26 }}>
              <Link to="/products" className="btn-enrich btn-navy">
                Explore Our Products <ArrowRight size={15} />
              </Link>
              <button
                type="button"
                className="btn-gold-pill"
                style={{ height: 52, padding: '0 26px', borderRadius: 4 }}
                onClick={() => onOpenQuote('About Us — Piping Product Inquiry')}
              >
                Request a Quote
              </button>
            </div>
          </div>

          <div>
            <div className="offer-card" style={{ borderTop: '4px solid var(--gold)' }}>
              <div className="offer-card-label">Company Highlights &amp; Profile:</div>
              <div className="offer-list">
                {MILESTONES.map((m) => {
                  const Icon = m.icon;
                  return (
                    <div key={m.label} className="offer-item">
                      <div className="offer-item-left">
                        <Icon size={20} color={m.color} />
                        <span>{m.label}</span>
                      </div>
                      <strong style={{ color: 'var(--navy-dark)', textAlign: 'right' }}>
                        {m.value}
                      </strong>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="cert-badge-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <CheckCircle2 size={28} color="#43c59e" style={{ flexShrink: 0 }} />
                <strong>AHMEDABAD INDUSTRIAL PIPING SPECIALIST · EST. {COMPANY.established}</strong>
              </div>
              <div className="cert-pill-blue">
                EST.
                <br />
                {COMPANY.established}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE NEUTECH */}
      <section className="grades-strip">
        <div className="w-container">
          <h2 className="thin-heading dark" style={{ fontWeight: 900 }}>
            Why Choose Neutech Pipe Fittings?
          </h2>
          <p className="thin-sub dark">
            Focused on stainless steel product knowledge, dimensional consistency, and dependable
            buyer support
          </p>
          <div className="about-grid-3">
            {WHY_CHOOSE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="about-feature-card">
                  <div className="about-icon-box">
                    <Icon size={22} color="#1a265c" />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. OUR PRODUCT EXPERTISE */}
      <section className="products-section">
        <div className="w-container">
          <h2 className="thin-heading dark" style={{ fontWeight: 900 }}>
            Our Stainless Steel Product Expertise
          </h2>
          <p className="thin-sub dark">
            Explore core piping product lines manufactured and supplied by {COMPANY.legalName}
          </p>

          <div className="products-grid-4">
            {PRODUCT_EXPERTISE.map((prod) => (
              <article key={prod.title} className="prod-card">
                <div className="prod-card-media">
                  <img src={assetUrl(prod.img)} alt={prod.title} loading="lazy" />
                </div>
                <div className="prod-card-body">
                  <div>
                    <h3 className="prod-card-title">{prod.title}</h3>
                    <p className="prod-card-desc">{prod.desc}</p>
                  </div>
                  <div className="prod-card-actions">
                    <Link to={prod.to} className="btn-enrich btn-navy">
                      View Product
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. MATERIAL AND GRADE EXPERTISE */}
      <section className="grades-strip">
        <div className="w-container">
          <h2 className="thin-heading dark" style={{ fontWeight: 900 }}>
            Stainless Steel Grades &amp; Material Expertise
          </h2>
          <p className="thin-sub dark">
            Selecting suitable austenitic and duplex alloys for corrosion resistance, chemical
            compatibility, and operating temperatures (availability confirmed upon enquiry)
          </p>

          <div className="about-grades-grid">
            {GRADE_EXPERTISE.map((g) => (
              <article
                key={g.grade}
                className={`grade-box ${g.specialty ? 'specialty' : ''}`}
                style={{ textAlign: 'left', padding: 22 }}
              >
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    color: g.specialty ? '#0d6e5e' : 'var(--logo-blue)',
                    letterSpacing: '0.06em',
                  }}
                >
                  {g.tag}
                </span>
                <h3 style={{ fontSize: '1.22rem', fontWeight: 900, color: 'var(--navy-dark)', margin: '4px 0 8px' }}>
                  {g.grade}
                </h3>
                <p style={{ fontSize: '0.88rem', lineHeight: 1.58 }}>{g.desc}</p>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 30 }}>
            <Link to="/engineering#composition" className="btn-enrich btn-navy">
              Explore Stainless Steel Material Grades <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. INDUSTRIES WE SERVE */}
      <section className="browser-section" style={{ padding: '72px 0' }}>
        <div className="w-container">
          <h2 className="thin-heading dark" style={{ fontWeight: 900 }}>
            Supporting Diverse Industrial Sectors
          </h2>
          <p className="thin-sub dark">
            Supplying corrosion-resistant pipes, butt-weld fittings, and flanges across critical
            industrial processes
          </p>

          <div className="about-sectors-grid">
            {SECTORS.map((s) => {
              const Icon = s.icon;
              return (
                <article key={s.name} className="about-sector-card">
                  <div className="about-icon-box small">
                    <Icon size={19} color="#0077e6" />
                  </div>
                  <h3>{s.name}</h3>
                  <p>{s.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. MISSION AND VISION */}
      <section className="grades-strip">
        <div className="w-container">
          <div className="browser-grid">
            <div className="offer-card" style={{ borderTop: '4px solid var(--gold)', padding: 34 }}>
              <h2
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 900,
                  color: 'var(--navy-dark)',
                  marginBottom: 14,
                }}
              >
                OUR MISSION
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--text-main)', lineHeight: 1.75 }}>
                To provide dependable stainless steel piping products and industrial fittings by
                focusing on material quality, dimensional precision, product knowledge and customer
                satisfaction. We aim to support industrial requirements with practical and reliable
                piping solutions.
              </p>
            </div>
            <div
              className="offer-card"
              style={{ borderTop: '4px solid var(--logo-blue)', padding: 34 }}
            >
              <h2
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 900,
                  color: 'var(--navy-dark)',
                  marginBottom: 14,
                }}
              >
                OUR VISION
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--text-main)', lineHeight: 1.75 }}>
                To strengthen Neutech Pipe Fittings as a recognized name in the stainless steel
                piping industry by continuously improving our product range, technical knowledge,
                customer service and international business capabilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. QUALITY AND ENGINEERING APPROACH */}
      <section className="products-section" style={{ padding: '72px 0' }}>
        <div className="w-container">
          <h2 className="thin-heading dark" style={{ fontWeight: 900 }}>
            Our Approach to Quality and Engineering
          </h2>
          <p className="thin-sub dark">
            Structured review from alloy selection and ASTM / ASME specification matching through
            dimensional verification and dispatch
          </p>

          <div className="about-process-grid">
            {QUALITY_STEPS.map((q) => {
              const Icon = q.icon;
              return (
                <article key={q.step} className="about-process-card">
                  <div className="about-process-top">
                    <span className="about-step-num">{q.step}</span>
                    <Icon size={20} color="#0077e6" />
                  </div>
                  <h3>{q.title}</h3>
                  <p>{q.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. GLOBAL BUSINESS VISION */}
      <section className="grades-strip">
        <div className="w-container">
          <div className="intro-grid" style={{ alignItems: 'center' }}>
            <div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  color: 'var(--gold-dark)',
                  letterSpacing: '0.08em',
                  marginBottom: 8,
                }}
              >
                <Globe size={15} /> Global Business Vision
              </span>
              <h2 className="section-title-cap" style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.15rem)' }}>
                Connecting Industrial Buyers with Reliable Piping Solutions
              </h2>
              <p style={{ color: 'var(--text-main)', lineHeight: 1.72, marginBottom: 14 }}>
                From our manufacturing and operational base in Ahmedabad, Gujarat,{' '}
                <strong>{COMPANY.legalName}</strong> is focused on supporting domestic industrial
                requirements across India as well as international buyer enquiries seeking
                ASTM/ASME-compliant stainless steel pipes and fittings.
              </p>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.65 }}>
                We actively engage industrial procurement teams and engineering buyers across
                priority business development regions.
              </p>
            </div>

            <div className="offer-card" style={{ borderTop: '4px solid var(--navy-cta)' }}>
              <div className="offer-card-label" style={{ fontWeight: 800, color: 'var(--navy-dark)' }}>
                Target Business Markets:
              </div>
              <div className="about-markets-grid">
                {TARGET_MARKETS.map((country) => (
                  <div key={country} className="about-market-chip">
                    <Globe size={14} color="#0077e6" />
                    <span>{country}</span>
                  </div>
                ))}
              </div>
              <div
                style={{
                  marginTop: 20,
                  paddingTop: 18,
                  borderTop: '1px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <strong style={{ color: 'var(--navy-dark)', fontSize: '0.96rem' }}>
                  Looking for Industrial Stainless Steel Pipes and Fittings?
                </strong>
                <button
                  type="button"
                  className="btn-gold-pill"
                  onClick={() => onOpenQuote('International Piping & Fittings Enquiry')}
                >
                  Send International Enquiry <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. ENGINEERING HUB */}
      <section className="browser-section" style={{ padding: '72px 0' }}>
        <div className="w-container">
          <h2 className="thin-heading dark" style={{ fontWeight: 900 }}>
            Engineering Resources for Smarter Industrial Decisions
          </h2>
          <p className="thin-sub dark">
            Our{' '}
            <Link to="/engineering" className="about-text-link">
              Engineering Hub
            </Link>{' '}
            and{' '}
            <Link to="/blogs" className="about-text-link">
              Technical Blog
            </Link>{' '}
            equip engineers and procurement professionals with practical pipe weight calculations,
            schedule charts, and alloy references
          </p>

          <div className="about-grid-3">
            {ENGINEERING_CARDS.map((ec) => {
              const Icon = ec.icon;
              return (
                <Link key={ec.title} to={ec.to} className="about-feature-card link-card">
                  <div className="about-icon-box">
                    <Icon size={21} color="#1a265c" />
                  </div>
                  <h3>{ec.title}</h3>
                  <p>{ec.desc}</p>
                  <span className="about-card-cta">
                    Open Reference <ChevronRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link to="/engineering" className="btn-enrich btn-navy">
              Explore Engineering Hub <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 14. FULL-WIDTH NAVY CTA SECTION */}
      <section className="about-cta-navy">
        <div className="w-container" style={{ textAlign: 'center', maxWidth: 820 }}>
          <h2>Looking for Reliable Stainless Steel Pipes and Pipe Fittings?</h2>
          <p>
            Connect with Neutech Pipe Fittings for product information, technical specifications and
            industrial piping enquiries.
          </p>
          <div className="about-cta-actions">
            <button
              type="button"
              className="btn-gold-pill"
              style={{ height: 50, padding: '0 28px' }}
              onClick={() => onOpenQuote('About Us — Piping Enquiry')}
            >
              Request a Quote <ArrowRight size={15} />
            </button>
            <Link to="/contact" className="btn-enrich btn-mint" style={{ height: 50, borderRadius: 999 }}>
              <Phone size={15} /> Contact Neutech
            </Link>
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-enrich btn-navy"
              style={{
                height: 50,
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.28)',
              }}
            >
              <MessageCircle size={15} /> WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
