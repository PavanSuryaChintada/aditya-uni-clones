import { useState, useEffect, useRef } from 'react'
import { supabase } from './lib/supabase'

const CURRENT_YEAR = new Date().getFullYear()

const CREDENTIAL_TYPES = [
  {
    type: 'Global Certification',
    color: '#1f4e9c',
    bg: '#e8effa',
    icon: 'fa-globe',
    badgeLabel: 'Global',
    description:
      'Industry-recognised certifications earned through DoTT-facilitated programs. A soft copy opens from the certificate icon where available.',
  },
  {
    type: 'Training Certificate',
    color: '#1e7f4d',
    bg: '#e6f4ec',
    icon: 'fa-graduation-cap',
    badgeLabel: 'Training',
    description:
      'Completion certificates for technical training courses conducted by the department.',
  },
  {
    type: 'Digital Badge',
    color: '#6b3fa0',
    bg: '#f0eaf8',
    icon: 'fa-certificate',
    badgeLabel: 'Badge',
    description:
      'Skill badges issued digitally, along with the issuing organisation and a link to the badge.',
  },
  {
    type: 'Internship Certificate',
    color: '#b45309',
    bg: '#fbf0e2',
    icon: 'fa-briefcase',
    badgeLabel: 'Internship',
    description:
      'Certificates issued on completion of departmental internships, listed by technology.',
  },
]

const TYPE_META = Object.fromEntries(CREDENTIAL_TYPES.map((t) => [t.type, t]))

