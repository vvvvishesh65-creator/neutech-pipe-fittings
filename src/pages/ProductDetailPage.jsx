import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Send, FileDown, CheckCircle } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import { getProductBySlug, getRelatedProducts } from '../data/productsData';
import ProductCard from '../components/ProductCard';
import { assetUrl } from '../utils/assetUrl';

export default function ProductDetailPage({ onOpenQuote }) {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const [activeImg, setActiveImg] = useState(product?.image || '');

  useEffect(() => {
    if (product) {
      setActiveImg(product.image);
    }
  }, [product]);

  if (!product) {
    return (
      <>
        <section className="subpage-banner">
          <div className="w-container">
            <h1 className="subpage-title">Product Not Found</h1>
          </div>
        </section>
        <section className="detail-section">
          <div className="w-container" style={{ textAlign: 'center', padding: '48px 0' }}>
            <h2 style={{ color: 'var(--navy-dark)', marginBottom: 14 }}>
              Requested product specification is not in the active index.
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
              Browse all 96 stocked stainless steel &amp; Duplex 2205 products in our catalog.
            </p>
            <Link to="/products" className="btn-enrich btn-navy">
              View Full Product Catalog
            </Link>
          </div>
        </section>
      </>
    );
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const related = getRelatedProducts(product, 4);
  const standards = product.specs?.Standards || 'ASTM / ASME';
  const sizeRange = product.specs?.['Size Range'] || 'Custom Sizes';

  return (
    <>
      <section className="subpage-banner">
        <div className="w-container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> /{' '}
            <Link to="/products">Products</Link> /{' '}
            <Link to={`/products?category=${encodeURIComponent(product.category)}`}>
              {product.category}
            </Link>{' '}
            / {product.name}
          </div>
          <h1 className="subpage-title">{product.name}</h1>
          <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.98rem' }}>
            {product.category} &bull; {product.material} &bull; {standards}
          </p>
        </div>
      </section>

      <section className="detail-section">
        <div className="w-container">
          <Link to="/products" className="back-link">
            <ArrowLeft size={16} /> Back to All Products
          </Link>

          <div className="detail-grid">
            <div>
              <div className="detail-img-frame">
                <img
                  id="detailMainImg"
                  src={assetUrl(activeImg)}
                  alt={product.imageAlt || `${product.name} (${product.material}) — Neutech Pipe Fittings`}
                  title={product.name}
                  onError={(e) => {
                    if (!e.currentTarget.dataset.fallback) {
                      e.currentTarget.dataset.fallback = '1';
                      e.currentTarget.src = assetUrl('/assets/prod_pipes.jpg');
                    }
                  }}
                />
              </div>

              {gallery.length > 1 && (
                <div className="detail-thumbs">
                  {gallery.map((gImg, i) => (
                    <img
                      key={`${gImg}-${i}`}
                      src={assetUrl(gImg)}
                      alt={`${product.name} (${product.material}) view ${i + 1} — Neutech Ahmedabad`}
                      className={`detail-thumb ${activeImg === gImg ? 'active' : ''}`}
                      onClick={() => setActiveImg(gImg)}
                    />
                  ))}
                </div>
              )}

              <button
                type="button"
                className="btn-enrich btn-mint"
                style={{ width: '100%', marginBottom: 10 }}
                onClick={() => onOpenQuote(product.name)}
              >
                <Send size={15} /> Enquiry Now / Request Quote
              </button>
              <a
                href={assetUrl(COMPANY.cataloguePdf)}
                download
                className="btn-enrich btn-navy"
                style={{ width: '100%' }}
              >
                <FileDown size={15} /> Download 2026 PDF Catalogue
              </a>
            </div>

            <div>
              <span className="detail-pill-tag">{product.material}</span>
              <h2
                style={{
                  fontSize: '2rem',
                  fontWeight: 900,
                  color: 'var(--navy-dark)',
                  margin: '12px 0 12px',
                  lineHeight: 1.15,
                }}
              >
                {product.name}
              </h2>
              <p
                style={{
                  fontSize: '1.02rem',
                  color: 'var(--text-main)',
                  lineHeight: 1.7,
                  marginBottom: 18,
                }}
              >
                {product.summary} Engineered for demanding Chemical, Oil &amp; Gas,
                Pharmaceutical, Food &amp; Beverage, Marine, and Structural piping systems across
                India and global export markets.
              </p>

              <table className="spec-table-clean">
                <tbody>
                  {Object.entries(product.specs || {}).map(([key, val]) => (
                    <tr key={key}>
                      <th>{key}</th>
                      <td>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="qa-box-clean">
                <h4
                  style={{
                    color: 'var(--navy-dark)',
                    marginBottom: 8,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.98rem',
                  }}
                >
                  <CheckCircle size={18} color="#43c59e" /> Quality Verification &amp; Export
                  Packaging
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: 1.65 }}>
                  100% dimensional inspection &amp; visual quality verification. Positive Material
                  Identification (PMI), Ultrasonic Testing, Radiographic Testing, and EN 10204 3.1
                  Mill Test Certificates provided upon request. Shipped with protective end caps and
                  seaworthy wooden cases from Rakhial, Ahmedabad.
                </p>
              </div>

              <div
                style={{
                  marginTop: 22,
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 12,
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Size availability: <strong>{sizeRange}</strong> &bull; Standard:{' '}
                  <strong>{standards}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="products-section" style={{ padding: '56px 0' }}>
        <div className="w-container">
          <h2 className="thin-heading dark" style={{ marginBottom: 8 }}>
            Related Stainless Steel Products
          </h2>
          <p className="thin-sub dark" style={{ marginBottom: 28 }}>
            Explore complementary components manufactured &amp; stocked by Neutech Pipe Fittings
          </p>
          <div className="products-grid-4">
            {related.map((item) => (
              <ProductCard key={item.slug} item={item} onOpenQuote={onOpenQuote} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
