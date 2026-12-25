import { useEffect, useState } from 'react'

const STYLES = `
/* Sharp-edged Aditya University branded notice (Navy #0B233B + Blue #085499 + Saffron #E06324 + Gold #BE9337) */
.au-pn-footer {
  --au-navy: #0b233b;
  --au-blue: #085499;
  --au-saffron: #e06324;
  --au-gold: #d4a63f;
  width: 100%;
  background: var(--au-navy);
  color: #f1f5f9;
  border-top: 3px solid var(--au-saffron);
  padding: 13px 22px;
  font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
  font-size: 12.5px;
  line-height: 1.5;
  position: relative;
  z-index: 40;
  box-sizing: border-box;
  border-radius: 0;
}
.au-pn-footer *, .au-pn-overlay * {
  box-sizing: border-box;
  border-radius: 0 !important;
}
.au-pn-footer[data-pn-theme='crimson'] {
  --au-saffron: #dc2626;
}
.au-pn-footer-inner {
  max-width: 1240px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.au-pn-footer-text {
  margin: 0;
  flex: 1 1 460px;
  color: rgba(241, 245, 249, 0.9);
}
.au-pn-footer-tag {
  display: inline-block;
  background: var(--au-gold);
  color: #0b233b;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 2px 7px;
  margin-right: 9px;
  vertical-align: middle;
}
.au-pn-footer-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.au-pn-footer-btn {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #e2e8f0;
  padding: 6px 12px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
}
.au-pn-footer-btn:hover {
  border-color: var(--au-gold);
  color: var(--au-gold);
}
.au-pn-footer-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--au-saffron);
  color: #ffffff !important;
  text-decoration: none !important;
  padding: 7px 14px;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
}
.au-pn-footer-link:hover {
  background: #c8531b;
}

/* Sharp-edged Modal Dialog */
.au-pn-overlay {
  --pn-navy: #0b233b;
  --pn-blue: #085499;
  --pn-saffron: #e06324;
  --pn-gold: #c8962e;
  --pn-bg: #ffffff;
  --pn-fg: #0b233b;
  --pn-muted: #334155;
  --pn-strip: #f4f7fb;
  --pn-border: #0b233b;
  --pn-line: #cbd5e1;
  --pn-backdrop: rgba(11, 35, 59, 0.68);
  position: fixed;
  inset: 0;
  z-index: 99999;
  background: var(--pn-backdrop);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
  animation: auPnFade 0.16s ease-out;
}
.au-pn-overlay[data-pn-theme='dark'] {
  --pn-bg: #141923;
  --pn-fg: #f8fafc;
  --pn-muted: #cbd5e1;
  --pn-strip: #0e121a;
  --pn-border: #e06324;
  --pn-line: #2a3446;
  --pn-backdrop: rgba(6, 9, 15, 0.78);
}
.au-pn-overlay[data-pn-theme='crimson'] {
  --pn-saffron: #dc2626;
}

@keyframes auPnFade {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes auPnSnap {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.au-pn-dialog {
  width: 100%;
  max-width: 490px;
  background: var(--pn-bg);
  color: var(--pn-fg);
  border: 2px solid var(--pn-border);
  box-shadow: 10px 10px 0 rgba(11, 35, 59, 0.32);
  text-align: left;
  animation: auPnSnap 0.18s ease-out;
}
.au-pn-overlay[data-pn-theme='dark'] .au-pn-dialog {
  box-shadow: 10px 10px 0 rgba(0, 0, 0, 0.55);
}

/* Solid Navy Header Band with Saffron Underline */
.au-pn-band {
  background: var(--pn-navy);
  color: #ffffff;
  border-bottom: 3px solid var(--pn-saffron);
  padding: 12px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.au-pn-band-left {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.au-pn-band-dot {
  width: 8px;
  height: 8px;
  background: var(--pn-saffron);
  display: inline-block;
  flex-shrink: 0;
}
.au-pn-band-uni {
  color: #f3c458;
}
.au-pn-x {
  width: 28px;
  height: 28px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.28);
  color: #ffffff;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}
.au-pn-x:hover {
  background: var(--pn-saffron);
  border-color: var(--pn-saffron);
}

/* Main Body */
.au-pn-body {
  padding: 24px 24px 20px;
}
.au-pn-title {
  margin: 0 0 10px;
  font-size: 20px;
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.015em;
  color: var(--pn-fg);
}
.au-pn-title span {
  color: var(--pn-saffron);
}
.au-pn-copy {
  margin: 0 0 18px;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--pn-muted);
}

/* Sharp Official URL Callout Box */
.au-pn-url-box {
  display: block;
  text-decoration: none !important;
  background: var(--pn-strip);
  border: 1px solid var(--pn-line);
  border-left: 4px solid var(--pn-blue);
  padding: 12px 14px;
  transition: border-color 0.15s ease;
}
.au-pn-url-box:hover {
  border-color: var(--pn-saffron);
  border-left-color: var(--pn-saffron);
}
.au-pn-url-lbl {
  display: block;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--pn-saffron);
  margin-bottom: 3px;
}
.au-pn-url-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 14px;
  font-weight: 700;
  color: var(--pn-blue);
}
.au-pn-overlay[data-pn-theme='dark'] .au-pn-url-row {
  color: #60a5fa;
}
.au-pn-url-row span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Sharp Footer Action Strip */
.au-pn-actions {
  background: var(--pn-strip);
  border-top: 1px solid var(--pn-line);
  padding: 14px 24px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  flex-wrap: wrap;
}
.au-pn-btn-sec, .au-pn-btn-pri {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 40px;
  padding: 0 18px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none !important;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}
.au-pn-btn-sec {
  background: transparent;
  color: var(--pn-fg);
  border: 1.5px solid var(--pn-fg);
}
.au-pn-btn-sec:hover {
  background: var(--pn-fg);
  color: var(--pn-bg);
}
.au-pn-btn-pri {
  background: var(--pn-navy);
  color: #ffffff !important;
  border: 1.5px solid var(--pn-navy);
}
.au-pn-overlay[data-pn-theme='dark'] .au-pn-btn-pri {
  background: var(--pn-saffron);
  border-color: var(--pn-saffron);
}
.au-pn-btn-pri:hover {
  background: var(--pn-saffron);
  border-color: var(--pn-saffron);
}

@media (max-width: 520px) {
  .au-pn-body { padding: 20px 18px 16px; }
  .au-pn-actions { padding: 12px 18px; flex-direction: column-reverse; align-items: stretch; }
  .au-pn-title { font-size: 18px; }
}
`

function CloseIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function ExtIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="square" aria-hidden="true">
      <path d="M18 13v6H5V6h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

export function PhishingAwareness({
  officialUrl,
  siteLabel = 'Aditya University Portal',
  theme = 'navy-gold',
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 2000)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const host = officialUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <>
      <style>{STYLES}</style>

      <footer className="au-pn-footer" data-pn-theme={theme} role="contentinfo">
        <div className="au-pn-footer-inner">
          <p className="au-pn-footer-text">
            <span className="au-pn-footer-tag">Demo Notice</span>
            This website is made intentionally as part of a demonstration on preventing phishing
            attacks and is not intended to harm anyone. Do not submit real credentials.
          </p>
          <div className="au-pn-footer-right">
            <button type="button" className="au-pn-footer-btn" onClick={() => setOpen(true)}>
              View Notice
            </button>
            <a href={officialUrl} target="_blank" rel="noopener noreferrer" className="au-pn-footer-link">
              <span>{host}</span>
              <ExtIcon />
            </a>
          </div>
        </div>
      </footer>

      {open && (
        <div
          className="au-pn-overlay"
          data-pn-theme={theme}
          role="dialog"
          aria-modal="true"
          aria-labelledby="au-pn-heading"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false)
          }}
        >
          <div className="au-pn-dialog">
            <div className="au-pn-band">
              <div className="au-pn-band-left">
                <span className="au-pn-band-dot" aria-hidden="true" />
                <span className="au-pn-band-uni">ADITYA UNIVERSITY</span>
                <span>/ SECURITY NOTICE</span>
              </div>
              <button type="button" className="au-pn-x" onClick={() => setOpen(false)} aria-label="Close notice">
                <CloseIcon />
              </button>
            </div>

            <div className="au-pn-body">
              <h2 id="au-pn-heading" className="au-pn-title">
                Phishing Demo — <span>Not {siteLabel}</span>
              </h2>
              <p className="au-pn-copy">
                This website is made intentionally to demonstrate how to recognize and prevent
                phishing attacks — it is not meant to harm anyone. Do not enter real passwords or
                sensitive information here.
              </p>

              <a href={officialUrl} rel="noopener noreferrer" className="au-pn-url-box">
                <span className="au-pn-url-lbl">Official Website Address</span>
                <div className="au-pn-url-row">
                  <span>{officialUrl}</span>
                  <ExtIcon />
                </div>
              </a>
            </div>

            <div className="au-pn-actions">
              <button type="button" className="au-pn-btn-sec" onClick={() => setOpen(false)}>
                Continue to Demo
              </button>
              <a href={officialUrl} rel="noopener noreferrer" className="au-pn-btn-pri">
                <span>Open Official Site</span>
                <ExtIcon />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
