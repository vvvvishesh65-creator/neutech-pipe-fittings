import React, { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Phone, Search, Clock } from 'lucide-react';
import { BLOGS, BLOG_CATEGORIES, getBlogById } from '../data/blogsData';
import { COMPANY } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

function RichBlogBody({ post, onOpenQuote }) {
  return (
    <div>
      {post.intro && (
        <p style={{ color: '#2b3252', lineHeight: 1.78, fontSize: '1.06rem', marginBottom: 24 }}>
          {post.intro}
        </p>
      )}

      {post.sections?.map((sec, idx) => (
        <section key={idx} style={{ marginBottom: 28 }}>
          <h2
            style={{
              color: 'var(--navy-dark)',
              fontSize: '1.38rem',
              fontWeight: 900,
              margin: '0 0 10px',
              lineHeight: 1.3,
            }}
          >
            {sec.heading}
          </h2>
          {sec.paragraphs?.map((p, pIdx) => (
            <p key={pIdx} style={{ color: 'var(--text-main)', lineHeight: 1.76, marginBottom: 12 }}>
              {p}
            </p>
          ))}

          {sec.bullets && (
            <ul
              style={{
                margin: '10px 0 16px',
                paddingLeft: 22,
                color: '#2b3252',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                lineHeight: 1.65,
              }}
            >
              {sec.bullets.map((b, bIdx) => (
                <li key={bIdx}>{b}</li>
              ))}
            </ul>
          )}

          {sec.table && (
            <div className="eng-table-wrap" style={{ margin: '18px 0' }}>
              <table className="eng-table">
                <thead>
                  <tr>
                    {sec.table.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sec.table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          style={
                            cIdx === 0
                              ? { fontWeight: 800, color: 'var(--navy-dark)' }
                              : undefined
                          }
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      {post.faqs?.length > 0 && (
        <section
          style={{
            marginTop: 30,
            padding: '24px',
            borderRadius: 8,
            background: 'var(--bg-soft)',
            border: '1px solid var(--border-light)',
            borderLeft: '4px solid var(--gold)',
          }}
        >
          <h2 style={{ color: 'var(--navy-dark)', fontSize: '1.3rem', fontWeight: 900, marginBottom: 14 }}>
            Frequently Asked Engineering Questions
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {post.faqs.map((f, idx) => (
              <div key={idx}>
                <h3 style={{ margin: '0 0 5px', color: 'var(--navy-dark)', fontSize: '1.02rem', fontWeight: 800 }}>
                  {f.q}
                </h3>
                <p style={{ margin: 0, color: 'var(--text-main)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {post.internalLinks?.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <div className="filter-group-label" style={{ marginBottom: 10 }}>
            Related Catalog &amp; Engineering Resources
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {post.internalLinks.map((lnk) => (
              <Link key={lnk.to + lnk.label} to={lnk.to} className="filter-pill">
                {lnk.label} &rarr;
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="blog-cta-banner">
        <div style={{ maxWidth: 580 }}>
          <div style={{ color: '#f6d58e', fontWeight: 800, fontSize: '0.78rem', marginBottom: 6, letterSpacing: '0.08em' }}>
            <CheckCircle2
              size={14}
              style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }}
            />
            {COMPANY.name} &bull; {COMPANY.locationBadge.toUpperCase()}
          </div>
          <div style={{ fontSize: '0.98rem', lineHeight: 1.55 }}>
            Need EN 10204 3.1 traceable SS pipes, flanges, Duplex 2205 caps, or butt-weld fittings?
            Request direct manufacturer pricing from our Ahmedabad desk.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-gold-pill"
            onClick={() => onOpenQuote(post.title)}
          >
            Request Quote <ArrowRight size={15} />
          </button>
          <a
            href={COMPANY.phoneHref}
            className="btn-enrich btn-mint"
            style={{ height: 42, padding: '0 18px', borderRadius: 999 }}
          >
            <Phone size={15} /> {COMPANY.phone}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function BlogsPage({ onOpenQuote }) {
  const { id } = useParams();
  const [activeCategory, setActiveCategory] = useState('All Articles');
  const [query, setQuery] = useState('');

  const filteredBlogs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOGS.filter((b) => {
      const catOk = activeCategory === 'All Articles' || b.category === activeCategory;
      const qOk =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        (b.keywords || '').toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [activeCategory, query]);

  if (id) {
    const post = getBlogById(id) || BLOGS[0];
    const otherArticles = BLOGS.filter((b) => b.id !== post.id).slice(0, 3);

    return (
      <>
        <section className="subpage-banner">
          <div className="w-container">
            <div className="breadcrumb-line">
              <Link to="/">Home</Link> / <Link to="/blogs">Technical Blogs</Link> / {post.category}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8, fontSize: '0.84rem', color: '#f6d58e', fontWeight: 700 }}>
              <span>{post.date}</span>
              <span>&bull;</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Clock size={14} /> {post.readTime}
              </span>
            </div>
            <h1 className="subpage-title">{post.title}</h1>
            <p style={{ maxWidth: 760, color: 'rgba(255,255,255,0.9)', fontSize: '0.98rem' }}>
              {post.excerpt}
            </p>
          </div>
        </section>

        <section className="detail-section">
          <div className="w-container" style={{ maxWidth: 960 }}>
            <Link to="/blogs" className="back-link">
              <ArrowLeft size={16} /> Back to All Technical Articles
            </Link>

            <div className="blog-article-hero-frame">
              <img src={assetUrl(post.image)} alt={post.imageAlt || post.title} />
            </div>

            <RichBlogBody post={post} onOpenQuote={onOpenQuote} />
          </div>
        </section>

        <section className="products-section" style={{ padding: '56px 0' }}>
          <div className="w-container">
            <h2 className="thin-heading dark" style={{ marginBottom: 8 }}>
              More Technical Guides from Neutech
            </h2>
            <p className="thin-sub dark" style={{ marginBottom: 28 }}>
              Engineering references on stainless steel piping schedules, grades, flanges &amp; Duplex 2205
            </p>
            <div className="blogs-grid-3">
              {otherArticles.map((art) => (
                <article key={art.id} className="blog-card-neutech light">
                  <div className="blog-media-neutech">
                    <img src={assetUrl(art.image)} alt={art.imageAlt || art.title} loading="lazy" />
                  </div>
                  <div className="blog-body-neutech">
                    <div className="blog-meta-neutech">{art.date}</div>
                    <h3 className="blog-title-neutech">{art.title}</h3>
                    <p className="blog-excerpt-neutech">{art.excerpt}</p>
                    <Link to={`/blogs/${art.id}`} className="blog-read-more">
                      READ ARTICLE <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="subpage-banner">
        <div className="w-container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / Technical Blogs &amp; Insights
          </div>
          <h1 className="subpage-title">Technical Insights &amp; Engineering Blogs</h1>
          <p style={{ maxWidth: 740, color: 'rgba(255,255,255,0.88)', fontSize: '0.98rem' }}>
            In-depth guides on Duplex 2205 fittings, ASTM A403 vs A182 pressure ratings, ASME
            B36.19M schedules, corrosion selection, and Ahmedabad sourcing standards.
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
                className="search-input"
                placeholder="Search articles (Duplex 2205, ASME B16.9, Schedule 40S, 316L, Flanges)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <span className="results-count">
              Showing {filteredBlogs.length} of {BLOGS.length} articles
            </span>
          </div>

          <div className="filter-group-label">Filter by Topic</div>
          <div className="filter-pills">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="blogs-archive-list">
            {filteredBlogs.map((post) => (
              <article key={post.id} className="blog-horizontal-card">
                <div className="blog-horizontal-media">
                  <img src={assetUrl(post.image)} alt={post.imageAlt || post.title} loading="lazy" />
                </div>
                <div className="blog-horizontal-body">
                  <div className="blog-meta-dark">
                    {post.date} &bull; {post.readTime}
                  </div>
                  <h2 style={{ color: 'var(--navy-dark)', fontSize: '1.4rem', fontWeight: 900, marginBottom: 10, lineHeight: 1.25 }}>
                    {post.title}
                  </h2>
                  <p style={{ color: 'var(--text-main)', lineHeight: 1.68, marginBottom: 18 }}>
                    {post.excerpt}
                  </p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <Link to={`/blogs/${post.id}`} className="btn-enrich btn-navy" style={{ height: 42 }}>
                      Read Full Article <ArrowRight size={15} />
                    </Link>
                    <button
                      type="button"
                      className="btn-enrich btn-mint"
                      style={{ height: 42 }}
                      onClick={() => onOpenQuote(post.title)}
                    >
                      Consult Engineering Desk
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
