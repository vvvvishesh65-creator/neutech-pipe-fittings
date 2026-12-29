import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, ChevronDown } from 'lucide-react';
import {
  DENSITY_OPTIONS,
  NB_PRESETS,
  COMPOSITION_ROWS,
  SCHEDULE_ROWS,
  FITTINGS_GUIDE_ROWS,
  FAQS,
} from '../data/siteData';

export default function EngineeringPage({ onOpenQuote }) {
  const [density, setDensity] = useState('7.93');
  const [od, setOd] = useState('60.3');
  const [wt, setWt] = useState('3.91');
  const [len, setLen] = useState('6');
  const [qty, setQty] = useState('10');
  const [openFaq, setOpenFaq] = useState(0);

  const weights = useMemo(() => {
    const odNum = parseFloat(od) || 0;
    const wtNum = parseFloat(wt) || 0;
    const lenNum = parseFloat(len) || 0;
    const qtyNum = parseInt(qty, 10) || 0;
    const densNum = parseFloat(density) || 7.93;
    const kgPerM =
      odNum > wtNum && wtNum > 0
        ? (odNum - wtNum) * wtNum * Math.PI * (densNum / 1000)
        : 0;
    const kgPerPc = kgPerM * lenNum;
    const totalKg = kgPerPc * qtyNum;
    const totalMt = totalKg / 1000;
    return {
      kgM: `${kgPerM.toFixed(2)} kg/m`,
      kgPc: `${kgPerPc.toFixed(2)} kg`,
      totalKg: `${totalKg.toFixed(2)} kg`,
      totalMt: `${totalMt.toFixed(4)} MT`,
      summary: `SS Pipe (${odNum}mm OD x ${wtNum}mm WT, ${qtyNum} pcs @ ${lenNum}m = ${totalKg.toFixed(1)} kg)`,
    };
  }, [density, od, wt, len, qty]);

  return (
    <>
      <section className="subpage-banner">
        <div className="w-container">
          <div className="breadcrumb-line">
            <Link to="/">Home</Link> / Engineering &amp; Tools
          </div>
          <h1 className="subpage-title">Pipe Weight Calculator &amp; Engineering Reference</h1>
          <p style={{ maxWidth: 740, color: 'rgba(255,255,255,0.88)', fontSize: '0.98rem' }}>
            Calculate exact stainless steel &amp; Duplex pipe weights by OD, wall thickness, and
            length, verify chemical compositions, and compare ASTM / ASME piping standards.
          </p>
        </div>
      </section>

      <section className="products-section" id="calculator" style={{ paddingBottom: 56 }}>
        <div className="w-container">
          <div className="calc-panel">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: 'rgba(67,197,158,0.18)',
                  color: 'var(--mint)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Calculator size={22} />
              </div>
              <div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: 'var(--navy-dark)' }}>
                  SS Pipe Weight Calculator
                </h2>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Formula: (OD &minus; Wall Thickness) &times; Wall Thickness &times; &pi; &times;
                  Density &divide; 1000
                </p>
              </div>
            </div>

            <div className="calc-inputs-grid">
              <div className="form-field">
                <label htmlFor="calcGrade">Material / Density</label>
                <select
                  id="calcGrade"
                  value={density}
                  onChange={(e) => setDensity(e.target.value)}
                >
                  {DENSITY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="calcNbPreset">Quick NB Size Preset</label>
                <select
                  id="calcNbPreset"
                  value={NB_PRESETS.some((p) => p.od === od) ? od : ''}
                  onChange={(e) => {
                    if (e.target.value) setOd(e.target.value);
                  }}
                >
                  {NB_PRESETS.map((p) => (
                    <option key={p.label} value={p.od}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="calcOd">Outer Diameter (mm)</label>
                <input
                  type="number"
                  id="calcOd"
                  value={od}
                  step="0.1"
                  min="1"
                  onChange={(e) => setOd(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="calcWt">Wall Thickness (mm)</label>
                <input
                  type="number"
                  id="calcWt"
                  value={wt}
                  step="0.05"
                  min="0.1"
                  onChange={(e) => setWt(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="calcLen">Length per Piece (m)</label>
                <input
                  type="number"
                  id="calcLen"
                  value={len}
                  step="0.5"
                  min="0.1"
                  onChange={(e) => setLen(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="calcQty">Quantity (Pieces)</label>
                <input
                  type="number"
                  id="calcQty"
                  value={qty}
                  step="1"
                  min="1"
                  onChange={(e) => setQty(e.target.value)}
                />
              </div>
            </div>

            <div className="calc-results-strip">
              <div className="calc-stat">
                <small>Unit Weight</small>
                <strong id="resKgM">{weights.kgM}</strong>
              </div>
              <div className="calc-stat">
                <small>Per Piece Weight</small>
                <strong id="resKgPc">{weights.kgPc}</strong>
              </div>
              <div className="calc-stat">
                <small>Total Order Weight</small>
                <strong id="resTotalKg">{weights.totalKg}</strong>
              </div>
              <div className="calc-stat">
                <small>Total Metric Tons</small>
                <strong id="resTotalMt">{weights.totalMt}</strong>
              </div>
            </div>

            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn-enrich btn-mint"
                id="calcQuoteBtn"
                onClick={() => onOpenQuote(weights.summary)}
              >
                Request Quote for This Pipe Size
              </button>
            </div>
          </div>

          <div id="composition" style={{ marginTop: 44 }}>
            <h2 className="thin-heading dark" style={{ textAlign: 'left', fontWeight: 900 }}>
              Stainless Steel &amp; Duplex Grade Chemical Composition (%)
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 18 }}>
              Verified ASTM / AISI chemical limits for stocked grades across Neutech Pipe Fittings
            </p>
            <div className="eng-table-wrap">
              <table className="eng-table">
                <thead>
                  <tr>
                    <th>Grade</th>
                    <th>C (Max)</th>
                    <th>Cr</th>
                    <th>Ni</th>
                    <th>Mo / Other</th>
                    <th>Mn (Max)</th>
                    <th>Si (Max)</th>
                    <th>Key Applications</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPOSITION_ROWS.map((row) => (
                    <tr key={row.grade} className={row.duplex ? 'duplex-row' : undefined}>
                      <td>
                        <strong>{row.grade}</strong>
                      </td>
                      <td>{row.c}</td>
                      <td>{row.cr}</td>
                      <td>{row.ni}</td>
                      <td>{row.mo}</td>
                      <td>{row.mn}</td>
                      <td>{row.si}</td>
                      <td>{row.apps}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div id="schedule" style={{ marginTop: 48 }}>
            <h2 className="thin-heading dark" style={{ textAlign: 'left', fontWeight: 900 }}>
              ASME B36.19M Pipe Schedule Wall Thickness (mm)
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 18 }}>
              Standard outside diameter and wall thickness chart across Sch 5S to Sch XXS
            </p>
            <div className="eng-table-wrap">
              <table className="eng-table">
                <thead>
                  <tr>
                    <th>NPS</th>
                    <th>DN</th>
                    <th>OD (mm)</th>
                    <th>Sch 5S</th>
                    <th>Sch 10S</th>
                    <th>Sch 40S</th>
                    <th>Sch 80S</th>
                    <th>Sch 160</th>
                    <th>Sch XXS</th>
                  </tr>
                </thead>
                <tbody>
                  {SCHEDULE_ROWS.map((r) => (
                    <tr key={r[0]}>
                      <td>
                        <strong>{r[0]}</strong>
                      </td>
                      <td>{r[1]}</td>
                      <td>{r[2]}</td>
                      <td>{r[3]}</td>
                      <td>{r[4]}</td>
                      <td>{r[5]}</td>
                      <td>{r[6]}</td>
                      <td>{r[7]}</td>
                      <td>{r[8]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div id="guides" style={{ marginTop: 48 }}>
            <h2 className="thin-heading dark" style={{ textAlign: 'left', fontWeight: 900 }}>
              Technical Guide: ASTM A403 Buttweld vs ASTM A182 Forged Fittings
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 18 }}>
              Quick engineering selection comparison for industrial Bills of Materials (BOM)
            </p>
            <div className="eng-table-wrap">
              <table className="eng-table">
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Buttweld Fittings (ASTM A403)</th>
                    <th>Forged Fittings (ASTM A182)</th>
                  </tr>
                </thead>
                <tbody>
                  {FITTINGS_GUIDE_ROWS.map((row) => (
                    <tr key={row[0]}>
                      <td>
                        <strong>{row[0]}</strong>
                      </td>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section
        className="detail-section"
        id="faqs"
        style={{ background: 'var(--white)', padding: '64px 0' }}
      >
        <div className="w-container">
          <h2 className="thin-heading dark">Frequently Asked Questions</h2>
          <p className="thin-sub dark">
            Answers on Neutech Pipe Fittings&apos; Ahmedabad inventory, MTC traceability, Duplex
            2205 specialty &amp; dispatch
          </p>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
