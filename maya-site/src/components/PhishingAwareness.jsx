import { useEffect, useState } from 'react'

const STYLES = `
/* Minimal, native-feeling phishing notice adapted to each site's palette */
.au-pn-footer {
  --pn-f-bg: #f8fafc;
  --pn-f-fg: #334155;
  --pn-f-muted: #64748b;
  --pn-f-border: #e2e8f0;
  --pn-f-accent: #0f2d59;
  --pn-f-accent-fg: #ffffff;
  width: 100%;
  background: var(--pn-f-bg);
  color: var(--pn-f-fg);
  border-top: 1px solid var(--pn-f-border);
  padding: 12px 20px;
  font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
  font-size: 12.5px;
  line-height: 1.5;
  position: relative;
  z-index: 40;
  box-sizing: border-box;
}
.au-pn-footer *, .au-pn-overlay * { box-sizing: border-box; }

.au-pn-footer[data-pn-theme='dark'] {
  --pn-f-bg: #0f131a;
  --pn-f-fg: #cbd5e1;
  --pn-f-muted: #94a3b8;
  --pn-f-border: #232a38;
  --pn-f-accent: #e38559;
  --pn-f-accent-fg: #ffffff;
}
.au-pn-footer[data-pn-theme='blueprint'] {
  --pn-f-bg: #f4f2ee;
  --pn-f-fg: #18181b;
  --pn-f-muted: #52525b;
  --pn-f-border: #d4d0c8;
  --pn-f-accent: #ee7428;
  --pn-f-accent-fg: #ffffff;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
}
.au-pn-footer[data-pn-theme='blue-orange'] {
  --pn-f-bg: #f1f5f9;
  --pn-f-fg: #1e293b;
  --pn-f-muted: #64748b;
  --pn-f-border: #cbd5e1;
  --pn-f-accent: #0052a3;
  --pn-f-accent-fg: #ffffff;
}
.au-pn-footer[data-pn-theme='crimson'] {
  --pn-f-bg: #fef2f2;
  --pn-f-fg: #450a0a;
  --pn-f-muted: #7f1d1d;
  --pn-f-border: #fecaca;
  --pn-f-accent: #b91c1c;
  --pn-f-accent-fg: #ffffff;
}

.au-pn-footer-inner {
  max-width: 1220px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}
.au-pn-footer-text {
  margin: 0;
  flex: 1 1 420px;
  color: var(--pn-f-fg);
}
.au-pn-footer-text strong { font-weight: 600; }
.au-pn-footer-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.au-pn-footer-btn {
  background: none;
  border: none;
  padding: 0;
  color: var(--pn-f-muted);
  font: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}
.au-pn-footer-btn:hover { color: var(--pn-f-fg); }
.au-pn-footer-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--pn-f-accent) !important;
  text-decoration: none !important;
  font-weight: 600;
  white-space: nowrap;
}
.au-pn-footer-link:hover { text-decoration: underline !important; text-underline-offset: 2px; }

/* Backdrop & Clean Dialog */
.au-pn-overlay {
  --pn-bg: #ffffff;
  --pn-fg: #0f172a;
  --pn-muted: #475569;
  --pn-sub: #64748b;
  --pn-border: #cbd5e1;
  --pn-surface: #f8fafc;
  --pn-primary: #0f2d59;
  --pn-primary-hover: #0a2040;
  --pn-primary-fg: #ffffff;
  --pn-sec-bg: #ffffff;
  --pn-sec-fg: #334155;
  --pn-sec-border: #cbd5e1;
  --pn-icon: #b45309;
  --pn-radius: 10px;
  --pn-backdrop: rgba(11, 25, 48, 0.56);
  --pn-shadow: 0 20px 48px rgba(15, 23, 42, 0.18);
  --pn-font: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;

  position: fixed;
  inset: 0;
  z-index: 99999;
  background: var(--pn-backdrop);
  backdrop-filter: blur(3px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  font-family: var(--pn-font);
  animation: auPnFade 0.18s ease-out;
}
.au-pn-overlay[data-pn-theme='dark'] {
  --pn-bg: #171b24;
  --pn-fg: #f1f5f9;
  --pn-muted: #cbd5e1;
  --pn-sub: #94a3b8;
  --pn-border: #2a3242;
  --pn-surface: #10141c;
  --pn-primary: #e38559;
  --pn-primary-hover: #d47447;
  --pn-primary-fg: #ffffff;
  --pn-sec-bg: transparent;
  --pn-sec-fg: #cbd5e1;
  --pn-sec-border: #334155;
  --pn-icon: #e38559;
  --pn-radius: 12px;
  --pn-backdrop: rgba(7, 10, 16, 0.72);
  --pn-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
}
.au-pn-overlay[data-pn-theme='blueprint'] {
  --pn-bg: #fcfbfa;
  --pn-fg: #0d1117;
  --pn-muted: #3f3f46;
  --pn-sub: #52525b;
  --pn-border: #111827;
  --pn-surface: #f4f2ee;
  --pn-primary: #ee7428;
  --pn-primary-hover: #d6601a;
  --pn-primary-fg: #ffffff;
  --pn-sec-bg: #fcfbfa;
  --pn-sec-fg: #111827;
  --pn-sec-border: #111827;
  --pn-icon: #ee7428;
  --pn-radius: 4px;
  --pn-backdrop: rgba(13, 17, 23, 0.48);
  --pn-shadow: 6px 6px 0 rgba(13, 17, 23, 0.9);
  --pn-font: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
}
.au-pn-overlay[data-pn-theme='blue-orange'] {
  --pn-primary: #0052a3;
  --pn-primary-hover: #003e7d;
  --pn-icon: #ec6b22;
  --pn-border: #dbe4ee;
  --pn-surface: #f6f9fc;
  --pn-radius: 12px;
}
.au-pn-overlay[data-pn-theme='crimson'] {
  --pn-primary: #b91c1c;
  --pn-primary-hover: #991b1b;
  --pn-icon: #b91c1c;
  --pn-border: #fecaca;
  --pn-surface: #fef2f2;
  --pn-radius: 10px;
}

@keyframes auPnFade {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes auPnRise {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.au-pn-dialog {
  width: 100%;
  max-width: 440px;
  background: var(--pn-bg);
  color: var(--pn-fg);
  border: 1px solid var(--pn-border);
  border-radius: var(--pn-radius);
  box-shadow: var(--pn-shadow);
  padding: 22px 24px 20px;
  text-align: left;
  animation: auPnRise 0.2s ease-out;
}
.au-pn-overlay[data-pn-theme='blueprint'] .au-pn-dialog {
  border-width: 1.5px;
}

.au-pn-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}
.au-pn-title-row {
  display: flex;
  align-items: center;
  gap: 9px;
}
.au-pn-icon {
  color: var(--pn-icon);
  flex-shrink: 0;
  display: inline-flex;
}
.au-pn-title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--pn-fg);
}
.au-pn-x {
  background: none;
  border: none;
  color: var(--pn-sub);
  cursor: pointer;
  padding: 2px;
  line-height: 1;
  border-radius: 4px;
  display: inline-flex;
}
.au-pn-x:hover { color: var(--pn-fg); }

.au-pn-copy {
  margin: 0 0 14px;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--pn-muted);
}
.au-pn-overlay[data-pn-theme='blueprint'] .au-pn-copy {
  font-size: 12px;
}

.au-pn-url {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: var(--pn-surface);
  border: 1px solid var(--pn-border);
  border-radius: calc(var(--pn-radius) * 0.65);
  padding: 9px 12px;
  margin-bottom: 18px;
  text-decoration: none !important;
  color: var(--pn-fg) !important;
  font-size: 12.5px;
  font-weight: 600;
}
.au-pn-url span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.au-pn-url small {
  font-size: 11px;
  font-weight: 500;
  color: var(--pn-sub);
  flex-shrink: 0;
}
.au-pn-url:hover { border-color: var(--pn-primary); }

.au-pn-actions {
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
  gap: 6px;
  height: 38px;
  padding: 0 16px;
  border-radius: calc(var(--pn-radius) * 0.65);
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none !important;
  white-space: nowrap;
  transition: background 0.15s ease, border-color 0.15s ease;
}
.au-pn-overlay[data-pn-theme='blueprint'] .au-pn-btn-sec,
.au-pn-overlay[data-pn-theme='blueprint'] .au-pn-btn-pri {
  font-size: 11.5px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.au-pn-btn-sec {
  background: var(--pn-sec-bg);
  color: var(--pn-sec-fg);
  border: 1px solid var(--pn-sec-border);
}
.au-pn-btn-sec:hover { border-color: var(--pn-fg); }
.au-pn-btn-pri {
  background: var(--pn-primary);
  color: var(--pn-primary-fg) !important;
  border: 1px solid var(--pn-primary);
}
.au-pn-btn-pri:hover { background: var(--pn-primary-hover); }

@media (max-width: 520px) {
  .au-pn-dialog { padding: 18px 18px 16px; }
  .au-pn-actions { flex-direction: column-reverse; align-items: stretch; }
}
`

