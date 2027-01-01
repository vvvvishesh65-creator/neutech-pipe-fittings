export const COMPANY = {
  name: 'NEUTECH PIPE FITTINGS',
  legalName: 'Neutech Pipe Fittings LLP',
  siteUrl: 'https://neutech-pipe-fittings.netlify.app',
  tagline: 'Stainless Steel & Duplex Specialist',
  established: '2014',
  locationBadge: 'Rakhial, Ahmedabad · Est. 2014',
  phone: '+91 8460758259',
  phoneHref: 'tel:+918460758259',
  email: 'neutechpipesfittings@gmail.com',
  whatsappUrl: 'https://wa.me/918460758259',
  address: '14 DURGA IND ESTATE NAGARVEL HANUMAN ROAD RAKHIAL AHMEDABAD - 380 023',
  streetAddress: '14 DURGA IND ESTATE NAGARVEL HANUMAN ROAD RAKHIAL',
  cityPostal: 'Ahmedabad - 380 023, Gujarat, India',
  logo: '/media/company/ChatGPT_Image_May_19_2025_03_46_51_PM.png',
  cataloguePdf: '/assets/Neutech_Pipe_Fittings_Catalogue_2026.pdf',
  catalogueTitle: '2026 Engineering Catalogue (PDF)',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55848.6159401373!2d72.55468014863281!3d23.01504080000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8790ab019411%3A0x3deae53e8bb43f09!2sNeutech%20pipe%20fittings%20LLP!5e1!3m2!1sen!2sin!4v1772717485643!5m2!1sen!2sin',
  businessHours: [
    'Monday - Saturday: 9:00 AM - 8:00 PM',
    'Sunday: 10:00 AM - 1:00 PM',
  ],
  socials: [
    {
      label: 'Facebook',
      url: 'https://www.facebook.com/Neutech-Pipe-Fittings-100878441644942',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/company/neutech-pipe-fittings/',
    },
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/neutechpipefittings/',
    },
    {
      label: 'WhatsApp',
      url: 'https://wa.me/918460758259',
    },
  ],
};

export const NAV_ITEMS = [
  { label: 'Home', to: '/', end: true },
  { label: 'About us', to: '/about' },
  {
    label: 'Products',
    to: '/products',
    children: [
      { label: 'All Industrial Products (253)', to: '/products' },
      { label: 'SS Pipes & Tubes', to: '/products?category=Stainless+Steel+Pipes+%26+Tubes' },
      { label: 'SS Pipe Fittings', to: '/products?category=Stainless+Steel+Pipe+Fittings' },
      { label: 'Forged Pipe Fittings', to: '/products?category=Forged+Pipe+Fittings' },
      { label: 'MS & Carbon Steel Fittings', to: '/products?category=MS+%26+Carbon+Steel+Pipe+Fittings' },
      { label: 'GI Pipes & Fittings', to: '/products?category=GI+Pipes+%26+Fittings' },
      { label: 'SS Flanges & Valves', to: '/products?category=Stainless+Steel+Flanges' },
      { label: 'SS Strainers & Y-Strainers', to: '/products?category=Industrial+Strainers+%26+Y-Strainers' },
      { label: 'SS Wiremesh & Angles', to: '/products?category=SS+Wiremesh+%26+Structural+Sections' },
      { label: 'Specialty & Duplex 2205', to: '/products?category=Specialty+Products' },
    ],
  },
  {
    label: 'Engineering',
    to: '/engineering',
    children: [
      { label: 'SS Pipe Weight Calculator', to: '/engineering#calculator' },
      { label: 'Chemical Composition & Grades', to: '/engineering#composition' },
      { label: 'ASME B36.19M Pipe Chart', to: '/engineering#schedule' },
      { label: 'Buttweld vs Forged Guide', to: '/engineering#guides' },
      { label: 'Technical Blogs & Insights', to: '/blogs' },
      { label: 'Technical FAQs', to: '/engineering#faqs' },
    ],
  },
  { label: 'Blogs', to: '/blogs' },
  {
    label: 'Download Catalogue',
    href: '/assets/Neutech_Pipe_Fittings_Catalogue_2026.pdf',
    download: true,
  },
  { label: 'Contact us', to: '/contact' },
];