export default function App() {
  const [certInput, setCertInput] = useState('')
  const [validationError, setValidationError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null) // { query, items, error }
  const inputRef = useRef(null)
  const resultRef = useRef(null)

  // Exact scroll reveal behavior matching original site
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-stagger')
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('is-visible')
              io.unobserve(e.target)
            }
          })
        },
        { threshold: 0.15 },
      )
      els.forEach((el) => io.observe(el))
      return () => io.disconnect()
    }
    els.forEach((el) => el.classList.add('is-visible'))
  }, [])

  // Bring verification result into view when loaded
  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [result])

  async function handleVerify(e) {
    e.preventDefault()
    const q = certInput.trim()
    if (!q) {
      setValidationError(true)
      inputRef.current?.focus()
      return
    }
    setValidationError(false)
    setLoading(true)

    try {
      const { data, error } = await supabase
        .from('dottverify_certificates')
        .select('*')
        .or(`certificate_id.ilike.${q},holder_roll_no.ilike.${q}`)
        .order('issued_date', { ascending: false })

      if (error) throw error
      const items = data || []

      // Log verification attempt (INSERT-only audit table, non-blocking)
      supabase
        .from('dottverify_lookup_logs')
        .insert({ query_input: q, matched_count: items.length })
        .then(() => {})

      setResult({ query: q, items, error: null })
    } catch (err) {
      setResult({
        query: q,
        items: [],
        error: err.message || 'Unable to reach verification service. Please try again.',
      })
    } finally {
      setLoading(false)
    }
  }

  function handleClear() {
    setResult(null)
    setCertInput('')
    setValidationError(false)
    inputRef.current?.focus()
  }

  const holderName = result?.items?.[0]?.holder_name || ''
  const holderRoll = result?.items?.[0]?.holder_roll_no || ''

  return (
    <>
      <a className="skip-link" href="#verify">
        Skip to verification
      </a>

      {/* ======================= Header ======================= */}
      <header className="site-header">
        <div className="container-x header-inner">
          <a className="brand" href="#verify">
            <img
              src="/images/dottlogo.png"
              alt="DoTT — Department of Technical Training"
              style={{ width: 250, height: 80, objectFit: 'contain' }}
            />
          </a>

          <nav className="site-nav" id="site-nav" aria-label="Main navigation">
            <ul>
              <li>
                <a href="#credential-types">Credential types</a>
              </li>
              <li>
                <a href="#how-it-works">How it works</a>
              </li>
              <li>
                <a href="#help">Help</a>
              </li>
              <li>
                <a href="#verify" className="nav-cta">
                  <i className="fa fa-search" aria-hidden="true" /> Verify a certificate
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* ======================= Hero + form ======================= */}
        <section className="hero" id="verify">
          <div className="container-x hero-grid">
            <div>
              <h1>Verify a DoTT-issued certificate</h1>
              <p className="lede">
                This fraud-prevention service confirms whether a certificate was issued by the
                Department of Technical Training. Enter the Certificate ID printed on the document
                to see the holder&apos;s name and every verified credential on record.
              </p>
              <div className="hero-actions">
                <a className="btn-x btn-x--ghost" href="#how-it-works">
                  <i className="fa fa-info-circle" aria-hidden="true" /> How verification works
                </a>
                <a className="btn-x btn-x--ghost" href="#credential-types">
                  <i className="fa fa-list-ul" aria-hidden="true" /> Credential types
                </a>
              </div>
            </div>

            <div className="verify-card">
              <h2>Check a credential</h2>
              <p className="hint">
                Certificate IDs are printed on every certificate issued by the department.
              </p>

              <form onSubmit={handleVerify} noValidate>
                <label className="cert-label" htmlFor="certificate_number">
                  Certificate ID / Roll Number / Emp ID
                </label>
                <input
                  ref={inputRef}
                  type="text"
                  className="form-control"
                  id="certificate_number"
                  name="certificate_number"
                  value={certInput}
                  onChange={(e) => {
                    setCertInput(e.target.value)
                    if (validationError && e.target.value.trim()) setValidationError(false)
                  }}
                  placeholder="e.g. 20000008"
                  autoComplete="off"
                  required
                  aria-describedby="cert-error"
                  style={{ width: '100%' }}
                />
                <span
                  className="text-danger"
                  id="cert-error"
                  role="alert"
                  style={{ display: validationError ? 'block' : 'none' }}
                >
                  *Please Enter Certificate ID
                </span>
                <button
                  className={`btn btn-verify${loading ? ' is-loading' : ''}`}
                  type="submit"
                  name="verify_submit"
                  disabled={loading}
                >
                  <i
                    className={`fa ${loading ? 'fa-circle-o-notch' : 'fa-search'}`}
                    aria-hidden="true"
                  />{' '}
                  {loading ? 'Verifying…' : 'Verify certificate'}
                </button>
              </form>

              <p className="accepted">
                <i className="fa fa-check" aria-hidden="true" />
                Accepts Global, Training, Digital Badge and Internship certificate IDs, or a student
                roll number / employee ID to list all credentials.
              </p>
            </div>
          </div>
        </section>

        {/* ======================= Result ======================= */}
        {result && (
          <section className="result" id="result" ref={resultRef}>
            <div className="container-x">
              {result.items.length > 0 ? (
                <div className="result-panel">
                  <div className="result-panel__head">
                    <div className="status">
                      <i className="fa fa-check-circle" aria-hidden="true" />
                      <span>Verified record found</span>
                    </div>
                    <div className="result-panel__tools no-print">
                      <span className="query">
                        Query: <code>{result.query}</code>
                      </span>
                      <button
                        type="button"
                        className="btn-x btn-x--primary btn-x--sm"
                        onClick={() => window.print()}
                      >
                        <i className="fa fa-file-pdf-o" aria-hidden="true" /> Download transcript PDF
                      </button>
                      <button
                        type="button"
                        className="btn-x btn-x--sm"
                        style={{ borderColor: '#d9e0ea', background: '#fff' }}
                        onClick={handleClear}
                      >
                        New search
                      </button>
                    </div>
                  </div>

                  <div className="result-panel__body">
                    <div className="holder">
                      <div className="holder__avatar" aria-hidden="true">
                        <i className="fa fa-user" />
                      </div>
                      <div>
                        <span className="holder__label">
                          Credential holder {holderRoll ? `· ${holderRoll}` : ''}
                        </span>
                        <div className="holder__name">{holderName}</div>
                      </div>
                      <div className="holder__count">
                        {result.items.length}{' '}
                        {result.items.length === 1 ? 'credential' : 'credentials'} on record
                      </div>
                    </div>

                    <ul className="credential-list">
                      {result.items.map((item, idx) => {
                        const meta = TYPE_META[item.credential_type] || CREDENTIAL_TYPES[0]
                        return (
                          <li
                            key={item.certificate_id}
                            className="credential"
                            style={{
                              '--cat-color': meta.color,
                              '--cat-bg': meta.bg,
                              '--i': idx,
                            }}
                          >
                            <div className="credential__icon" aria-hidden="true">
                              <i className={`fa ${meta.icon}`} />
                            </div>
                            <div className="credential__body">
                              <div className="credential__name">{item.credential_title}</div>
                              <div className="credential__meta">
                                <span className="credential__badge">{item.credential_type}</span>
                                <span className="credential__type">
                                  ID: <strong>{item.certificate_id}</strong>
                                </span>
                                <span className="credential__type">{item.issuer}</span>
                                {item.issued_date && (
                                  <span className="credential__type">
                                    Issued: {item.issued_date}
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="credential__actions">
                              {item.soft_copy_url || item.badge_url ? (
                                <a
                                  href={item.soft_copy_url || item.badge_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="credential__file no-print"
                                >
                                  <i
                                    className={`fa ${
                                      item.soft_copy_url ? 'fa-file-text-o' : 'fa-external-link'
                                    }`}
                                    aria-hidden="true"
                                  />
                                  {item.soft_copy_url ? 'Soft copy' : 'View badge'}
                                </a>
                              ) : (
                                <span className="credential__nofile no-print">
                                  <i className="fa fa-file-o" aria-hidden="true" /> No soft copy
                                </span>
                              )}
                              <span className="credential__status">
                                <i className="fa fa-check-circle" aria-hidden="true" />
                                {item.status}
                              </span>
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="result-panel result-panel--error">
                  <div className="result-panel__head">
                    <div className="status">
                      <i className="fa fa-times-circle" aria-hidden="true" />
                      <span>{result.error ? 'Verification error' : 'No matching record found'}</span>
                    </div>
                    <div className="result-panel__tools">
                      <span className="query">
                        Query: <code>{result.query}</code>
                      </span>
                    </div>
                  </div>
                  <div className="not-found-body">
                    <p>
                      {result.error
                        ? result.error
                        : `We could not find any published DoTT credential matching “${result.query}”.`}
                    </p>
                    <ul>
                      <li>Double-check the Certificate ID printed on the document.</li>
                      <li>Try entering the holder&apos;s roll number or employee ID instead.</li>
                      <li>
                        If the certificate is genuine, contact the department at{' '}
                        <strong>support_tt@adityauniversity.in</strong> or{' '}
                        <strong>+91 6300 4590 01</strong> for manual verification.
                      </li>
                    </ul>
                    <button
                      type="button"
                      className="btn-x btn-x--primary btn-x--sm"
                      onClick={handleClear}
                    >
                      Try another ID
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ======================= Credential types ======================= */}
        <section className="section" id="credential-types">
          <div className="container-x">
            <div className="section-head reveal">
              <h2>Credentials this portal verifies</h2>
              <p>
                Every result is shown with the style of its credential type, so you can tell at a
                glance what kind of document you are looking at.
              </p>
            </div>
            <div className="type-grid reveal-stagger">
              {CREDENTIAL_TYPES.map((ct) => (
                <div
                  key={ct.type}
                  className="type-card"
                  style={{ '--cat-color': ct.color, '--cat-bg': ct.bg }}
                >
                  <div className="type-card__icon" aria-hidden="true">
                    <i className={`fa ${ct.icon}`} />
                  </div>
                  <h3>{ct.type}</h3>
                  <p>{ct.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= How it works ======================= */}
        <section className="section section--alt" id="how-it-works">
          <div className="container-x">
            <div className="section-head reveal">
              <h2>How verification works</h2>
              <p>
                Three steps, no account required. Results come directly from the department&apos;s
                records.
              </p>
            </div>
            <div className="steps reveal-stagger">
              <div className="step">
                <span className="step__num" aria-hidden="true">
                  1
                </span>
                <h3>Locate the Certificate ID</h3>
                <p>
                  It is printed on every certificate issued by the Department of Technical Training,
                  usually near the bottom or beside the seal.
                </p>
              </div>
              <div className="step">
                <span className="step__num" aria-hidden="true">
                  2
                </span>
                <h3>Enter the ID and verify</h3>
                <p>
                  Type the Certificate ID for a single document, or a roll number / employee ID to
                  see every credential held by that person.
                </p>
              </div>
              <div className="step">
                <span className="step__num" aria-hidden="true">
                  3
                </span>
                <h3>Review the record</h3>
                <p>
                  Confirm the holder&apos;s name and the credential details match the physical
                  certificate. Open the soft copy where one is on file, or download a transcript PDF
                  listing every credential for that roll number.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================= Help ======================= */}
        <section className="section" id="help">
          <div className="container-x">
            <div className="notice reveal">
              <div className="notice__icon" aria-hidden="true">
                <i className="fa fa-question-circle" />
              </div>
              <div>
                <h3>About this service</h3>
                <p>
                  Welcome to the DoTT Certificate Verification Site. This fraud prevention system
                  can be used to verify Department of Technical Training certificates held by
                  candidates. Upon entering the Certificate ID, authentication details relating to
                  the holder of the certificate are presented.
                </p>
                <p>
                  If a genuine certificate is not found, the record may not yet be published.
                  Contact the department with the Certificate ID and holder name for manual
                  verification.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ======================= Footer ======================= */}
      <footer className="site-footer">
        <div className="container-x">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">
                <img
                  src="/images/Aditya_university_logo.png"
                  alt="Aditya University"
                  style={{ width: 50, height: 50, objectFit: 'contain' }}
                />
                <strong>Department of Technical Training</strong>
              </div>
              <p>
                Official certificate verification service for Global Certifications, Training
                Certificates, Digital Badges and Internship Certificates issued by DoTT.
              </p>
            </div>
            <div>
              <h4>On this page</h4>
              <ul>
                <li>
                  <a href="#verify">Verify a certificate</a>
                </li>
                <li>
                  <a href="#credential-types">Credential types</a>
                </li>
                <li>
                  <a href="#how-it-works">How it works</a>
                </li>
                <li>
                  <a href="#help">Help</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li>📞 +91 6300 4590 01</li>
                <li>📩 support_tt@adityauniversity.in</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; {CURRENT_YEAR} Aditya University. All rights reserved.</span>
            <span>Certificate Verification Portal</span>
          </div>
        </div>
      </footer>
    </>
  )
}
