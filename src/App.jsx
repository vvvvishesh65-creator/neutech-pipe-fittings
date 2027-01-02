import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import QuoteModal from './components/QuoteModal';
import HomePage from './pages/HomePage';
import { getProductBySlug } from './data/productsData';
import { getBlogById } from './data/blogsData';
import { SUPPLY_GUIDES, getGuideBySlug } from './data/guidesData';
import { COMPANY, FAQS } from './data/siteData';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const EngineeringPage = lazy(() => import('./pages/EngineeringPage'));
const BlogsPage = lazy(() => import('./pages/BlogsPage'));
const GuidePage = lazy(() => import('./pages/GuidePage'));
const CertificationsPage = lazy(() => import('./pages/CertificationsPage'));
const CataloguesPage = lazy(() => import('./pages/CataloguesPage'));
const FaqsPage = lazy(() => import('./pages/FaqsPage'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'));
const SupplyNetworkPage = lazy(() => import('./pages/SupplyNetworkPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const ROUTE_SEO = {
  '/': {
    title: 'Stainless Steel Pipes & Fittings Manufacturer in Ahmedabad | Neutech Pipe Fittings',
    desc: 'Leading manufacturer & supplier of SS 304, 316L, 321 & Duplex 2205 stainless steel pipes, elbows, tees, stub ends, flanges, valves & Y-strainers in Rakhial, Ahmedabad, Gujarat.',
    keywords: 'stainless steel pipe fittings manufacturer in Ahmedabad, SS pipe supplier Ahmedabad, SS 304 316L pipes Rakhial, stainless steel flanges Ahmedabad, Duplex 2205 pipe caps, Neutech Pipe Fittings',
  },
  '/about': {
    title: 'About Neutech Pipe Fittings | SS Fittings Manufacturer Ahmedabad',
    desc: 'Discover Neutech Pipe Fittings LLP, an Ahmedabad-based supplier and manufacturer of stainless steel pipes, tubes, flanges and industrial pipe fittings.',
    keywords: 'Stainless Steel Pipe Fittings Manufacturer in Ahmedabad, Stainless Steel Pipe Manufacturer in Ahmedabad, SS 304 Pipe Fittings Manufacturer, SS 316 Pipe Fittings Manufacturer, Duplex Stainless Steel Products Supplier, Neutech Pipe Fittings LLP',
  },
  '/about-us': {
    title: 'About Neutech Pipe Fittings | SS Fittings Manufacturer Ahmedabad',
    desc: 'Discover Neutech Pipe Fittings LLP, an Ahmedabad-based supplier and manufacturer of stainless steel pipes, tubes, flanges and industrial pipe fittings.',
    keywords: 'Stainless Steel Pipe Fittings Manufacturer in Ahmedabad, Stainless Steel Pipe Manufacturer in Ahmedabad, Stainless Steel Pipe Fittings Manufacturer in India, ASTM A403 stainless steel fittings manufacturer, SS 316L industrial pipe fittings supplier',
  },
  '/products': {
    title: '253+ SS Pipes, Fittings, Flanges & Strainers in Ahmedabad | Neutech',
    desc: 'Browse 253 stainless steel pipes, butt-weld & forged fittings, Duplex 2205 caps, flanges & Y-strainers across SS 304, 304L, 316, 316L, 321, 347, 310S & 904L in Ahmedabad.',
    keywords: 'SS 304 304L 316 316L 321 310S 904L Duplex 2205 catalog, ASTM A312 pipes, ASTM A403 fittings, ASME B16.5 flanges, ASME B16.11 forged fittings, Ahmedabad',
  },
  '/engineering': {
    title: 'SS Pipe Weight Calculator, Schedule Charts & Engineering FAQs | Neutech',
    desc: 'SS Pipe Weight Calculator, stainless steel chemical composition table, ASME B36.19M schedule chart, ASTM A403 vs A182 guide, and technical FAQs.',
    keywords: 'stainless steel pipe weight calculator, ASME B36.19M chart, SS 304 316L chemical composition, ASTM A403 vs A182',
  },
  '/blogs': {
    title: 'Technical Blogs & Stainless Steel Engineering Insights | Neutech Pipe Fittings',
    desc: 'Practical metallurgical & piping engineering articles covering Duplex 2205 caps, ASME B16.9 vs B16.11 fittings, pipe schedules, and SS flange sealing.',
    keywords: 'stainless steel piping blog, Duplex 2205 engineering guide, ASME B16.9 vs B16.11 article, SS 304 vs 316L',
  },
  '/certifications': {
    title: 'Certifications, EN 10204 3.1 MTC & PMI Testing | Neutech Pipe Fittings',
    desc: '99% Quality Assured manufacturing: EN 10204 3.1 Mill Test Certificates, 100% PMI alloy testing, hydrostatic checks, and TUV/SGS/EIL support.',
    keywords: 'EN 10204 3.1 MTC, PMI testing stainless steel, TUV SGS inspection Gujarat, Neutech quality assurance',
  },
  '/branches': {
    title: 'Manufacturing Facility & Pan-India Supply Network | Neutech Ahmedabad',
    desc: 'Headquartered in Rakhial Industrial Estate, Ahmedabad serving Gujarat GIDC corridors, Pan-India EPC sites, and global export markets.',
    keywords: 'Neutech Rakhial Ahmedabad, stainless steel supplier Gujarat Ankleshwar Bharuch Vadodara',
  },
  '/catalogues': {
    title: 'Download 2026 Engineering Catalogue (PDF) & Grade Matrix | Neutech',
    desc: 'Download the official Neutech Pipe Fittings 2026 PDF product catalogue and compare SS 304, 316L, 321, 904L & Duplex 2205 grades.',
    keywords: 'Neutech Pipe Fittings PDF catalogue, stainless steel fittings catalog 2026, Duplex 2205 brochure',
  },
  '/faqs': {
    title: 'Frequently Asked Questions | Neutech Pipe Fittings LLP Ahmedabad',
    desc: 'Answers on stocked stainless steel grades, EN 10204 3.1 MTCs, PMI verification, custom bore orders, and seaworthy packaging.',
    keywords: 'Neutech Pipe Fittings FAQs, stainless steel fittings MOQ dispatch, PMI MTC questions',
  },
  '/testimonials': {
    title: 'Client Reviews & Testimonials | Neutech Pipe Fittings LLP',
    desc: 'Rated 4.8/5 across 150+ verified industrial reviews serving 800+ clients across oil & gas, chemical, pharmaceutical, and marine piping.',
    keywords: 'Neutech Pipe Fittings reviews, stainless steel manufacturer testimonials Ahmedabad',
  },
  '/contact': {
    title: 'Contact Neutech Pipe Fittings LLP | Rakhial, Ahmedabad Quote Desk',
    desc: 'Contact Neutech Pipe Fittings LLP at 14 Durga Ind Estate, Rakhial, Ahmedabad 380023. Call +91 8460758259 or email neutechpipesfittings@gmail.com.',
    keywords: 'contact Neutech Pipe Fittings, Ahmedabad stainless steel quote, Rakhial Industrial Estate',
  },
};

function setMetaAttr(selector, attr, value) {
  if (!value) return;
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

function ScrollAndSeoManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const siteBase = COMPANY.siteUrl;
    let seo = ROUTE_SEO[cleanPath] || ROUTE_SEO['/'];
    let ogType = 'website';
    let ogImage = `${siteBase}${COMPANY.logo}`;
    let structuredData = null;

    if (cleanPath.startsWith('/product/')) {
      const slug = cleanPath.replace('/product/', '').split('/')[0];
      const product = getProductBySlug(slug);
      if (product) {
        seo = {
          title: `${product.name} (${product.material}) | ${product.category} | Neutech Pipe Fittings`,
          desc: `${product.summary} Stocked in ${product.material} (${product.specs?.Standards || 'ASTM / ASME'}) at Neutech Pipe Fittings LLP, Ahmedabad.`,
          keywords: product.keywords || `${product.name}, ${product.material}, ${product.category}, ${product.specs?.Standards || ''}, Neutech Pipe Fittings Ahmedabad`,
        };
        ogImage = `${siteBase}${product.image}`;
        structuredData = [
          {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            description: product.summary,
            image: ogImage,
            category: product.category,
            material: product.material,
            brand: { '@type': 'Brand', name: COMPANY.name },
            manufacturer: { '@type': 'Organization', name: COMPANY.legalName },
            sku: product.slug,
            mpn: product.slug,
            offers: {
              '@type': 'Offer',
              url: `${siteBase}${cleanPath}`,
              priceCurrency: 'INR',
              price: '0',
              priceValidUntil: '2027-12-31',
              availability: 'https://schema.org/InStock',
              itemCondition: 'https://schema.org/NewCondition',
              shippingDetails: {
                '@type': 'OfferShippingDetails',
                shippingDestination: {
                  '@type': 'DefinedRegion',
                  addressCountry: 'IN',
                },
                deliveryTime: {
                  '@type': 'ShippingDeliveryTime',
                  handlingTime: {
                    '@type': 'QuantitativeValue',
                    minValue: 1,
                    maxValue: 3,
                    unitCode: 'DAY',
                  },
                  transitTime: {
                    '@type': 'QuantitativeValue',
                    minValue: 2,
                    maxValue: 7,
                    unitCode: 'DAY',
                  },
                },
              },
              hasMerchantReturnPolicy: {
                '@type': 'MerchantReturnPolicy',
                applicableCountry: 'IN',
                returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
                merchantReturnDays: 7,
                returnMethod: 'https://schema.org/ReturnByMail',
                returnFees: 'https://schema.org/ReturnShippingFees',
              },
              seller: {
                '@type': 'Organization',
                name: COMPANY.legalName,
                url: siteBase,
              },
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteBase}/` },
              { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteBase}/products` },
              { '@type': 'ListItem', position: 3, name: product.name, item: `${siteBase}${cleanPath}` },
            ],
          },
        ];
      }
    } else if (cleanPath.startsWith('/blogs/')) {
      const blogId = cleanPath.replace('/blogs/', '').split('/')[0];
      const post = getBlogById(blogId);
      if (post) {
        ogType = 'article';
        ogImage = `${siteBase}${post.image}`;
        seo = {
          title: post.seoTitle || `${post.title} | Neutech Technical Blog`,
          desc: post.metaDescription || post.excerpt,
          keywords: post.keywords || '',
        };
        const parsedDate = post.date ? Date.parse(post.date.split('·')[0].trim()) : NaN;
        const isoDate = Number.isNaN(parsedDate) ? undefined : new Date(parsedDate).toISOString();
        const graphs = [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: seo.desc,
            image: ogImage,
            ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
            author: { '@type': 'Organization', name: COMPANY.legalName, url: `${siteBase}/` },
            publisher: {
              '@type': 'Organization',
              name: COMPANY.name,
              logo: { '@type': 'ImageObject', url: `${siteBase}${COMPANY.logo}` },
            },
            mainEntityOfPage: `${siteBase}${cleanPath}`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteBase}/` },
              { '@type': 'ListItem', position: 2, name: 'Blogs', item: `${siteBase}/blogs` },
              { '@type': 'ListItem', position: 3, name: post.title, item: `${siteBase}${cleanPath}` },
            ],
          },
        ];
        if (post.faqs?.length) {
          graphs.push({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: post.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          });
        }
        structuredData = graphs;
      }
    } else {
      const guideSlug = cleanPath.replace(/^\//, '');
      const guide = getGuideBySlug(guideSlug);
      if (guide) {
        seo = { title: guide.seoTitle, desc: guide.seoDesc, keywords: guide.seoKeywords };
        ogImage = `${siteBase}${guide.image}`;
        const guideGraphs = [
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: guide.title,
            description: guide.seoDesc,
            url: `${siteBase}${cleanPath}`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteBase}/` },
              { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteBase}/products` },
              { '@type': 'ListItem', position: 3, name: guide.breadcrumb, item: `${siteBase}${cleanPath}` },
            ],
          },
        ];
        if (guide.faqs?.length) {
          guideGraphs.push({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: guide.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          });
        }
        structuredData = guideGraphs;
      } else if (cleanPath === '/about' || cleanPath === '/about-us') {
        structuredData = [
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: COMPANY.legalName,
            alternateName: COMPANY.name,
            url: `${siteBase}/`,
            logo: `${siteBase}${COMPANY.logo}`,
            foundingDate: COMPANY.established,
            address: {
              '@type': 'PostalAddress',
              streetAddress: COMPANY.streetAddress,
              addressLocality: 'Ahmedabad',
              addressRegion: 'Gujarat',
              postalCode: '380023',
              addressCountry: 'IN',
            },
            contactPoint: {
              '@type': 'ContactPoint',
              telephone: '+91-8460758259',
              email: COMPANY.email,
              contactType: 'Sales',
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteBase}/` },
              { '@type': 'ListItem', position: 2, name: 'About Us', item: `${siteBase}/about-us` },
            ],
          },
        ];
      } else if (cleanPath === '/engineering' || cleanPath === '/faqs') {
        structuredData = {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        };
      }
    }

    document.title = seo.title;
    setMetaAttr('meta[name="description"]', 'content', seo.desc);
    setMetaAttr('meta[name="keywords"]', 'content', seo.keywords);
    const canonicalPath = cleanPath === '/about' ? '/about-us' : cleanPath;
    setMetaAttr('link[rel="canonical"]', 'href', `${siteBase}${canonicalPath}`);
    setMetaAttr('meta[property="og:url"]', 'content', `${siteBase}${canonicalPath}`);
    setMetaAttr('meta[property="og:type"]', 'content', ogType);
    setMetaAttr('meta[property="og:title"]', 'content', seo.title);
    setMetaAttr('meta[property="og:description"]', 'content', seo.desc);
    setMetaAttr('meta[property="og:image"]', 'content', ogImage);
    setMetaAttr('meta[name="twitter:title"]', 'content', seo.title);
    setMetaAttr('meta[name="twitter:description"]', 'content', seo.desc);
    setMetaAttr('meta[name="twitter:image"]', 'content', ogImage);

    const existingJsonLd = document.getElementById('dynamic-route-jsonld');
    if (structuredData) {
      const scriptEl = existingJsonLd || document.createElement('script');
      scriptEl.id = 'dynamic-route-jsonld';
      scriptEl.type = 'application/ld+json';
      scriptEl.textContent = JSON.stringify(structuredData);
      if (!existingJsonLd) document.head.appendChild(scriptEl);
    } else if (existingJsonLd) {
      existingJsonLd.remove();
    }

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash.replace('#', ''));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