export const HERO_SLIDES = [
  {
    img: '/assets/cover_hero.jpg',
    alt: 'Stainless steel pipes and industrial process piping plant in Ahmedabad, Gujarat',
    titleLines: ['STAINLESS STEEL', 'PIPING', 'SOLUTIONS'],
    subtitle: 'ASTM A312 & A403 MANUFACTURER & SUPPLIER IN AHMEDABAD — ENGINEERED FOR PRECISION',
  },
  {
    img: '/assets/v2_cover_arch.jpg',
    alt: 'Duplex 2205 stainless steel pipe caps and long stub ends engineered by Neutech',
    titleLines: ['DUPLEX 2205', 'CAPS & STUB', 'ENDS'],
    subtitle: 'ASME B16.9 CORROSION-RESISTANT BUTTWELD FITTINGS FOR CHEMICAL & OFFSHORE PLANTS',
  },
  {
    img: '/assets/hero_pipes_rack.jpg',
    alt: 'Seamless and ERW SS 304 and SS 316L stainless steel pipes stocked in warehouse',
    titleLines: ['SEAMLESS & ERW', 'SS 304 / 316L', 'PIPES'],
    subtitle: 'SCHEDULE 10S TO 160 PIPES & TUBES WITH EN 10204 3.1 MILL TEST CERTIFICATES',
  },
  {
    img: '/media/poster.png',
    alt: 'ASME B16.5 stainless steel weld neck flanges and API 598 industrial valves',
    titleLines: ['ASME B16.5', 'FLANGES & API', 'VALVES'],
    subtitle: 'CLASS 150 TO 2500 WNRF, SORF & BLIND FLANGES WITH BALL, GATE & CHECK VALVES',
  },
  {
    img: '/assets/qa_manufacturing.jpg',
    alt: 'Precision CNC machined stainless steel elbows, tees, reducers and forged fittings',
    titleLines: ['BUTTWELD &', 'FORGED PIPE', 'FITTINGS'],
    subtitle: '90° ELBOWS, EQUAL TEES, REDUCERS & ASME B16.11 SOCKET WELD FITTINGS',
  },
  {
    img: '/assets/hero_warehouse_stock.jpg',
    alt: 'Neutech Pipe Fittings Ahmedabad stockyard with SS coils, plates, MS, CS and GI pipes',
    titleLines: ['253+ INDUSTRIAL', 'PIPING', 'PRODUCTS'],
    subtitle: 'ONE-STOP PARTNER FOR SS, DUPLEX, MS, CARBON STEEL, GI PIPES & SS WIREMESH',
  },
];