function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function ExtIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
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
            <strong>Demo Notice:</strong> This website is made intentionally as a demonstration for
            preventing phishing attacks and is not meant to harm anyone. Do not enter real
            credentials.
          </p>
          <div className="au-pn-footer-right">
            <button type="button" className="au-pn-footer-btn" onClick={() => setOpen(true)}>
              About notice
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
            <div className="au-pn-head">
              <div className="au-pn-title-row">
                <span className="au-pn-icon"><InfoIcon /></span>
                <h2 id="au-pn-heading" className="au-pn-title">
                  Demo site — not {siteLabel}
                </h2>
              </div>
              <button type="button" className="au-pn-x" onClick={() => setOpen(false)} aria-label="Close notice">
                <CloseIcon />
              </button>
            </div>

            <p className="au-pn-copy">
              This page was built as a phishing-awareness demonstration and is not intended to harm
              anyone. Please don&apos;t enter real passwords or personal details here.
            </p>

            <a href={officialUrl} rel="noopener noreferrer" className="au-pn-url">
              <span>{officialUrl}</span>
              <small>Official</small>
            </a>

            <div className="au-pn-actions">
              <button type="button" className="au-pn-btn-sec" onClick={() => setOpen(false)}>
                Continue to demo
              </button>
              <a href={officialUrl} rel="noopener noreferrer" className="au-pn-btn-pri">
                <span>Open official site</span>
                <ExtIcon />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