function LegacyProductsRedirect() {
  const { search } = useLocation();
  return <Navigate to={`/products${search || ''}`} replace />;
}

function LegacyProductDetailRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/product/${slug}`} replace />;
}

export default function App() {
  const [quoteModal, setQuoteModal] = useState({
    open: false,
    product: 'General Stainless Steel Inquiry',
  });

  const handleOpenQuote = (productName = 'General Stainless Steel Inquiry') => {
    setQuoteModal({ open: true, product: productName });
  };

  const handleCloseQuote = () => {
    setQuoteModal((prev) => ({ ...prev, open: false }));
  };

  return (
    <>
      <ScrollAndSeoManager />
      <Navbar onOpenQuote={handleOpenQuote} />

      <main>
        <Suspense
          fallback={
            <div style={{ padding: '180px 20px 100px', textAlign: 'center', color: '#7a8296' }}>
              Loading Neutech Pipe Fittings...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage onOpenQuote={handleOpenQuote} />} />
            <Route path="/about" element={<AboutPage onOpenQuote={handleOpenQuote} />} />
            <Route path="/about-us" element={<AboutPage onOpenQuote={handleOpenQuote} />} />
            <Route path="/products" element={<ProductsPage onOpenQuote={handleOpenQuote} />} />
            <Route
              path="/product/:slug"
              element={<ProductDetailPage onOpenQuote={handleOpenQuote} />}
            />
            <Route
              path="/engineering"
              element={<EngineeringPage onOpenQuote={handleOpenQuote} />}
            />
            <Route path="/blogs" element={<BlogsPage onOpenQuote={handleOpenQuote} />} />
            <Route path="/blogs/:id" element={<BlogsPage onOpenQuote={handleOpenQuote} />} />
            <Route
              path="/certifications"
              element={<CertificationsPage onOpenQuote={handleOpenQuote} />}
            />
            <Route
              path="/branches"
              element={<SupplyNetworkPage onOpenQuote={handleOpenQuote} />}
            />
            <Route
              path="/catalogues"
              element={<CataloguesPage onOpenQuote={handleOpenQuote} />}
            />
            <Route path="/faqs" element={<FaqsPage onOpenQuote={handleOpenQuote} />} />
            <Route
              path="/testimonials"
              element={<TestimonialsPage onOpenQuote={handleOpenQuote} />}
            />
            <Route path="/contact" element={<ContactPage />} />

            {SUPPLY_GUIDES.map((guide) => (
              <Route
                key={guide.slug}
                path={`/${guide.slug}`}
                element={<GuidePage slug={guide.slug} onOpenQuote={handleOpenQuote} />}
              />
            ))}

            {/* Legacy static URL compatibility */}
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="/about/index.html" element={<Navigate to="/about" replace />} />
            <Route path="/contact/index.html" element={<Navigate to="/contact" replace />} />
            <Route path="/engineering/index.html" element={<Navigate to="/engineering" replace />} />
            <Route path="/products/*" element={<LegacyProductsRedirect />} />
            <Route path="/product/:slug/index.html" element={<LegacyProductDetailRedirect />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <FloatingActions />
      <QuoteModal
        open={quoteModal.open}
        initialProduct={quoteModal.product}
        onClose={handleCloseQuote}
      />
    </>
  );
}