export const CATEGORY_SHOWCASE = [
  {
    key: 'pipes',
    tabLabel: 'Pipes & Tubes',
    title: 'SS Pipes & Tubes',
    desc: 'Seamless, welded, and ERW stainless steel pipes & tubes (ASTM A312 / A358 / A790) from 1/2" to 48" NB in SS 304, 316L, 321, and Duplex 2205.',
    img: '/assets/prod_pipes.jpg',
    to: '/products?category=Stainless+Steel+Pipes+%26+Tubes',
  },
  {
    key: 'fittings',
    tabLabel: 'Pipe Fittings',
    title: 'SS Pipe Fittings',
    desc: '90° & 45° Elbows, Equal & Reducing Tees, Concentric & Eccentric Reducers, Stub Ends, Weldolets & Nipples per ASME B16.9 / ASTM A403.',
    img: '/assets/prod_elbows.jpg',
    to: '/products?category=Stainless+Steel+Pipe+Fittings',
  },
  {
    key: 'flanges',
    tabLabel: 'SS Flanges',
    title: 'Stainless Steel Flanges',
    desc: 'Weld-Neck, Slip-On, Blind, Socket-Weld, Lap-Joint & Spectacle Blind flanges conforming to ASME B16.5 & DIN EN 1092-1.',
    img: '/media/hq/ss-flanges.jpg',
    to: '/products?category=Stainless+Steel+Flanges',
  },
  {
    key: 'sheets',
    tabLabel: 'Sheets & Coils',
    title: 'Sheets, Plates & Coils',
    desc: 'Cold-rolled 2B, BA Mirror, No.4 Satin, Perforated & Hot-Rolled Chequered Plates in SS 304, 316, 321 & 904L (ASTM A240).',
    img: '/media/categories/Stainless_Steel_Sheets_Plates__Coils_zsYgGLI.png',
    to: '/products?category=Stainless+Steel+Sheets%2C+Plates+%26+Coils',
  },
  {
    key: 'rods',
    tabLabel: 'Rods & Bars',
    title: 'Rods, Bars & Wires',
    desc: 'Precision-drawn Round Bars, Hex Bars, Flat Bars, Bright Bars, Wire Rods & Spring Wire Coils conforming to ASTM A276 & A479.',
    img: '/media/categories/Stainless_Steel_Rods_Bars__Wires_MzkDTYK.webp',
    to: '/products?category=Stainless+Steel+Rods%2C+Bars+%26+Wires',
  },
  {
    key: 'fasteners',
    tabLabel: 'Fasteners',
    title: 'Stainless Steel Fasteners',
    desc: 'Heavy Hex Bolts, Anchor Bolts, Stud Bolts, Lock Nuts, Machine Screws, Washers & Threaded Rods in ASTM A193 B8/B8M & A194.',
    img: '/media/hq/ss-fasteners.jpg',
    to: '/products?category=Stainless+Steel+Fasteners',
  },
  {
    key: 'valves',
    tabLabel: 'SS Valves',
    title: 'Industrial SS Valves',
    desc: 'Investment-cast SS 304 & SS 316 Ball Valves and API-tested Gate Valves with PTFE seating and high-pressure sealing.',
    img: '/media/hq/ss-valves.jpg',
    to: '/products?category=Stainless+Steel+Valves',
  },
  {
    key: 'strainers',
    tabLabel: 'Strainers',
    title: 'Strainers & Y-Strainers',
    desc: 'Flanged, Screwed & Socket Weld Y-Strainers, Simplex/Duplex Basket Strainers & Conical Line Strainers in SS 304, 316L, Duplex 2205 & CS WCB.',
    img: '/media/expanded/ss-y-strainer.jpg',
    to: '/products?category=Industrial+Strainers+%26+Y-Strainers',
  },
  {
    key: 'forged',
    tabLabel: 'Forged Fittings',
    title: 'Forged Pipe Fittings',
    desc: 'High-pressure ASME B16.11 Socket Weld & Threaded (NPT/BSP) Elbows, Tees, Unions, Couplings & Bushings in 2000#, 3000# & 6000# ratings.',
    img: '/media/expanded/ss-forged-fittings.jpg',
    to: '/products?category=Forged+Pipe+Fittings',
  },
  {
    key: 'mscs',
    tabLabel: 'MS & CS Fittings',
    title: 'MS & Carbon Steel Fittings',
    desc: 'ASTM A234 WPB Carbon Steel & Mild Steel Seamless/ERW Elbows, Tees, Reducers, Flanges & Pipes for steam, oil, gas, and heavy utilities.',
    img: '/media/expanded/ms-cs-pipes.jpg',
    to: '/products?category=MS+%26+Carbon+Steel+Pipe+Fittings',
  },
  {
    key: 'gi',
    tabLabel: 'GI Pipes',
    title: 'GI Pipes & Fittings',
    desc: 'Hot-dip Galvanized Iron (GI) Class A/B/C round & square pipes, elbows, tees, sockets & unions conforming to IS 1239 for water & fire lines.',
    img: '/media/expanded/gi-pipes.jpg',
    to: '/products?category=GI+Pipes+%26+Fittings',
  },
  {
    key: 'wiremesh',
    tabLabel: 'Wiremesh & Angles',
    title: 'SS Wiremesh & Structural',
    desc: 'Woven SS 304/316 Wiremesh, Welded Mesh, Perforated Sheets, SS Angles, Channels & Structural Sections for filtration and industrial fabrication.',
    img: '/media/expanded/ss-wiremesh.jpg',
    to: '/products?category=SS+Wiremesh+%26+Structural+Sections',
  },
  {
    key: 'clamps',
    tabLabel: 'Clamps',
    title: 'Clamps & Supports',
    desc: 'Heavy-Duty U-Clamps, Beam Clamps, Saddle Clamps, Insulated Pipe Clamps, Sanitary Clamps & Pipe Hanger Brackets.',
    img: '/media/hq/ss-clamps.jpg',
    to: '/products?category=Stainless+Steel+Clamps+%26+Supports',
  },
  {
    key: 'fabrication',
    tabLabel: 'Fabrication',
    title: 'Fabrication Components',
    desc: 'Custom SS Storage Tanks (1000L/2000L), 4-Way & 6-Port Manifolds, NEMA/IP Control Enclosures & Perforated Trays.',
    img: '/media/categories/sheet-metal-fabrication-components_Ceyzal0.jpg',
    to: '/products?category=Stainless+Steel+Fabrication+Components',
  },
  {
    key: 'specialty',
    tabLabel: 'Specialty / 2205',
    title: 'Specialty & Duplex 2205',
    desc: 'Flagship Duplex 2205 Pipe Caps & Long/Short Stub Ends plus Pharma Tri-Clamp Ferrules, PTFE/EPDM Gaskets & Hose Barbs.',
    img: '/assets/prod_caps.jpg',
    to: '/products?category=Specialty+Products',
  },
];

