import { useEffect, useState } from 'react'

const STYLES = `
.au-phish-footer {
  width: 100%;
  background: #0b1220;
  color: #e2e8f0;
  border-top: 3px solid #f59e0b;
  padding: 16px 20px;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Inter, sans-serif;
  font-size: 13px;
  line-height: 1.5;
  position: relative;
  z-index: 40;
  box-sizing: border-box;
}
.au-phish-footer * {
  box-sizing: border-box;
}
.au-phish-footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.au-phish-footer-msg {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  flex: 1 1 420px;
  margin: 0;
}
.au-phish-footer-icon {
  flex-shrink: 0;
  color: #fbbf24;
  margin-top: 2px;
}
.au-phish-footer-msg strong {
  color: #fde68a;
}
.au-phish-footer-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.au-phish-footer-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f59e0b;
  color: #0b1220 !important;
  text-decoration: none !important;
  font-weight: 700;
  font-size: 12.5px;
  padding: 8px 14px;
  border-radius: 8px;
  transition: background 0.15s ease, transform 0.15s ease;
  white-space: nowrap;
}
.au-phish-footer-link:hover {
  background: #fbbf24;
  transform: translateY(-1px);
}
.au-phish-footer-info {
  background: transparent;
  color: #cbd5e1;
  border: 1px solid rgba(203, 213, 225, 0.35);
  border-radius: 8px;
  padding: 7px 12px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.au-phish-footer-info:hover {
  border-color: #fbbf24;
  color: #fde68a;
}

.au-phish-backdrop {
  position: fixed;
  inset: 0;
  z-index: 99999;
  background: rgba(9, 15, 28, 0.76);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  animation: auPhishFadeIn 0.25s ease-out;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Inter, sans-serif;
}
.au-phish-backdrop * {
  box-sizing: border-box;
}
@keyframes auPhishFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes auPhishPopIn {
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.au-phish-modal {
  width: 100%;
  max-width: 500px;
  background: #ffffff;
  color: #0f172a;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.45);
  animation: auPhishPopIn 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  text-align: center;
}
.au-phish-topbar {
  height: 6px;
  background: linear-gradient(90deg, #dc2626, #f59e0b, #13294b);
}
.au-phish-modal-body {
  padding: 26px 26px 24px;
}
.au-phish-badge-circle {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: #fef3c7;
  color: #b45309;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 12px;
}
.au-phish-eyebrow {
  display: inline-block;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #b45309;
  background: #fffbeb;
  border: 1px solid #fde68a;
  padding: 4px 12px;
  border-radius: 999px;
  margin-bottom: 12px;
}
.au-phish-title {
  margin: 0 0 10px;
  font-family: Georgia, Cambria, serif;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.25;
  color: #0f172a;
}
.au-phish-desc {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.55;
  color: #334155;
}
.au-phish-url-box {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 12px 14px;
  margin-bottom: 18px;
  text-align: left;
}
.au-phish-url-lbl {
  display: block;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #64748b;
  margin-bottom: 4px;
}
.au-phish-url-val {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 700;
  color: #15803d !important;
  text-decoration: none !important;
  word-break: break-all;
}
.au-phish-url-val:hover {
  text-decoration: underline !important;
}
.au-phish-url-tip {
  display: block;
  margin-top: 6px;
  font-size: 11.5px;
  color: #64748b;
}
.au-phish-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.au-phish-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  height: 46px;
  border-radius: 10px;
  background: #13294b;
  color: #ffffff !important;
  text-decoration: none !important;
  font-size: 14.5px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: background 0.15s ease;
}
.au-phish-btn-primary:hover {
  background: #0b1930;
}
.au-phish-btn-secondary {
  width: 100%;
  height: 42px;
  border-radius: 10px;
  background: #f1f5f9;
  color: #334155;
  font-size: 13.5px;
  font-weight: 600;
  border: 1px solid #cbd5e1;
  cursor: pointer;
  transition: background 0.15s ease;
}
.au-phish-btn-secondary:hover {
  background: #e2e8f0;
}
@media (max-width: 640px) {
  .au-phish-modal-body {
    padding: 22px 18px 20px;
  }
  .au-phish-title {
    font-size: 19px;
  }
}
`

function ShieldIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  )
}

function ExternalIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

function VerifiedLockIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

export function PhishingAwareness({ officialUrl, siteLabel = 'Aditya University Portal' }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOpen(true)
    }, 2000)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const officialHost = officialUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <>
      <style>{STYLES}</style>

      {/* Permanent educational phishing-prevention disclaimer footer */}
      <footer className="au-phish-footer" role="contentinfo" aria-label="Phishing Awareness Disclaimer">
        <div className="au-phish-footer-inner">
          <p className="au-phish-footer-msg">
            <span className="au-phish-footer-icon">
              <ShieldIcon size={18} />
            </span>
            <span>
              <strong>Phishing Prevention Demonstration:</strong> This website is made intentionally
              as part of a demonstration on preventing phishing attacks and is{' '}
              <strong>not intended to harm people</strong>. Do not submit real passwords or sensitive
              personal information. Always verify the official{' '}
              <strong>adityauniversity.in</strong> domain.
            </span>
          </p>
          <div className="au-phish-footer-actions">
            <button
              type="button"
              className="au-phish-footer-info"
              onClick={() => setOpen(true)}
            >
              Safety Notice
            </button>
            <a
              href={officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="au-phish-footer-link"
            >
              <span>Official: {officialHost}</span>
              <ExternalIcon size={13} />
            </a>
          </div>
        </div>
      </footer>

      {/* 2-second delayed awareness popup modal */}
      {open && (
        <div
          className="au-phish-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="au-phish-dialog-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false)
          }}
        >
          <div className="au-phish-modal">
            <div className="au-phish-topbar" />
            <div className="au-phish-modal-body">
              <div className="au-phish-badge-circle">
                <ShieldIcon size={28} />
              </div>
              <div>
                <span className="au-phish-eyebrow">Phishing Awareness Demonstration</span>
              </div>
              <h2 id="au-phish-dialog-title" className="au-phish-title">
                Not the Official {siteLabel}
              </h2>
              <p className="au-phish-desc">
                This website is made intentionally as part of a{' '}
                <strong>demonstration on preventing phishing attacks</strong> and is{' '}
                <strong>not intended to harm anyone</strong>. Please do not enter real passwords,
                payment details, or sensitive credentials here.
              </p>

              <div className="au-phish-url-box">
                <span className="au-phish-url-lbl">Official Website Address</span>
                <a
                  href={officialUrl}
                  rel="noopener noreferrer"
                  className="au-phish-url-val"
                >
                  <VerifiedLockIcon size={14} />
                  <span>{officialUrl}</span>
                </a>
                <span className="au-phish-url-tip">
                  Tip: Always check the exact spelling of <strong>adityauniversity.in</strong> in
                  your browser address bar before logging in.
                </span>
              </div>

              <div className="au-phish-actions">
                <a
                  href={officialUrl}
                  rel="noopener noreferrer"
                  className="au-phish-btn-primary"
                >
                  <span>Go to Official Site</span>
                  <ExternalIcon size={15} />
                </a>
                <button
                  type="button"
                  className="au-phish-btn-secondary"
                  onClick={() => setOpen(false)}
                >
                  I Understand — Continue Viewing Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
