import React from 'react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';

export default function ProductCard({ item, onOpenQuote }) {
  const isDuplex = item.material.toLowerCase().includes('duplex');
  const standards = item.specs?.Standards || 'ASTM / ASME';

  return (
    <article className="prod-card">
      <div className="prod-card-media">
        <img
          src={assetUrl(item.image)}
          alt={item.imageAlt || `${item.name} (${item.material}) — Neutech Pipe Fittings Ahmedabad`}
          title={`${item.name} - ${item.material}`}
          loading="lazy"
          onError={(e) => {
            if (!e.currentTarget.dataset.fallback) {
              e.currentTarget.dataset.fallback = '1';
              e.currentTarget.src = assetUrl('/assets/prod_pipes.jpg');
            }
          }}
        />
        <span className={`prod-grade-badge ${isDuplex ? 'duplex' : ''}`}>
          {item.material}
        </span>
      </div>
      <div className="prod-card-body">
        <div>
          <div className="prod-cat-label">{item.category}</div>
          <h3 className="prod-card-title">{item.name}</h3>
          <p className="prod-card-desc">{item.summary}</p>
          <span className="prod-spec-pill">{standards}</span>
        </div>
        <div className="prod-card-actions">
          <Link to={`/product/${item.slug}`} className="btn-enrich btn-navy">
            View Details
          </Link>
          <button
            type="button"
            className="btn-enrich btn-mint"
            onClick={() => onOpenQuote(item.name)}
          >
            Quote
          </button>
        </div>
      </div>
    </article>
  );
}