export const WHY_INVEST_GALLERY = [
  { img: '/assets/prod_pipes.jpg', label: 'Stainless Steel Pipes' },
  { img: '/assets/prod_elbows.jpg', label: 'Butt-Weld Elbows' },
  { img: '/assets/prod_stubends.jpg', label: 'Long & Short Stub Ends' },
  { img: '/assets/prod_reducers.jpg', label: 'Concentric & Eccentric Reducers' },
  { img: '/assets/prod_caps.jpg', label: 'Duplex 2205 Pipe Caps' },
  { img: '/assets/prod_tees.jpg', label: 'Equal & Reducing Tees' },
];

export const FEATURES_6 = [
  {
    icon: 'shield',
    title: 'Corrosion-Free',
    desc: 'Manufactured in SS 304, 316, 321, 904L & Duplex 2205—resisting rust, pitting, acids, and harsh thermal cycles.',
  },
  {
    icon: 'check',
    title: '99% Quality Assured',
    desc: 'Every fitting undergoes strict dimensional inspection, visual checks, hydrostatic testing, and PMI verification on request.',
  },
  {
    icon: 'ruler',
    title: 'Custom Sizing & OEM',
    desc: 'Standard inventory from 1/2" to 48" NB (Sch 5S–XXS), plus custom bores and non-standard components built to drawing.',
  },
  {
    icon: 'boxes',
    title: '1000+ Product Range',
    desc: 'Single-source partner for pipes, fittings, ANSI/DIN flanges, industrial valves, clamps, sheets, rods, and fasteners.',
  },
  {
    icon: 'history',
    title: '20+ Years Experience',
    desc: 'Deep metallurgical and forming expertise in Ahmedabad serving EPC contractors, pharma plants, and oil & gas buyers.',
  },
  {
    icon: 'pricing',
    title: 'Cost-Efficient Supply',
    desc: 'Direct manufacturer pricing with zero middlemen—optimized for bulk wholesale orders and repeat industrial supply.',
  },
];

export const GRADES = [
  {
    name: 'SS 304 / 304L',
    desc: 'Versatile austenitic grade for general process, food & structural piping',
  },
  {
    name: 'SS 316 / 316L',
    desc: 'Molybdenum-alloyed for pharmaceutical, chemical & chloride service',
  },
  {
    name: 'SS 321 / 347',
    desc: 'Titanium/Niobium stabilized for elevated-temperature applications',
  },
  {
    name: '★ Duplex 2205',
    desc: 'Dual-phase alloy with 2× yield strength & high pitting resistance',
    specialty: true,
  },
  {
    name: 'SS 904L',
    desc: 'Super-austenitic high-nickel alloy for severe acid environments',
  },
];

export const INDUSTRIES = [
  { key: 'oil', title: 'Oil & Gas', sub: 'Petrochemical lines' },
  { key: 'chemical', title: 'Chemical', sub: 'Corrosion-resistant' },
  { key: 'food', title: 'Food & Beverage', sub: 'Hygienic SS lines' },
  { key: 'pharma', title: 'Pharmaceutical', sub: 'High-purity sanitary' },
  { key: 'marine', title: 'Marine', sub: 'Saltwater resistant' },
  { key: 'construction', title: 'Construction', sub: 'Structural SS parts' },
];

