import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { COMPANY } from '../data/siteData';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const mailHref = (() => {
    const sub = encodeURIComponent(
      `Neutech Website Inquiry: ${form.subject} — ${form.name}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nRequirement:\n${form.message}`
    );
    return `mailto:${COMPANY.email}?subject=${sub}&body=${body}`;
  })();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <header className="inner-hero">
        <div className="w-container">
          <h1>Contact {COMPANY.name}</h1>
          <p>
            Direct manufacturing &amp; bulk supply inquiries from Rakhial Industrial Estate,
            Ahmedabad. Fast response for all SS 304, 316L, 321 &amp; Duplex 2205 orders.
          </p>
        </div>
      </header>

      <section className="contact-section-enrich">
        <div className="w-container contact-grid-enrich">
          <div className="contact-info-box">
            <h2 style={{ fontSize: '1.85rem', fontWeight: 900, marginBottom: 14 }}>
              Get In Touch
            </h2>
            <p
              style={{
                color: 'rgba(255,255,255,0.84)',
                fontSize: '0.96rem',
                marginBottom: 28,
                lineHeight: 1.65,
              }}
            >
              Visit our facility in Ahmedabad or reach out via phone or email for custom sizing,
              technical specs, and bulk quotes.
            </p>

            <div className="contact-row">
              <div className="contact-icon-circle">
                <MapPin size={19} />
              </div>
              <div>
                <strong
                  style={{
                    display: 'block',
                    fontSize: '0.85rem',
                    color: '#43c59e',
                    textTransform: 'uppercase',
                  }}
                >
                  Address
                </strong>
                <span style={{ fontSize: '0.92rem' }}>{COMPANY.address}</span>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-icon-circle">
                <Phone size={18} />
              </div>
              <div>
                <strong
                  style={{
                    display: 'block',
                    fontSize: '0.85rem',
                    color: '#43c59e',
                    textTransform: 'uppercase',
                  }}
                >
                  Phone / WhatsApp
                </strong>
                <a href={COMPANY.phoneHref} style={{ fontSize: '0.96rem' }}>
                  {COMPANY.phone}
                </a>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-icon-circle">
                <Mail size={18} />
              </div>
              <div>
                <strong
                  style={{
                    display: 'block',
                    fontSize: '0.85rem',
                    color: '#43c59e',
                    textTransform: 'uppercase',
                  }}
                >
                  Email
                </strong>
                <a href={`mailto:${COMPANY.email}`} style={{ fontSize: '0.96rem' }}>
                  {COMPANY.email}
                </a>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-icon-circle">
                <Clock size={18} />
              </div>
              <div>
                <strong
                  style={{
                    display: 'block',
                    fontSize: '0.85rem',
                    color: '#43c59e',
                    textTransform: 'uppercase',
                  }}
                >
                  Business Hours
                </strong>
                <span style={{ fontSize: '0.92rem' }}>
                  {COMPANY.businessHours[0]}
                  <br />
                  {COMPANY.businessHours[1]}
                </span>
              </div>
            </div>
          </div>

          <form className="rfq-card-enrich" id="neutechContactForm" onSubmit={handleSubmit}>
            <h3
              style={{
                fontSize: '1.55rem',
                fontWeight: 900,
                color: 'var(--navy-dark)',
                marginBottom: 20,
              }}
            >
              Request a Free Quote
            </h3>
            <div className="form-grid-2">
              <div className="form-field">
                <label htmlFor="cName">Your Name *</label>
                <input
                  type="text"
                  id="cName"
                  placeholder="Your Name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label htmlFor="cEmail">Your Email *</label>
                <input
                  type="email"
                  id="cEmail"
                  placeholder="name@company.com"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label htmlFor="cPhone">Phone / WhatsApp</label>
                <input
                  type="text"
                  id="cPhone"
                  placeholder="+91 ..."
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label htmlFor="cCompany">Company Name</label>
                <input
                  type="text"
                  id="cCompany"
                  placeholder="Company Name"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                />
              </div>
              <div className="form-field full">
                <label htmlFor="cSubject">Subject / Product Category *</label>
                <input
                  type="text"
                  id="cSubject"
                  placeholder="e.g. Duplex 2205 Caps / SS 316L Pipes & Elbows"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                />
              </div>
              <div className="form-field full">
                <label htmlFor="cMessage">Sizes, Schedules &amp; Quantity *</label>
                <textarea
                  id="cMessage"
                  rows="5"
                  placeholder="Please share required sizes, schedules (Sch 10S/40S/80S), grades, and quantities..."
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <div className="form-field full">
                <button type="submit" className="btn-enrich btn-mint" style={{ width: '100%' }}>
                  Send Quote Request
                </button>
              </div>
            </div>

            {submitted && (
              <div
                id="formAlert"
                style={{
                  marginTop: 16,
                  padding: 14,
                  borderRadius: 4,
                  background: '#e8f8f3',
                  border: '1px solid #43c59e',
                  fontSize: '0.9rem',
                }}
              >
                <strong>Thank you, {form.name}!</strong> Click below to launch your email client
                directly or call <strong>{COMPANY.phone}</strong>:<br />
                <a
                  href={mailHref}
                  style={{
                    color: '#004696',
                    fontWeight: 700,
                    textDecoration: 'underline',
                    display: 'inline-block',
                    marginTop: 6,
                  }}
                >
                  Open Email to {COMPANY.email} &rarr;
                </a>
              </div>
            )}
          </form>
        </div>
      </section>

      <section style={{ padding: '64px 0', background: 'var(--white)' }}>
        <div className="w-container">
          <h2 className="thin-heading dark" style={{ marginBottom: 28 }}>
            Find Us in Ahmedabad
          </h2>
          <div
            style={{
              borderRadius: 6,
              overflow: 'hidden',
              boxShadow: 'var(--shadow-elevated)',
            }}
          >
            <iframe
              title="Neutech Pipe Fittings LLP Location"
              src={COMPANY.mapEmbedUrl}
              width="100%"
              height="420"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
