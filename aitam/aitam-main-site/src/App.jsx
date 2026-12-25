import { useState, useEffect, useMemo } from 'react'
import {
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  ChevronUp,
  Check,
  Play,
  MapPin,
  Clock,
  Star,
  X,
} from 'lucide-react'
import circularsData from './data/circulars.json'
import {
  TOP_BAR_LINKS,
  NAV_MENUS,
  HERO_SLIDES,
  FEATURES,
  ABOUT_TABS,
  STATS,
  CAMPUS_LIFE,
  TESTIMONIALS,
  EVENTS,
  BRANDS,
} from './data/siteData'
import { supabase } from './lib/supabase'

function resolveCircularUrl(href) {
  if (!href) return 'https://adityatekkali.edu.in/'
  if (/^https?:\/\//i.test(href)) return href
  return `https://adityatekkali.edu.in/${href.replace(/^\/+/, '')}`
}

export default function App() {
  const [slide, setSlide] = useState(0)
  const [aboutTab, setAboutTab] = useState('about')
  const [perPage, setPerPage] = useState(10)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [testStart, setTestStart] = useState(0)
  const [videoOpen, setVideoOpen] = useState(false)
  const [regOpen, setRegOpen] = useState(false)
  const [regForm, setRegForm] = useState({
    full_name: '',
    email: '',
    mobile: '',
    program: 'B.Tech',
    branch: 'CSE',
    city: '',
    state: 'Andhra Pradesh',
    qualification: 'Intermediate / 12th',
    message: '',
  })
  const [regSaving, setRegSaving] = useState(false)
  const [regRef, setRegRef] = useState('')
  const [regErr, setRegErr] = useState('')

  async function handleAdmissionSubmit(e) {
    e.preventDefault()
    setRegErr('')
    if (!regForm.full_name.trim() || !regForm.email.includes('@') || regForm.mobile.replace(/\D/g, '').length < 10) {
      setRegErr('Please enter your name, valid email, and 10-digit mobile number.')
      return
    }
    setRegSaving(true)
    const ref = `AITAM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      const { error } = await supabase.from('aitam_main_registrations').insert({
        ref_code: ref,
        full_name: regForm.full_name.trim(),
        email: regForm.email.trim().toLowerCase(),
        mobile: regForm.mobile.trim(),
        program: regForm.program,
        branch: regForm.branch,
        city: regForm.city.trim() || null,
        state: regForm.state,
        qualification: regForm.qualification,
        message: regForm.message.trim() || null,
      })
      if (error) throw error
      setRegRef(ref)
    } catch (err) {
      setRegErr(err.message || 'Could not submit registration. Please try again.')
    } finally {
      setRegSaving(false)
    }
  }

  useEffect(() => {
    const id = setInterval(() => {
      setSlide((s) => (s + 1) % HERO_SLIDES.length)
    }, 6000)
    return () => clearInterval(id)
  }, [])

  const activeAbout = ABOUT_TABS.find((t) => t.id === aboutTab) || ABOUT_TABS[0]

  const filteredCirculars = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return circularsData
    return circularsData.filter(
      (c) => c.title.toLowerCase().includes(q) || c.date.toLowerCase().includes(q),
    )
  }, [search])

  const totalPages = Math.max(1, Math.ceil(filteredCirculars.length / perPage))
  const safePage = Math.min(page, totalPages)
  const startIdx = (safePage - 1) * perPage
  const visibleCirculars = filteredCirculars.slice(startIdx, startIdx + perPage)
  const endIdx = Math.min(filteredCirculars.length, startIdx + visibleCirculars.length)

  const pageNumbers = useMemo(() => {
    const nums = []
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) nums.push(i)
    } else {
      nums.push(1)
      if (safePage > 3) nums.push('...')
      const from = Math.max(2, safePage - 1)
      const to = Math.min(totalPages - 1, safePage + 1)
      for (let i = from; i <= to; i++) nums.push(i)
      if (safePage < totalPages - 2) nums.push('...')
      nums.push(totalPages)
    }
    return nums
  }, [safePage, totalPages])

  const visibleTestimonials = [0, 1, 2].map(
    (offset) => TESTIMONIALS[(testStart + offset) % TESTIMONIALS.length],
  )

  return (
    <div id="top" style={{ background: '#ffffff', overflowX: 'clip' }}>
      {/* ================= TOP UTILITY BAR ================= */}
      <div className="aitam-topbar">
        <div className="container">
          <ul className="aitam-topbar-list">
            {TOP_BAR_LINKS.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                  {item.isNew && (
                    <img src="/img/newText.gif" alt="New" className="aitam-new-gif" />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ================= STICKY MAIN HEADER ================= */}
      <header className="aitam-header-main">
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 20,
              padding: '8px 0',
              flexWrap: 'wrap',
            }}
          >
            <a href="#top" style={{ flexShrink: 0 }}>
              <img
                src="/assets/images/logo/newlogo.jpg"
                alt="AITAM — Aditya Institute of Technology and Management"
                style={{ height: 64, width: 'auto', objectFit: 'contain' }}
              />
            </a>

            <nav aria-label="Main navigation" style={{ flex: 1, minWidth: 260 }}>
              <ul className="aitam-nav-ul">
                {NAV_MENUS.map((menu) => (
                  <li key={menu.label} className="aitam-nav-li">
                    {menu.items ? (
                      <>
                        <button type="button" className="aitam-nav-link">
                          {menu.label} <ChevronDown size={14} />
                        </button>
                        <ul className="aitam-submenu">
                          {menu.items.map((sub) => (
                            <li key={sub.label}>
                              <a
                                href={sub.href}
                                target={sub.href.startsWith('http') ? '_blank' : undefined}
                                rel={sub.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                              >
                                {sub.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <a
                        href={menu.href}
                        className="aitam-nav-link"
                        target={menu.href.startsWith('http') ? '_blank' : undefined}
                        rel={menu.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {menu.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {/* ================= HERO SLIDER ================= */}
      <section className="aitam-hero">
        {HERO_SLIDES.map((s, i) => (
          <div key={s.img} className={`aitam-slide ${i === slide ? 'is-active' : ''}`}>
            <img src={s.img} alt={s.title} className="aitam-slide-img" />
            <div className="aitam-slide-overlay" />
            <div className="aitam-slide-content">
              <div className="aitam-hero-sub">{s.subtitle}</div>
              <h1 className="aitam-hero-title">{s.title}</h1>
              <p className="aitam-hero-code">{s.code}</p>
              <div>
                <button
                  type="button"
                  onClick={() => { setRegRef(''); setRegErr(''); setRegOpen(true) }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    background: '#ee4a62',
                    color: '#ffffff',
                    padding: '15px 30px',
                    borderRadius: 5,
                    border: 'none',
                    fontWeight: 600,
                    fontSize: 15,
                    cursor: 'pointer',
                  }}
                >
                  {s.cta} <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          className="aitam-hero-arrow next"
          aria-label="Next slide"
          onClick={() => setSlide((s) => (s + 1) % HERO_SLIDES.length)}
        >
          <ArrowRight size={18} />
        </button>
        <button
          type="button"
          className="aitam-hero-arrow prev"
          aria-label="Previous slide"
          onClick={() => setSlide((s) => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
        >
          <ArrowLeft size={18} />
        </button>
      </section>

      {/* ================= 3 FEATURE CARDS ================= */}
      <div className="aitam-features-wrap">
        <div className="aitam-features-card">
          {FEATURES.map((f) => (
            <div key={f.title} className={`aitam-feature-item ${f.tint ? 'is-tint' : ''}`}>
              <img src={f.icon} alt={f.title} />
              <div>
                <h5>{f.title}</h5>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= ABOUT US ================= */}
      <section id="about" style={{ padding: '100px 0 80px', position: 'relative' }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div
                style={{
                  fontSize: 13.5,
                  fontWeight: 600,
                  letterSpacing: 1.5,
                  color: '#808080',
                  textTransform: 'uppercase',
                  marginBottom: 12,
                }}
              >
                ABOUT US
              </div>
              <h2
                style={{
                  fontFamily: "'Spartan', sans-serif",
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.55rem)',
                  fontWeight: 700,
                  lineHeight: 1.25,
                  color: '#181818',
                  marginBottom: 12,
                }}
              >
                We Provide Best <span style={{ color: '#1ab69d' }}>Quality</span> Education For You
              </h2>
              <div
                style={{
                  width: 96,
                  height: 6,
                  borderRadius: 999,
                  background: '#1ab69d',
                  marginBottom: 28,
                }}
              />

              {/* Tabs */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 20,
                  marginBottom: 22,
                  alignItems: 'center',
                }}
              >
                {ABOUT_TABS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setAboutTab(t.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      borderBottom: aboutTab === t.id ? '2px solid #ee4a62' : '2px solid transparent',
                      padding: '4px 0',
                      fontFamily: "'Spartan', sans-serif",
                      fontSize: 16,
                      fontWeight: 700,
                      color: aboutTab === t.id ? '#ee4a62' : '#181818',
                      cursor: 'pointer',
                      paddingRight: idx < 2 ? 16 : 0,
                      borderRight: idx < 2 ? '1px solid #d1d5db' : 'none',
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <p
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: 15,
                  lineHeight: 1.85,
                  color: '#6b7280',
                  marginBottom: 20,
                }}
              >
                {activeAbout.text}
              </p>

              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {activeAbout.bullets.map((b) => (
                  <li
                    key={b}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      marginBottom: 10,
                      fontFamily: "'Poppins', sans-serif",
                      fontSize: 15,
                      color: '#181818',
                      fontWeight: 500,
                    }}
                  >
                    <Check size={17} color="#ee4a62" strokeWidth={2.8} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-lg-6">
              <div style={{ position: 'relative', paddingBottom: 90 }}>
                <img
                  src="/assets/images/bg/19082024.webp"
                  alt="AITAM surveying lab students"
                  style={{
                    width: '82%',
                    borderRadius: 10,
                    boxShadow: '0 20px 50px rgba(0,0,0,0.12)',
                    display: 'block',
                  }}
                />
                <img
                  src="/assets/images/bg/18082024-1.webp"
                  alt="AITAM engineering students"
                  style={{
                    position: 'absolute',
                    right: 0,
                    bottom: 0,
                    width: '48%',
                    borderRadius: 10,
                    boxShadow: '0 20px 50px rgba(0,0,0,0.16)',
                    border: '6px solid #ffffff',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section style={{ padding: '40px 0 80px', textAlign: 'center' }}>
        <div className="container">
          <h2
            style={{
              fontFamily: "'Spartan', sans-serif",
              fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
              fontWeight: 700,
              color: '#181818',
              marginBottom: 10,
            }}
          >
            Best Autonomous College in AP
          </h2>
          <div
            style={{
              width: 96,
              height: 6,
              borderRadius: 999,
              background: '#1ab69d',
              margin: '0 auto 42px',
            }}
          />

          <div className="row g-4">
            {STATS.map((s) => (
              <div key={s.label} className="col-6 col-lg-3">
                <div
                  style={{
                    background: '#ffffff',
                    borderRadius: 10,
                    padding: '38px 20px',
                    boxShadow: '0 14px 40px rgba(0,0,0,0.06)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Spartan', sans-serif",
                      fontSize: 38,
                      fontWeight: 800,
                      color: s.color,
                      marginBottom: 8,
                    }}
                  >
                    {s.value}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontSize: 13,
                      fontWeight: 600,
                      letterSpacing: 0.8,
                      color: '#181818',
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= VIRTUAL TOUR ================= */}
      <section style={{ padding: '30px 0 90px', textAlign: 'center' }}>
        <div className="container">
          <h2
            style={{
              fontFamily: "'Spartan', sans-serif",
              fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
              fontWeight: 700,
              color: '#181818',
              marginBottom: 10,
            }}
          >
            Aitam College Virtual Tour
          </h2>
          <div
            style={{
              width: 96,
              height: 6,
              borderRadius: 999,
              background: '#1ab69d',
              margin: '0 auto 38px',
            }}
          />
          <div
            style={{
              borderRadius: 10,
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
              height: 490,
            }}
          >
            <iframe
              title="AITAM College Virtual Tour"
              src="https://www.easytourz.com/BT-EmabedTour/all/7f788f014369a2c3"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ================= CAMPUS LIFE ================= */}
      <section style={{ padding: '40px 0 90px' }}>
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <img
                src="/assets/images/bg/19082024-2.webp"
                alt="AITAM Chemistry Lab"
                style={{
                  width: '100%',
                  borderRadius: 8,
                  boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
                }}
              />
            </div>
            <div className="col-lg-6">
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: 10,
                  padding: '44px 40px',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: 1.5,
                    color: '#808080',
                    textTransform: 'uppercase',
                  }}
                >
                  AITAM
                </div>
                <h2
                  style={{
                    fontFamily: "'Spartan', sans-serif",
                    fontSize: 34,
                    fontWeight: 700,
                    color: '#181818',
                    margin: '8px 0 10px',
                  }}
                >
                  Campus Life
                </h2>
                <div
                  style={{
                    width: 84,
                    height: 6,
                    borderRadius: 999,
                    background: '#1ab69d',
                    marginBottom: 28,
                  }}
                />

                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                  {CAMPUS_LIFE.map((c) => (
                    <div key={c.title} style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
                      <span
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          background: c.bg,
                          color: c.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 26,
                          flexShrink: 0,
                        }}
                      >
                        <i className={c.icon} />
                      </span>
                      <div>
                        <h5
                          style={{
                            fontFamily: "'Spartan', sans-serif",
                            fontSize: 18,
                            fontWeight: 700,
                            color: '#181818',
                            margin: '0 0 6px',
                          }}
                        >
                          {c.title}
                        </h5>
                        <p style={{ fontSize: 14.5, color: '#6b7280', margin: 0 }}>{c.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LATEST CIRCULARS ================= */}
      <section id="circulars" style={{ padding: '40px 0 80px', background: '#fcfcfd' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 34 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: 1.5,
                color: '#808080',
                textTransform: 'uppercase',
              }}
            >
              CIRCULARS &amp; NOTIFICATIONS
            </div>
            <h2
              style={{
                fontFamily: "'Spartan', sans-serif",
                fontSize: 'clamp(1.9rem, 3vw, 2.6rem)',
                fontWeight: 700,
                color: '#181818',
                margin: '8px 0 12px',
              }}
            >
              Latest Circulars
            </h2>
            <div
              style={{
                width: 96,
                height: 6,
                borderRadius: 999,
                background: '#1ab69d',
                margin: '0 auto',
              }}
            />
          </div>

          <div className="aitam-circ-controls">
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              Show
              <select
                className="aitam-circ-select"
                value={perPage}
                onChange={(e) => {
                  setPerPage(Number(e.target.value))
                  setPage(1)
                }}
              >
                {[10, 25, 50, 100].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              Circulars
            </label>

            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              Search:
              <input
                type="search"
                className="aitam-circ-search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setPage(1)
                }}
              />
            </label>
          </div>

          <div style={{ overflowX: 'auto', background: '#fff', border: '1px solid #e5e7eb' }}>
            <table className="aitam-circ-table">
              <thead>
                <tr>
                  <th style={{ width: 150 }}>Date</th>
                  <th>Circulars &amp; Notifications</th>
                </tr>
              </thead>
              <tbody>
                {visibleCirculars.map((c, i) => (
                  <tr key={`${c.date}-${c.title}-${i}`}>
                    <td style={{ whiteSpace: 'nowrap' }}>{c.date}</td>
                    <td>
                      <a
                        href={resolveCircularUrl(c.href)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {c.title}
                      </a>
                      {c.isNew && (
                        <img
                          src="/img/newText.gif"
                          alt="New"
                          className="aitam-new-gif"
                          style={{ marginLeft: 6 }}
                        />
                      )}
                    </td>
                  </tr>
                ))}
                {visibleCirculars.length === 0 && (
                  <tr>
                    <td colSpan={2} style={{ textAlign: 'center', padding: 24, color: '#6b7280' }}>
                      No matching circulars found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="aitam-pagination">
            <div>
              Showing {filteredCirculars.length === 0 ? 0 : startIdx + 1} to {endIdx} of{' '}
              {filteredCirculars.length} Circulars and Notifications
            </div>
            <div className="aitam-page-btns">
              <button
                type="button"
                className="aitam-page-btn"
                disabled={safePage <= 1}
                onClick={() => setPage(safePage - 1)}
              >
                Previous
              </button>
              {pageNumbers.map((n, idx) =>
                n === '...' ? (
                  <span key={`dots-${idx}`} className="aitam-page-btn" style={{ cursor: 'default' }}>
                    …
                  </span>
                ) : (
                  <button
                    key={n}
                    type="button"
                    className={`aitam-page-btn ${safePage === n ? 'is-active' : ''}`}
                    onClick={() => setPage(n)}
                  >
                    {n}
                  </button>
                ),
              )}
              <button
                type="button"
                className="aitam-page-btn"
                disabled={safePage >= totalPages}
                onClick={() => setPage(safePage + 1)}
              >
                Next
              </button>
            </div>
          </div>

          {/* AICTE Feedback Strip */}
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <h4
              style={{
                fontFamily: "'Spartan', sans-serif",
                fontSize: 19,
                fontWeight: 700,
                color: '#181818',
                marginBottom: 6,
              }}
            >
              AICTE Feedback Portal.{' '}
              <a
                href="https://facilities.aicte-india.org/feedback/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#ee4a62', textDecoration: 'none' }}
              >
                Click Here <ArrowRight size={17} style={{ verticalAlign: 'middle' }} />
              </a>
            </h4>
            <p style={{ fontSize: 14, color: '#6b7280', margin: 0 }}>
              Feedback Facility of Students and Faculty Available in the AICTE web portal
            </p>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section style={{ padding: '80px 0', background: '#fafbfc' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: 1.5,
                color: '#808080',
                textTransform: 'uppercase',
              }}
            >
              TESTIMONIALS
            </div>
            <h2
              style={{
                fontFamily: "'Spartan', sans-serif",
                fontSize: 'clamp(1.9rem, 3vw, 2.6rem)',
                fontWeight: 700,
                color: '#181818',
                margin: '8px 0 12px',
              }}
            >
              What Our Students
              <br />
              Have To Say
            </h2>
            <div
              style={{
                width: 96,
                height: 6,
                borderRadius: 999,
                background: '#1ab69d',
                margin: '0 auto',
              }}
            />
          </div>

          <div className="row g-4">
            {visibleTestimonials.map((t) => (
              <div key={t.name} className="col-md-4">
                <div
                  style={{
                    background: '#ffffff',
                    borderRadius: 10,
                    padding: '32px 28px',
                    boxShadow: '0 16px 40px rgba(0,0,0,0.06)',
                    minHeight: 230,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <img
                      src="/assets/images/logo/newlogo.jpg"
                      alt="AITAM"
                      style={{ height: 42, width: 'auto', marginBottom: 16 }}
                    />
                    <p style={{ fontSize: 14.5, lineHeight: 1.7, color: '#374151', marginBottom: 16 }}>
                      {t.quote}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: 3 }}>
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} size={16} fill="#f8b81f" color="#f8b81f" />
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 18, paddingLeft: 12 }}>
                  <img
                    src="/assets/images/testimonial/testimonial-male.png"
                    alt={t.name}
                    style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <h6 style={{ fontFamily: "'Spartan', sans-serif", fontWeight: 700, fontSize: 15, margin: 0, color: '#181818' }}>
                      {t.name}
                    </h6>
                    <div style={{ fontSize: 13, color: '#6b7280' }}>{t.role}</div>
                    <div style={{ fontSize: 11.5, color: '#9ca3af' }}>{t.org}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 34 }}>
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setTestStart(i)}
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  background: i === testStart ? '#1ab69d' : '#cbd5e1',
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= OFFICIAL VIDEO ================= */}
      <section
        style={{
          position: 'relative',
          height: 460,
          backgroundImage: 'url(/images/14122601.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(15, 20, 28, 0.55)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 2, padding: '0 20px' }}>
          <button
            type="button"
            aria-label="Play Aitam Official Video"
            onClick={() => setVideoOpen(true)}
            style={{
              width: 82,
              height: 82,
              borderRadius: '50%',
              background: '#ee4a62',
              color: '#ffffff',
              border: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 0 0 12px rgba(255,255,255,0.2)',
              marginBottom: 24,
            }}
          >
            <Play size={28} fill="#ffffff" style={{ marginLeft: 4 }} />
          </button>
          <h2
            style={{
              fontFamily: "'Spartan', sans-serif",
              fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)',
              fontWeight: 700,
              color: '#ffffff',
              margin: 0,
            }}
          >
            Aitam Official Video
          </h2>
        </div>
      </section>

      {/* ================= CONTACT BANNER ================= */}
      <div
        id="contact"
        style={{ position: 'relative', zIndex: 5, marginTop: -56, padding: '0 16px' }}
      >
        <div
          style={{
            maxWidth: 740,
            margin: '0 auto',
            background: 'linear-gradient(135deg, #fcc42b 0%, #f5b31a 100%)',
            borderRadius: 8,
            padding: '30px 36px',
            boxShadow: '0 18px 40px rgba(245, 179, 26, 0.35)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            textAlign: 'center',
          }}
        >
          <div>
            <div style={{ fontSize: 13.5, color: '#181818' }}>Get In Touch:</div>
            <a
              href="mailto:info@adityatekkali.edu.in"
              style={{ fontFamily: "'Spartan', sans-serif", fontWeight: 700, fontSize: 18, color: '#181818', textDecoration: 'none' }}
            >
              info@adityatekkali.edu.in
            </a>
          </div>
          <span
            style={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              background: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: "'Spartan', sans-serif",
              fontWeight: 700,
              fontSize: 18,
              color: '#181818',
              boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
            }}
          >
            or
          </span>
          <div>
            <div style={{ fontSize: 13.5, color: '#181818' }}>Call Us Via:</div>
            <a
              href="tel:+919246657908"
              style={{ fontFamily: "'Spartan', sans-serif", fontWeight: 700, fontSize: 18, color: '#181818', textDecoration: 'none' }}
            >
              +91 - 92466 57908
            </a>
          </div>
          <button
            type="button"
            onClick={() => { setRegRef(''); setRegErr(''); setRegOpen(true) }}
            style={{
              background: '#181818',
              color: '#ffffff',
              border: 'none',
              borderRadius: 6,
              padding: '11px 22px',
              fontWeight: 600,
              fontSize: 14,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            Register Inquiry <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* ================= POPULAR EVENTS & NEWS ================= */}
      <section style={{ padding: '90px 0 80px' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 46 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: 1.5,
                color: '#808080',
                textTransform: 'uppercase',
              }}
            >
              EVENTS &amp; NEWS
            </div>
            <h2
              style={{
                fontFamily: "'Spartan', sans-serif",
                fontSize: 'clamp(1.9rem, 3vw, 2.6rem)',
                fontWeight: 700,
                color: '#181818',
                margin: '8px 0 12px',
              }}
            >
              Popular Events &amp; News
            </h2>
            <div
              style={{
                width: 96,
                height: 6,
                borderRadius: 999,
                background: '#1ab69d',
                margin: '0 auto',
              }}
            />
          </div>

          <div className="row g-4">
            {EVENTS.map((ev) => (
              <div key={ev.title} className="col-md-4">
                <div
                  style={{
                    background: '#f5f9fa',
                    borderRadius: 8,
                    overflow: 'hidden',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div style={{ position: 'relative' }}>
                    <img
                      src={ev.img}
                      alt={ev.title}
                      style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: 14,
                        left: 14,
                        background: '#f8941f',
                        color: '#ffffff',
                        padding: '5px 12px',
                        borderRadius: 4,
                        fontSize: 12.5,
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <Clock size={13} /> {ev.badge}
                    </span>
                    <div
                      style={{
                        position: 'absolute',
                        right: 18,
                        bottom: -24,
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        background: '#1ab69d',
                        color: '#ffffff',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 20px rgba(26, 182, 157, 0.35)',
                        lineHeight: 1.05,
                      }}
                    >
                      <strong style={{ fontSize: 18 }}>{ev.day}</strong>
                      <span style={{ fontSize: 11 }}>{ev.month}</span>
                    </div>
                  </div>
                  <div style={{ padding: '32px 24px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <h5
                      style={{
                        fontFamily: "'Spartan', sans-serif",
                        fontSize: 18,
                        fontWeight: 700,
                        color: '#181818',
                        marginBottom: 10,
                      }}
                    >
                      {ev.title}
                    </h5>
                    <p style={{ fontSize: 14, color: '#6b7280', flex: 1 }}>{ev.desc}</p>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: 12,
                        fontSize: 13.5,
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#4b5563' }}>
                        <MapPin size={14} color="#1ab69d" /> {ev.location}
                      </span>
                      <a
                        href="https://adityatekkali.edu.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: '#1ab69d', fontWeight: 600, textDecoration: 'none' }}
                      >
                        Learn More <ArrowRight size={13} style={{ verticalAlign: 'middle' }} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BRANDS / RECRUITERS ================= */}
      <section style={{ padding: '40px 0 70px', borderTop: '1px solid #f1f5f9' }}>
        <div className="container">
          <div className="row g-3 align-items-center justify-content-center">
            {BRANDS.map((src, i) => (
              <div key={src} className="col-4 col-md-2" style={{ textAlign: 'center' }}>
                <img
                  src={src}
                  alt={`Partner ${i + 1}`}
                  style={{ maxHeight: 54, width: 'auto', objectFit: 'contain', opacity: 0.9 }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer style={{ background: '#111212', color: '#bababa', padding: '68px 0 28px', fontSize: 14.5 }}>
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <img
                src="/assets/images/logo/whitenewlogo.png"
                alt="AITAM White Logo"
                style={{ height: 58, width: 'auto', marginBottom: 20 }}
              />
              <p style={{ lineHeight: 1.75 }}>
                Sri Aditya Educational Society (ESTD-2000) started a Technical Institution to impart
                highest quality and standards in the north coastal A.P.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: 2 }}>
                <li><strong style={{ color: '#ffffff' }}>Add:</strong> K.Kotturu, Tekkali, Srikakulam</li>
                <li><strong style={{ color: '#ffffff' }}>Call:</strong> +91 - 92466 57908</li>
                <li><strong style={{ color: '#ffffff' }}>Email:</strong> info@adityatekkali.edu.in</li>
              </ul>
            </div>

            <div className="col-6 col-lg-2">
              <h5 style={{ color: '#ffffff', fontFamily: "'Spartan', sans-serif", fontSize: 17, marginBottom: 18 }}>
                Useful Links
              </h5>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: 2.1 }}>
                {['AICTE', 'UGC', 'APSCHE', 'JNTU-GV', 'Study in India', 'Gallery', 'AICTE – IDEA Lab'].map((l) => (
                  <li key={l}><a href="https://adityatekkali.edu.in/" target="_blank" rel="noopener noreferrer" style={{ color: '#bababa', textDecoration: 'none' }}>{l}</a></li>
                ))}
              </ul>
            </div>

            <div className="col-6 col-lg-3">
              <h5 style={{ color: '#ffffff', fontFamily: "'Spartan', sans-serif", fontSize: 17, marginBottom: 18 }}>
                Quick Links
              </h5>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: 2.1 }}>
                {['Admissions', 'Fee Payment Steps', 'Student Registration Form', 'Downloads', 'Anti-Ragging', 'Grievance Cell', 'Careers'].map((l) => (
                  <li key={l}><a href="https://adityatekkali.edu.in/" target="_blank" rel="noopener noreferrer" style={{ color: '#bababa', textDecoration: 'none' }}>{l}</a></li>
                ))}
              </ul>
            </div>

            <div className="col-lg-3">
              <h5 style={{ color: '#ffffff', fontFamily: "'Spartan', sans-serif", fontSize: 17, marginBottom: 18 }}>
                Aitam Portals
              </h5>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: 2.1 }}>
                <li><a href="https://exams.adityatekkali.edu.in/" target="_blank" rel="noopener noreferrer" style={{ color: '#bababa', textDecoration: 'none' }}>Examination Portal</a></li>
                <li><a href="https://aitam.beessoftware.cloud/studentselfservice" target="_blank" rel="noopener noreferrer" style={{ color: '#bababa', textDecoration: 'none' }}>Student Portal</a></li>
                <li><a href="https://adityatekkali.edu.in/library.php" target="_blank" rel="noopener noreferrer" style={{ color: '#bababa', textDecoration: 'none' }}>OPAC-Library</a></li>
                <li><a href="https://adityatekkali.edu.in/onlinefeepayment.php" target="_blank" rel="noopener noreferrer" style={{ color: '#bababa', textDecoration: 'none' }}>Fee Payment</a></li>
                <li><a href="https://adityatekkali.directverify.in/student/index.html" target="_blank" rel="noopener noreferrer" style={{ color: '#bababa', textDecoration: 'none' }}>Student Verification</a></li>
                <li><a href="https://adityatekkali.edu.in/" target="_blank" rel="noopener noreferrer" style={{ color: '#bababa', textDecoration: 'none' }}>Alumni Portal</a></li>
              </ul>
            </div>
          </div>

          <div
            style={{
              marginTop: 42,
              paddingTop: 22,
              borderTop: '1px solid rgba(255,255,255,0.1)',
              textAlign: 'center',
              fontSize: 13.5,
              color: '#9ca3af',
            }}
          >
            © 2026 <strong style={{ color: '#1ab69d' }}>AITAM</strong>. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Floating Silver Jubilee 25th Badge */}
      <div className="aitam-silver-badge">
        <img src="/partials/silver512l-removebg-preview.png" alt="AITAM 25 Years Silver Jubilee" />
      </div>

      {/* Scroll to Top */}
      <button
        type="button"
        aria-label="Scroll to top"
        className="aitam-top-btn"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ChevronUp size={20} />
      </button>

      {/* Admission / Registration Modal (Supabase DB) */}
      {regOpen && (
        <div
          className="aitam-modal-bg"
          onClick={() => setRegOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="AITAM Admission Registration"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(580px, 100%)',
              maxHeight: '92vh',
              overflowY: 'auto',
              background: '#ffffff',
              borderRadius: 10,
              boxShadow: '0 25px 60px rgba(0,0,0,0.35)',
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            <div
              style={{
                background: '#1ab69d',
                color: '#ffffff',
                padding: '18px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', opacity: 0.9 }}>
                  EAPCET CODE: ADIT · Demo Form
                </div>
                <h4 style={{ margin: 0, color: '#ffffff', fontFamily: "'Spartan', sans-serif", fontWeight: 700, fontSize: 20 }}>
                  Admissions Registration
                </h4>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setRegOpen(false)}
                style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff', borderRadius: 6, width: 34, height: 34, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ padding: 24 }}>
              {regRef ? (
                <div style={{ textAlign: 'center', padding: '18px 8px' }}>
                  <div style={{ width: 58, height: 58, borderRadius: '50%', background: '#e6f4ec', color: '#1e7f4d', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <Check size={28} strokeWidth={3} />
                  </div>
                  <h4 style={{ fontFamily: "'Spartan', sans-serif", fontWeight: 700, color: '#181818' }}>
                    Registration Saved
                  </h4>
                  <p style={{ color: '#6b7280', fontSize: 14 }}>
                    Reference ID: <strong style={{ color: '#1ab69d' }}>{regRef}</strong>
                  </p>
                  <button
                    type="button"
                    onClick={() => { setRegRef(''); setRegOpen(false) }}
                    style={{ background: '#1ab69d', color: '#fff', border: 'none', borderRadius: 6, padding: '10px 26px', fontWeight: 600, cursor: 'pointer' }}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleAdmissionSubmit} style={{ display: 'grid', gap: 14 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                    <label style={{ fontSize: 13, fontWeight: 600, color: '#181818' }}>
                      Full Name *
                      <input type="text" required value={regForm.full_name} onChange={(e) => setRegForm({ ...regForm, full_name: e.target.value })} placeholder="Student full name" style={{ width: '100%', marginTop: 4, padding: '9px 12px', border: '1px solid #cbd5e1', borderRadius: 5, fontSize: 14 }} />
                    </label>
                    <label style={{ fontSize: 13, fontWeight: 600, color: '#181818' }}>
                      Email *
                      <input type="email" required value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} placeholder="student@example.com" style={{ width: '100%', marginTop: 4, padding: '9px 12px', border: '1px solid #cbd5e1', borderRadius: 5, fontSize: 14 }} />
                    </label>
                    <label style={{ fontSize: 13, fontWeight: 600, color: '#181818' }}>
                      Mobile Number *
                      <input type="tel" required value={regForm.mobile} onChange={(e) => setRegForm({ ...regForm, mobile: e.target.value })} placeholder="+91 9876543210" style={{ width: '100%', marginTop: 4, padding: '9px 12px', border: '1px solid #cbd5e1', borderRadius: 5, fontSize: 14 }} />
                    </label>
                    <label style={{ fontSize: 13, fontWeight: 600, color: '#181818' }}>
                      Program
                      <select value={regForm.program} onChange={(e) => setRegForm({ ...regForm, program: e.target.value })} style={{ width: '100%', marginTop: 4, padding: '9px 12px', border: '1px solid #cbd5e1', borderRadius: 5, fontSize: 14 }}>
                        <option>B.Tech</option>
                        <option>M.Tech</option>
                        <option>MBA</option>
                        <option>Diploma</option>
                      </select>
                    </label>
                    <label style={{ fontSize: 13, fontWeight: 600, color: '#181818' }}>
                      Preferred Branch
                      <select value={regForm.branch} onChange={(e) => setRegForm({ ...regForm, branch: e.target.value })} style={{ width: '100%', marginTop: 4, padding: '9px 12px', border: '1px solid #cbd5e1', borderRadius: 5, fontSize: 14 }}>
                        <option>CSE</option>
                        <option>CSE (AI &amp; ML)</option>
                        <option>CSE (Data Science)</option>
                        <option>IT</option>
                        <option>ECE</option>
                        <option>EEE</option>
                        <option>Mechanical</option>
                        <option>Civil</option>
                      </select>
                    </label>
                    <label style={{ fontSize: 13, fontWeight: 600, color: '#181818' }}>
                      City
                      <input type="text" value={regForm.city} onChange={(e) => setRegForm({ ...regForm, city: e.target.value })} placeholder="Tekkali / Srikakulam" style={{ width: '100%', marginTop: 4, padding: '9px 12px', border: '1px solid #cbd5e1', borderRadius: 5, fontSize: 14 }} />
                    </label>
                  </div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#181818' }}>
                    Message / Query
                    <textarea rows={2} value={regForm.message} onChange={(e) => setRegForm({ ...regForm, message: e.target.value })} placeholder="Any questions about admissions or scholarships..." style={{ width: '100%', marginTop: 4, padding: '9px 12px', border: '1px solid #cbd5e1', borderRadius: 5, fontSize: 14 }} />
                  </label>
                  {regErr && <div style={{ color: '#b42318', fontSize: 13, fontWeight: 500 }}>{regErr}</div>}
                  <button
                    type="submit"
                    disabled={regSaving}
                    style={{ background: '#ee4a62', color: '#fff', border: 'none', borderRadius: 6, padding: '12px 20px', fontWeight: 600, fontSize: 15, cursor: 'pointer' }}
                  >
                    {regSaving ? 'Submitting...' : 'Submit Registration'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Official Video Modal */}
      {videoOpen && (
        <div className="aitam-modal-bg" onClick={() => setVideoOpen(false)}>
          <div className="aitam-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="aitam-modal-close"
              aria-label="Close video"
              onClick={() => setVideoOpen(false)}
            >
              <X size={28} />
            </button>
            <iframe
              title="AITAM Official Video"
              src="https://www.youtube.com/embed/RXKIN6eHjBc?autoplay=1&rel=0"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  )
}