export const TESTIMONIALS = [
  {
    img: '/assets/prod_caps.jpg',
    name: 'Oil & Gas EPC Procurement',
    loc: '4.8 / 5 Rating • 150+ Verified Client Reviews',
    quote:
      '"Neutech Pipe Fittings delivers exceptional dimensional accuracy on Duplex 2205 pipe caps and butt-weld fittings. Every batch arrives with full EN 10204 3.1 traceability and on-schedule dispatch from Ahmedabad."',
  },
  {
    img: '/assets/prod_stubends.jpg',
    name: 'Pharmaceutical Process Systems',
    loc: '800+ Happy Industrial Clients',
    quote:
      '"Their Long and Short Stub Ends in SS 316L make line dismantling and CIP maintenance effortless. Consistent lap-face finish and direct manufacturer pricing make Neutech our preferred supplier."',
  },
  {
    img: '/assets/prod_tees.jpg',
    name: 'Chemical & Power Generation',
    loc: '1000+ Stainless Steel Products Range',
    quote:
      '"From seamless ASTM A312 pipes and flanges to industrial valves and reducing tees, Neutech serves as a reliable single-source partner with 20+ years of stainless steel manufacturing experience."',
  },
];

export const NB_PRESETS = [
  { label: 'Custom OD', od: '' },
  { label: '1/2" NB (21.3 mm)', od: '21.3' },
  { label: '3/4" NB (26.7 mm)', od: '26.7' },
  { label: '1" NB (33.4 mm)', od: '33.4' },
  { label: '1.5" NB (48.3 mm)', od: '48.3' },
  { label: '2" NB (60.3 mm)', od: '60.3' },
  { label: '3" NB (88.9 mm)', od: '88.9' },
  { label: '4" NB (114.3 mm)', od: '114.3' },
  { label: '6" NB (168.3 mm)', od: '168.3' },
  { label: '8" NB (219.1 mm)', od: '219.1' },
];

export const DENSITY_OPTIONS = [
  { label: 'SS 304 / 304L / 321 (7.93 g/cm³)', value: '7.93' },
  { label: 'SS 316 / 316L / 310S (7.98 g/cm³)', value: '7.98' },
  { label: 'Duplex S32205 / 2205 (7.80 g/cm³)', value: '7.80' },
  { label: 'Carbon / Mild Steel (7.85 g/cm³)', value: '7.85' },
];

export const COMPOSITION_ROWS = [
  { grade: 'SS 304', c: '0.08', cr: '18.0 – 20.0', ni: '8.0 – 10.5', mo: '—', mn: '2.00', si: '0.75', apps: 'General industrial piping, food & architectural' },
  { grade: 'SS 304L', c: '0.03', cr: '18.0 – 20.0', ni: '8.0 – 12.0', mo: '—', mn: '2.00', si: '0.75', apps: 'Heavy welded structures & chemical lines' },
  { grade: 'SS 316', c: '0.08', cr: '16.0 – 18.0', ni: '10.0 – 14.0', mo: '2.0 – 3.0', mn: '2.00', si: '0.75', apps: 'Coastal marine, chemical & chloride resistance' },
  { grade: 'SS 316L', c: '0.03', cr: '16.0 – 18.0', ni: '10.0 – 14.0', mo: '2.0 – 3.0', mn: '2.00', si: '0.75', apps: 'Pharma, BPE sanitary, desalination & welded marine' },
  { grade: 'SS 309 / 309S', c: '0.08', cr: '22.0 – 24.0', ni: '12.0 – 15.0', mo: '—', mn: '2.00', si: '1.00', apps: 'High-temperature furnace & heat-treatment parts' },
  { grade: 'SS 310 / 310S', c: '0.08', cr: '24.0 – 26.0', ni: '19.0 – 22.0', mo: '—', mn: '2.00', si: '1.50', apps: 'Extreme heat resistance up to 1100°C boilers' },
  { grade: 'SS 321 / 321H', c: '0.08', cr: '17.0 – 19.0', ni: '9.0 – 12.0', mo: 'Ti: 5×C min', mn: '2.00', si: '0.75', apps: 'Titanium-stabilized exhaust & refinery piping' },
  { grade: 'SS 347', c: '0.08', cr: '17.0 – 19.0', ni: '9.0 – 13.0', mo: 'Nb: 10×C min', mn: '2.00', si: '1.00', apps: 'High-temp pressure vessels & aerospace' },
  { grade: 'SS 904L', c: '0.02', cr: '19.0 – 23.0', ni: '23.0 – 28.0', mo: 'Mo: 4.0–5.0, Cu: 1–2', mn: '2.00', si: '1.00', apps: 'Severe sulfuric & phosphoric acid processing' },
  { grade: '★ Duplex 2205 (S32205)', c: '0.03', cr: '22.0 – 23.0', ni: '4.5 – 6.5', mo: 'Mo: 3.0–3.5, N: 0.14–0.20', mn: '2.00', si: '1.00', apps: 'High-strength offshore, seawater & heat exchangers', duplex: true },
];

