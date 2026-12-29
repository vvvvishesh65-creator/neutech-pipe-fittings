import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Calculator, RotateCcw } from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  ALLOY_GRADES,
  CAT_SLUG_MAP,
  matchesAlloyGrade,
} from '../data/productsData';
import ProductCard from '../components/ProductCard';

export default function ProductsPage({ onOpenQuote }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawParamCat = searchParams.get('category') || '';
  const resolvedCat =
    CAT_SLUG_MAP[rawParamCat] ||
    (PRODUCT_CATEGORIES.includes(rawParamCat) ? rawParamCat : 'All');

  const [activeCat, setActiveCat] = useState(resolvedCat);
  const [activeGrade, setActiveGrade] = useState('All Grades');
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [visibleCount, setVisibleCount] = useState(48);

  useEffect(() => {
    setActiveCat(resolvedCat);
    setVisibleCount(48);
  }, [resolvedCat]);

  useEffect(() => {
    setVisibleCount(48);
  }, [activeGrade, searchTerm]);

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const cOk = activeCat === 'All' || item.category === activeCat;
      const gOk = matchesAlloyGrade(item, activeGrade);
      const sOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        (item.keywords || '').toLowerCase().includes(q) ||
        Object.values(item.specs || {}).some((v) =>
          String(v).toLowerCase().includes(q)
        );
      return cOk && gOk && sOk;
    });
  }, [activeCat, activeGrade, searchTerm]);

  const handleSelectCat = (cat) => {
    setActiveCat(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setActiveCat('All');
    setActiveGrade('All Grades');
    setSearchTerm('');
    setSearchParams({}, { replace: true });
  };

  return (
    <>
      <section className="subpage-banner">
        <div className="w-container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / Products
          </div>
          <h1 className="subpage-title">Stainless Steel &amp; Duplex Product Catalog</h1>
          <p style={{ maxWidth: 720, color: 'rgba(255,255,255,0.88)', fontSize: '0.98rem' }}>
            Browse all {PRODUCTS.length} industrial stainless steel, Duplex 2205, Forged, Carbon
            Steel, MS &amp; GI items stocked and supplied in Rakhial, Ahmedabad.
          </p>
        </div>
      </section>

      <section className="products-section">
        <div className="w-container">
          <div className="products-toolbar">
            <div className="search-box-wrap">
              <Search size={17} className="search-icon" />
              <input
                type="text"
                id="prodSearchInput"
                className="search-input"
                placeholder="Search by product, grade (304, 316L, 321, Duplex 2205, 904L) or ASTM..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <span className="results-count" id="prodCountLabel">
                Showing {filteredProducts.length} of {PRODUCTS.length} products
              </span>
              <Link
                to="/engineering#calculator"
                className="btn-enrich btn-navy"
                style={{ height: 40, padding: '0 16px', fontSize: '0.78rem' }}
              >
                <Calculator size={15} /> Pipe Weight Calculator
              </Link>
            </div>
          </div>

          <div className="filter-group-label">Filter by Product Category</div>
          <div className="filter-pills" id="catPills">
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${activeCat === cat ? 'active' : ''}`}
                onClick={() => handleSelectCat(cat)}
              >
                {cat === 'All' ? `All (${PRODUCTS.length})` : cat}
              </button>
            ))}
          </div>

          <div className="filter-group-label">Filter by Alloy Grade</div>
          <div className="filter-pills" id="gradePills">
            {ALLOY_GRADES.map((grade) => (
              <button
                key={grade}
                type="button"
                className={`filter-pill ${activeGrade === grade ? 'active' : ''}`}
                onClick={() => setActiveGrade(grade)}
              >
                {grade === 'Duplex 2205' ? `★ ${grade}` : grade}
              </button>
            ))}
          </div>

          <div className="products-grid-4" id="catalogGrid">
            {filteredProducts.length === 0 ? (
              <div className="empty-catalog-box">
                <h3 style={{ color: 'var(--navy-dark)', marginBottom: 8 }}>
                  No Matching Stainless Steel Products
                </h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: 18 }}>
                  Try clearing filters or request a custom bore/alloy quote directly from our
                  Ahmedabad manufacturing desk.
                </p>
                <button
                  type="button"
                  className="btn-enrich btn-navy"
                  style={{ height: 42 }}
                  onClick={resetFilters}
                >
                  <RotateCcw size={15} /> Reset Filters
                </button>
              </div>
            ) : (
              filteredProducts
                .slice(0, visibleCount)
                .map((item) => (
                  <ProductCard key={item.slug} item={item} onOpenQuote={onOpenQuote} />
                ))
            )}
          </div>

          {filteredProducts.length > visibleCount && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginTop: 34 }}>
              <button
                type="button"
                className="btn-enrich btn-navy"
                onClick={() => setVisibleCount((prev) => prev + 48)}
              >
                Load More Products ({filteredProducts.length - visibleCount} remaining)
              </button>
              <button
                type="button"
                className="btn-gold-pill"
                style={{ height: 52, padding: '0 24px' }}
                onClick={() => setVisibleCount(filteredProducts.length)}
              >
                Show All ({filteredProducts.length})
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
