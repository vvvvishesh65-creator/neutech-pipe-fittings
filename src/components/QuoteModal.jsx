import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Send } from 'lucide-react';
import { COMPANY } from '../data/siteData';

export default function QuoteModal({ open, initialProduct, onClose }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    product: initialProduct || 'General Stainless Steel Inquiry',
    details: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setForm((prev) => ({
        ...prev,
        product: initialProduct || 'General Stainless Steel Inquiry',
      }));
    }
  }, [open, initialProduct]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const mailHref = (() => {
    const sub = encodeURIComponent(`Quote Inquiry: ${form.product} — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nProduct: ${form.product}\nDetails:\n${form.details}`
    );
    return `mailto:${COMPANY.email}?subject=${sub}&body=${body}`;
  })();

  const whatsappHref = (() => {
    const text = `Hello ${COMPANY.name}, I would like a factory quote for ${form.product}. Details: ${form.details || 'Please share pricing & availability'}. Name: ${form.name || 'N/A'}, Phone: ${form.phone || 'N/A'}, Email: ${form.email || 'N/A'}.`;
    return `${COMPANY.whatsappUrl}?text=${encodeURIComponent(text)}`;
  })();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className={`quote-modal-backdrop ${open ? 'open' : ''}`}
      id="quoteModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qmTitle"
      aria-hidden={!open}
      onClick={onClose}
    >
      <div className="quote-modal" onClick={(e) => e.stopPropagation()}>
        <div className="quote-modal-head">
          <div>
            <strong id="qmTitle" style={{ fontSize: '1.1rem', display: 'block' }}>
              Request Direct Manufacturer Quote
            </strong>
            <span style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>
              {COMPANY.legalName} &bull; Rakhial, Ahmedabad
            </span>
          </div>
          <button
            type="button"
            className="quote-modal-close"
            id="qmClose"
            aria-label="Close modal"
            onClick={onClose}
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <X size={18} />
          </button>
        </div>

        <form id="qmForm" style={{ padding: 24 }} onSubmit={handleSubmit}>
          <div className="form-grid-2">
            <div className="form-field">
              <label htmlFor="qmName">Your Name *</label>
              <input
                type="text"
                id="qmName"
                required
                placeholder="e.g. Rajesh Patel"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor="qmPhone">Phone / WhatsApp *</label>
              <input
                type="text"
                id="qmPhone"
                required
                placeholder="+91 ..."
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor="qmEmail">Email *</label>
              <input
                type="email"
                id="qmEmail"
                required
                placeholder="name@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor="qmProduct">Product / Item *</label>
              <input
                type="text"
                id="qmProduct"
                required
                value={form.product}
                onChange={(e) => setForm({ ...form, product: e.target.value })}
              />
            </div>
            <div className="form-field full">
              <label htmlFor="qmDetails">Size, Schedule, Grade &amp; Quantity</label>
              <textarea
                id="qmDetails"
                rows="3"
                placeholder='e.g. 50 pcs 2" Sch 40S SS 316L / Duplex 2205...'
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
              />
            </div>
            <div className="form-field full" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="submit" className="btn-enrich btn-mint" style={{ flex: 1 }}>
                <Send size={15} /> Prepare Quote Inquiry
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn-enrich btn-navy"
                style={{ flex: 1 }}
              >
                <MessageCircle size={15} /> Instant WhatsApp
              </a>
            </div>
          </div>

          {submitted && (
            <div
              id="qmAlert"
              style={{
                marginTop: 14,
                padding: 12,
                borderRadius: 4,
                background: '#e8f8f3',
                border: '1px solid #43c59e',
                fontSize: '0.86rem',
              }}
            >
              <strong>Inquiry Prepared for {form.name}!</strong>{' '}
              <a
                href={mailHref}
                style={{ color: '#004696', textDecoration: 'underline', fontWeight: 700 }}
              >
                Send via Email ({COMPANY.email})
              </a>{' '}
              or call <strong>{COMPANY.phone}</strong>.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