export const SCHEDULE_ROWS = [
  ['1/2"', '15', '21.3', '1.65', '2.11', '2.77', '3.73', '4.78', '7.47'],
  ['3/4"', '20', '26.7', '1.65', '2.11', '2.87', '3.91', '5.56', '7.82'],
  ['1"', '25', '33.4', '1.65', '2.77', '3.38', '4.55', '6.35', '9.09'],
  ['1.1/2"', '40', '48.3', '1.65', '2.77', '3.68', '5.08', '7.14', '10.16'],
  ['2"', '50', '60.3', '1.65', '2.77', '3.91', '5.54', '8.74', '11.07'],
  ['3"', '80', '88.9', '2.11', '3.05', '5.49', '7.62', '11.13', '15.24'],
  ['4"', '100', '114.3', '2.11', '3.05', '6.02', '8.56', '13.49', '17.12'],
  ['6"', '150', '168.3', '2.77', '3.40', '7.11', '10.97', '18.26', '21.95'],
  ['8"', '200', '219.1', '2.77', '3.76', '8.18', '12.70', '23.01', '22.23'],
  ['10"', '250', '273.1', '3.40', '4.19', '9.27', '12.70', '28.58', '25.40'],
  ['12"', '300', '323.9', '3.96', '4.57', '9.53', '12.70', '33.32', '25.40'],
  ['16"', '400', '406.4', '4.19', '4.78', '9.53', '12.70', '40.49', '—'],
  ['24"', '600', '609.6', '5.54', '6.35', '9.53', '12.70', '59.54', '—'],
];

export const FITTINGS_GUIDE_ROWS = [
  ['Dimensional Standard', 'ASME B16.9 / B16.28 / MSS SP-43', 'ASME B16.11 / BS 3799'],
  ['Typical Size Range', '1/2" NB to 48" NB', '1/4" NB to 4" NB'],
  ['Rating System', 'Pipe Schedule (Sch 5S to XXS)', 'Pressure Class (3000#, 6000#, 9000#)'],
  ['Connection Type', 'Beveled End (Butt Weld)', 'Socket Weld (SW) or NPT / BSP Threaded'],
  ['Common Grades', 'WP304 / 304L, WP316 / 316L, WP321, Duplex', 'F304 / 304L, F316 / 316L, F321, F51'],
  ['Best Applications', 'Main process lines, headers, refinery & marine piping', 'Small-bore lines, instrumentation, steam & high-pressure skids'],
];

export const FAQS = [
  {
    q: "1. What is Neutech Pipe Fittings' specialization and manufacturing base?",
    a: 'Established in 2014 at 14 Durga Industrial Estate, Rakhial, Ahmedabad (Gujarat), Neutech Pipe Fittings manufactures and supplies 1000+ stainless steel products—including SS Pipes & Tubes, Butt-Weld & Forged Fittings, Flanges, Valves, Sheets, Rods, Fasteners, Clamps, and flagship Duplex 2205 Pipe Caps & Stub Ends.',
  },
  {
    q: '2. Which stainless steel and specialty alloy grades do you supply?',
    a: 'We supply SS 304, 304L, 316, 316L, 321, 347, 310S, 904L, and specialty Duplex 2205 (UNS S31803 / S32205) across seamless, welded ERW, forged, and sanitary configurations.',
  },
  {
    q: '3. Are materials supplied with Mill Test Certificates (MTC) and PMI testing?',
    a: "Yes. Every batch undergoes strict dimensional and visual inspection and can be supplied with EN 10204 3.1 Mill Test Certificates, Positive Material Identification (PMI), hydrostatic testing, and third-party inspection (TUV, SGS, Lloyd's, EIL, IBR) on request.",
  },
  {
    q: '4. Do you support custom sizes, non-standard schedules, and OEM orders?',
    a: 'Yes. Standard stock items ship rapidly from Ahmedabad, while custom bores (up to 48" NB), non-standard wall schedules, and OEM drawing-based fabrication are typically dispatched within 7–15 working days.',
  },
];
