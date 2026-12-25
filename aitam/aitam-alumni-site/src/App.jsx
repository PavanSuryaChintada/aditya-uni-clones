import { useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  ChevronUp,
  ExternalLink,
  Globe,
  Loader2,
  Lock,
  Menu,
  MessageSquare,
  Play,
  ShieldCheck,
  Upload,
  UserPlus,
  X,
} from 'lucide-react'
import { supabase, uploadAlumniFile } from './lib/supabase'

const FALLBACK_NEWS = [
  {
    id: 'n1',
    title: 'Cordial Invitation to Senior Alumni (2005–2020 Batches) – AITAM Silver...',
    published_label: '19 Dec 2026',
    is_new: true,
    summary: 'Join us on campus for the Silver Jubilee celebrations and senior alumni reunion.',
  },
  {
    id: 'n2',
    title: 'AITAM Director to Interact with Alumni Worldwide Through Zoom on...',
    published_label: '5 Dec 2026',
    is_new: false,
    summary: 'Global interactive town hall connecting chapters across India, USA, Europe, and APAC.',
  },
  {
    id: 'n3',
    title: 'Silver Jubilee Valedictory Ceremony – 19 December 2026...',
    published_label: '23 Nov 2026',
    is_new: false,
    summary: 'Grand valedictory program honoring founding batches and distinguished achievers.',
  },
  {
    id: 'n4',
    title: 'AVISHKAR SEASON 4 NATIONAL LEVEL HACKATHON',
    published_label: '13 Nov 2026',
    is_new: false,
    summary: '48-hour national level hackathon inviting alumni mentors and judges.',
  },
  {
    id: 'n5',
    title: 'ISTE AP BEST ENGINEERING COLLEGE AWARD-2026',
    published_label: '9 Nov 2026',
    is_new: false,
    summary: 'AITAM Tekkali honored with the ISTE Andhra Pradesh Best Engineering College Award.',
  },
]

const FALLBACK_EVENTS = [
  {
    id: 'ev1',
    month_label: 'DEC',
    day_label: '19',
    badge: 'PAST',
    title: 'Silver Jubilee Valedictory Ceremony – 19 December 202...',
    venue: 'AITAM CAMPUS, TEKKALI',
  },
  {
    id: 'ev2',
    month_label: 'MAY',
    day_label: '16',
    badge: 'PAST',
    title: 'Silver Jubilee Overseas Alumni Meetup – USA',
    venue: 'University of Nevada, Las Vegas',
  },
]

const HERO_SLIDES = [
  {
    src: '/images/campus-gate.jpg',
    alt: 'Aditya Institute of Technology and Management (AITAM) Main Gate',
  },
  {
    src: '/images/campus-gate.jpg',
    alt: 'AITAM Tekkali Silver Jubilee Campus Entrance',
  },
]

const DEPARTMENTS = ['CSE', 'ECE', 'EEE', 'ME', 'CIVIL', 'IT', 'CSM', 'CSD', 'MBA', 'M.Tech']
const CHAPTERS = [
  'Tekkali Campus Chapter',
  'Hyderabad Chapter',
  'Bengaluru Chapter',
  'Visakhapatnam Chapter',
  'Chennai Chapter',
  'USA / North America Chapter',
  'UK & Europe Chapter',
]

const INITIAL_REG = {
  full_name: '',
  roll_number: '',
  batch_year: 2022,
  department: 'CSE',
  degree: 'B.Tech',
  email: '',
  mobile: '',
  current_role: '',
  company: '',
  city: '',
  country: 'India',
  chapter: 'Hyderabad Chapter',
  linkedin_url: '',
  willing_to_mentor: true,
  willing_to_recruit: false,
  bio: '',
}

const INITIAL_ENG = {
  engagement_type: 'Be a Mentor',
  full_name: '',
  email: '',
  mobile: '',
  batch_year: '',
  company_or_chapter: '',
  message: '',
}

const INITIAL_FB = {
  full_name: '',
  email: '',
  rating: 5,
  category: 'Portal Experience',
  comments: '',
}

export default function App() {
  const [news, setNews] = useState(FALLBACK_NEWS)
  const [events, setEvents] = useState(FALLBACK_EVENTS)
  const [slideIdx, setSlideIdx] = useState(0)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [showTopBtn, setShowTopBtn] = useState(false)

  // Modals: 'register' | 'login' | 'engage' | 'feedback' | 'news' | null
  const [modal, setModal] = useState(null)
  const [selectedNews, setSelectedNews] = useState(null)

  // Registration state
  const [regForm, setRegForm] = useState(INITIAL_REG)
  const [photoFile, setPhotoFile] = useState(null)
  const [regBusy, setRegBusy] = useState(false)
  const [regRef, setRegRef] = useState('')
  const [regErr, setRegErr] = useState('')

  // Engagement state
  const [engForm, setEngForm] = useState(INITIAL_ENG)
  const [engBusy, setEngBusy] = useState(false)
  const [engRef, setEngRef] = useState('')
  const [engErr, setEngErr] = useState('')

  // Feedback state
  const [fbForm, setFbForm] = useState(INITIAL_FB)
  const [fbBusy, setFbBusy] = useState(false)
  const [fbRef, setFbRef] = useState('')
  const [fbErr, setFbErr] = useState('')

  // Demo login (strictly zero credential storage)
  const [loginUser, setLoginUser] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [loginDemoDone, setLoginDemoDone] = useState(false)

  // Toasts
  const [toasts, setToasts] = useState([])
  const timerRef = useRef({})

  const toast = (type, msg) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((p) => [...p.slice(-3), { id, type, msg }])
    timerRef.current[id] = setTimeout(() => {
      setToasts((p) => p.filter((t) => t.id !== id))
      delete timerRef.current[id]
    }, 4500)
  }

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const [nRes, eRes] = await Promise.all([
          supabase.from('alumni_news').select('*').order('sort_order', { ascending: true }),
          supabase.from('alumni_events').select('*').order('sort_order', { ascending: true }),
        ])
        if (cancelled) return
        if (nRes.data?.length) setNews(nRes.data)
        if (eRes.data?.length) setEvents(eRes.data)
      } catch {
        // Keep exact fallback copy
      }
    }
    load()
    const onScroll = () => setShowTopBtn(window.scrollY > 240)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelled = true
      window.removeEventListener('scroll', onScroll)
      Object.values(timerRef.current).forEach(clearTimeout)
    }
  }, [])

  useEffect(() => {
    if (!modal) return
    const onKey = (e) => {
      if (e.key === 'Escape') setModal(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modal])

  const openEngage = (type) => {
    setEngForm({ ...INITIAL_ENG, engagement_type: type })
    setEngRef('')
    setEngErr('')
    setModal('engage')
  }

  const handleRegSubmit = async (e) => {
    e.preventDefault()
    setRegErr('')
    setRegBusy(true)
    try {
      const up = photoFile ? await uploadAlumniFile(photoFile, 'avatars') : {}
      const ref = `ALM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const { error } = await supabase.from('alumni_registrations').insert({
        member_ref: ref,
        full_name: regForm.full_name.trim(),
        roll_number: regForm.roll_number.trim() || null,
        batch_year: Number(regForm.batch_year) || 2022,
        department: regForm.department,
        degree: regForm.degree,
        email: regForm.email.trim(),
        mobile: regForm.mobile.trim(),
        current_role: regForm.current_role.trim() || null,
        company: regForm.company.trim() || null,
        city: regForm.city.trim(),
        country: regForm.country.trim() || 'India',
        chapter: regForm.chapter,
        linkedin_url: regForm.linkedin_url.trim() || null,
        willing_to_mentor: regForm.willing_to_mentor,
        willing_to_recruit: regForm.willing_to_recruit,
        bio: regForm.bio.trim() || null,
        photo_url: up.url || null,
        photo_name: up.name || null,
        photo_size_bytes: up.size || null,
      })
      if (error) throw error
      setRegRef(ref)
      setRegForm(INITIAL_REG)
      setPhotoFile(null)
      toast('success', `Alumni registration saved! Ref: ${ref}`)
    } catch (err) {
      const msg = err?.message || 'Run supabase/schema.sql in Supabase SQL Editor to enable writes.'
      setRegErr(msg)
      toast('error', msg)
    } finally {
      setRegBusy(false)
    }
  }

  const handleEngSubmit = async (e) => {
    e.preventDefault()
    setEngErr('')
    setEngBusy(true)
    try {
      const ref = `ALE-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const { error } = await supabase.from('alumni_engagements').insert({
        eng_ref: ref,
        engagement_type: engForm.engagement_type,
        full_name: engForm.full_name.trim(),
        email: engForm.email.trim(),
        mobile: engForm.mobile.trim() || null,
        batch_year: engForm.batch_year.trim() || null,
        company_or_chapter: engForm.company_or_chapter.trim() || null,
        message: engForm.message.trim(),
      })
      if (error) throw error
      setEngRef(ref)
      setEngForm({ ...INITIAL_ENG, engagement_type: engForm.engagement_type })
      toast('success', `Request submitted (${ref})!`)
    } catch (err) {
      const msg = err?.message || 'Unable to submit request right now.'
      setEngErr(msg)
      toast('error', msg)
    } finally {
      setEngBusy(false)
    }
  }

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault()
    setFbErr('')
    setFbBusy(true)
    try {
      const ref = `ALF-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const { error } = await supabase.from('alumni_feedback').insert({
        fb_ref: ref,
        full_name: fbForm.full_name.trim() || null,
        email: fbForm.email.trim() || null,
        rating: Number(fbForm.rating) || 5,
        category: fbForm.category,
        comments: fbForm.comments.trim(),
      })
      if (error) throw error
      setFbRef(ref)
      setFbForm(INITIAL_FB)
      toast('success', `Thank you! Feedback saved (${ref}).`)
    } catch (err) {
      const msg = err?.message || 'Unable to save feedback right now.'
      setFbErr(msg)
      toast('error', msg)
    } finally {
      setFbBusy(false)
    }
  }

  // SAFE DEMO LOGIN: clears password locally and never stores or transmits credentials
  const handleDemoLogin = (e) => {
    e.preventDefault()
    setLoginUser('')
    setLoginPass('')
    setLoginDemoDone(true)
    toast('success', 'Demo notice: credentials were cleared locally and never stored.')
  }

  const scrollTo = (id) => {
    setMobileMenu(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="al-page">
      {/* 1. TOP WHITE BRAND HEADER */}
      <header className="al-top-header">
        <div className="al-container top-header-inner">
          <a href="#top" className="al-logo-link">
            <img
              src="/images/aitam-alumni-logo.png"
              alt="AITAM Alumni Association"
              className="al-logo-img"
            />
          </a>

          <div className="al-auth-links">
            <button
              type="button"
              onClick={() => {
                setRegRef('')
                setRegErr('')
                setModal('register')
              }}
            >
              REGISTER
            </button>
            <span className="auth-sep">::</span>
            <button
              type="button"
              onClick={() => {
                setLoginDemoDone(false)
                setModal('login')
              }}
            >
              LOGIN
            </button>
          </div>

          <button
            type="button"
            className="al-menu-toggle"
            onClick={() => setMobileMenu((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* 2. CRIMSON NAV BAR (#C42430) */}
      <nav className="al-nav-bar" aria-label="Alumni navigation">
        <div className="al-container nav-inner">
          <a href="#top">ABOUT US</a>
          <a href="#newsroom">NEWS ROOM</a>
          <a href="#members">MEMBERS</a>
          <a href="#newsroom">EVENTS</a>
          <a href="#gallery">GALLERY</a>
          <a href="#engage">ENGAGE</a>
          <a href="#mobile-app">MOBILE APP</a>
        </div>

        {mobileMenu && (
          <div className="al-mobile-drawer">
            <button type="button" onClick={() => scrollTo('top')}>ABOUT US</button>
            <button type="button" onClick={() => scrollTo('newsroom')}>NEWS ROOM</button>
            <button type="button" onClick={() => scrollTo('members')}>MEMBERS</button>
            <button type="button" onClick={() => scrollTo('newsroom')}>EVENTS</button>
            <button type="button" onClick={() => scrollTo('gallery')}>GALLERY</button>
            <button type="button" onClick={() => scrollTo('engage')}>ENGAGE</button>
            <button type="button" onClick={() => scrollTo('mobile-app')}>MOBILE APP</button>
            <div className="drawer-auth">
              <button type="button" onClick={() => { setMobileMenu(false); setModal('register') }}>REGISTER</button>
              <button type="button" onClick={() => { setMobileMenu(false); setModal('login') }}>LOGIN</button>
            </div>
          </div>
        )}
      </nav>

      <main id="top" className="al-main">
        {/* 3. HERO CAMPUS GATE CAROUSEL */}
        <section className="al-hero-wrap">
          <div className="al-container">
            <div className="al-hero-frame">
              <img
                src={HERO_SLIDES[slideIdx].src}
                alt={HERO_SLIDES[slideIdx].alt}
                className="al-hero-img"
              />
              <div className="hero-dots">
                {HERO_SLIDES.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Slide ${i + 1}`}
                    className={`h-dot ${slideIdx === i ? 'active' : ''}`}
                    onClick={() => setSlideIdx(i)}
                  />
                ))}
              </div>
            </div>

            {/* 4. SLANTED DARK REGISTER BANNER */}
            <div className="al-register-banner">
              <div className="banner-inner">
                <div className="banner-crest-wrap">
                  <img src="/images/banner-crest.png" alt="AITAM Crest" className="banner-crest" />
                </div>
                <div className="banner-copy">
                  <h2>A Comprehensive Platform to Bond Together!</h2>
                  <p>Connect with classmates, Share memories &amp; Exchange ideas</p>
                </div>
                <button
                  type="button"
                  className="banner-reg-btn"
                  onClick={() => {
                    setRegRef('')
                    setRegErr('')
                    setModal('register')
                  }}
                >
                  <span>REGISTER</span>
                </button>
              </div>
            </div>

            {/* 5. THREE FEATURE CARDS WITH SLANTED CRIMSON RIBBONS */}
            <div className="al-feature-grid">
              <button
                type="button"
                className="al-feature-card"
                onClick={() => openEngage('Alumni Achievements')}
              >
                <div className="feature-img-box">
                  <img src="/images/card-achievements.jpg" alt="Alumni Achievements" />
                </div>
                <span className="skew-ribbon">Alumni Achievements</span>
              </button>

              <button
                type="button"
                className="al-feature-card"
                onClick={() => openEngage('Career Opportunities')}
              >
                <div className="feature-img-box">
                  <img src="/images/card-careers.jpg" alt="Career Opportunities" />
                </div>
                <span className="skew-ribbon">Career Opportunities</span>
              </button>

              <button
                type="button"
                className="al-feature-card"
                onClick={() => openEngage('Alumni Contribution')}
              >
                <div className="feature-img-box">
                  <img src="/images/card-contribution.jpg" alt="Alumni Contribution" />
                </div>
                <span className="skew-ribbon">Alumni Contribution</span>
              </button>
            </div>
          </div>
        </section>

        {/* 6. NEWSROOM + EVENTS WHITE BAND */}
        <section id="newsroom" className="al-news-band">
          <div className="al-container news-events-grid">
            <div className="news-col">
              <h2 className="al-section-title">NEWSROOM</h2>
              <div className="news-list">
                {news.map((item) => (
                  <button
                    key={item.id || item.title}
                    type="button"
                    className="news-row"
                    onClick={() => {
                      setSelectedNews(item)
                      setModal('news')
                    }}
                  >
                    <span className="news-title-text">
                      {item.title}
                      {item.is_new && <span className="news-new-tag">NEW</span>}
                    </span>
                    <span className="news-date">{item.published_label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="events-col">
              <h2 className="al-section-title">EVENTS</h2>
              <div className="events-list">
                {events.map((ev) => (
                  <div key={ev.id || ev.title} className="event-row">
                    <div className="event-date-box">
                      <span className="ev-mon">{ev.month_label}</span>
                      <span className="ev-day">{ev.day_label}</span>
                    </div>
                    <div className="event-info">
                      <span className="ev-badge">{ev.badge}</span>
                      <h3>{ev.title}</h3>
                      <p>{ev.venue}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. SOCIAL FEED + CHAPTERS / BE A MENTOR / OFFICIAL VIDEO */}
        <section id="engage" className="al-engage-band">
          <div className="al-container engage-grid">
            <div className="fb-widget-col">
              <img
                src="/images/fb-card.jpg"
                alt="AITAM Tekkali Facebook Community"
                className="fb-shot"
              />
              <a
                href="https://www.facebook.com/aitam.tekkali/"
                target="_blank"
                rel="noreferrer"
                className="fb-follow-btn"
              >
                + Follow
              </a>
              <div className="fb-mini-post">
                <p>
                  <strong>AITAM, Tekkali</strong> · 3h
                  <br />
                  AVISHKAAR SEASON 4 | 48-HOUR NATIONAL HACKATHON — Innovation in action!
                </p>
                <img src="/images/fb-post-avishkaar.jpg" alt="Avishkaar Season 4 Hackathon" />
              </div>
            </div>

            <div className="engage-right-col">
              <div className="engage-top-pair">
                <button
                  type="button"
                  className="al-engage-card"
                  onClick={() => openEngage('Chapters')}
                >
                  <div className="engage-img-box">
                    <img src="/images/card-chapters.jpg" alt="Alumni Chapters" />
                  </div>
                  <span className="skew-ribbon skew-sm">Chapters</span>
                </button>

                <button
                  type="button"
                  className="al-engage-card"
                  onClick={() => openEngage('Be a Mentor')}
                >
                  <div className="engage-img-box">
                    <img src="/images/card-mentor.jpg" alt="Be a Mentor" />
                  </div>
                  <span className="skew-ribbon skew-sm">Be a Mentor</span>
                </button>
              </div>

              <a
                href="https://www.youtube.com/watch?v=RXKlN6eHjBc"
                target="_blank"
                rel="noreferrer"
                className="official-video-card"
                aria-label="Watch Official AITAM Video on YouTube"
              >
                <img src="/images/official-video.jpg" alt="Welcome to AITAM Official Video" />
                <span className="video-hover-pill">
                  <Play size={14} fill="currentColor" /> Watch Official Video
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 8. GALLERY STRIP */}
        <section id="gallery" className="al-white-panel-section">
          <div className="al-container">
            <div className="al-panel-box">
              <h2 className="al-panel-title">GALLERY</h2>
              <div className="al-strip-media">
                <img src="/images/gallery-strip.jpg" alt="AITAM Alumni Reunion Gallery" />
              </div>
            </div>
          </div>
        </section>

        {/* 9. LATEST MEMBERS GRID */}
        <section id="members" className="al-white-panel-section members-pad">
          <div className="al-container">
            <div className="al-panel-box">
              <div className="members-head">
                <h2 className="al-panel-title">LATEST MEMBERS</h2>
                <button
                  type="button"
                  className="join-dir-btn"
                  onClick={() => {
                    setRegRef('')
                    setRegErr('')
                    setModal('register')
                  }}
                >
                  <UserPlus size={14} /> Join Directory
                </button>
              </div>
              <div className="al-strip-media">
                <img src="/images/latest-members.jpg" alt="Latest Registered AITAM Alumni Members" />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 10. FOOTER */}
      <footer id="mobile-app" className="al-footer">
        <div className="al-container">
          <div className="al-social-row">
            <a href="https://alumni.adityatekkali.edu.in" target="_blank" rel="noreferrer">
              <Globe size={16} className="soc-blue" />
              <span>Aditya Institute of Technology and Management</span>
            </a>
            <a href="https://alumni.adityatekkali.edu.in" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://alumni.adityatekkali.edu.in" target="_blank" rel="noreferrer">Twitter</a>
            <a href="https://alumni.adityatekkali.edu.in" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://www.youtube.com/watch?v=RXKlN6eHjBc" target="_blank" rel="noreferrer">YouTube</a>
            <a href="https://alumni.adityatekkali.edu.in" target="_blank" rel="noreferrer">Instagram</a>
          </div>

          <div className="al-bottom-bar">
            <div className="powered-by">
              <span>Powered By</span>
              <strong>Hoopstr</strong>
            </div>

            <div className="copy-links">
              <span>Copyright © 2026</span>
              <a href="#top">Disclaimer</a>
              <a href="#top">Terms of Use</a>
              <a href="#top">Privacy Policy</a>
              <button type="button" onClick={() => scrollTo('members')}>
                Alumni Directory
              </button>
            </div>

            <div className="store-badges">
              <a href="https://alumni.adityatekkali.edu.in" target="_blank" rel="noreferrer" className="store-pill">
                GET IT ON <strong>Google Play</strong>
              </a>
              <a href="https://alumni.adityatekkali.edu.in" target="_blank" rel="noreferrer" className="store-pill">
                Download on the <strong>App Store</strong>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING FEEDBACK TAB + SCROLL TOP */}
      <button
        type="button"
        className="al-feedback-tab"
        onClick={() => {
          setFbRef('')
          setFbErr('')
          setModal('feedback')
        }}
      >
        Feedback
      </button>

      {showTopBtn && (
        <button
          type="button"
          className="al-scroll-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
        >
          <ChevronUp size={20} />
        </button>
      )}

      {/* ================= MODALS ================= */}

      {/* REGISTER MODAL */}
      {modal === 'register' && (
        <div className="al-modal-backdrop" onClick={() => setModal(null)}>
          <div className="al-modal" onClick={(e) => e.stopPropagation()}>
            <div className="al-modal-head">
              <h3>AITAM Alumni Registration</h3>
              <button type="button" onClick={() => setModal(null)}><X size={20} /></button>
            </div>
            <div className="al-modal-body">
              {regRef ? (
                <div className="al-success-panel">
                  <CheckCircle2 size={44} className="ok-ico" />
                  <h4>Welcome to the Alumni Network!</h4>
                  <p>Member Reference: <strong>{regRef}</strong></p>
                  <button type="button" className="btn-crimson" onClick={() => setModal(null)}>Done</button>
                </div>
              ) : (
                <form onSubmit={handleRegSubmit} className="al-form">
                  {regErr && <div className="al-err">{regErr}</div>}
                  <div className="f-row-3">
                    <label><span>Full Name *</span><input type="text" required value={regForm.full_name} onChange={(e) => setRegForm({ ...regForm, full_name: e.target.value })} /></label>
                    <label><span>Roll Number</span><input type="text" placeholder="e.g., 18A51A0501" value={regForm.roll_number} onChange={(e) => setRegForm({ ...regForm, roll_number: e.target.value })} /></label>
                    <label><span>Batch Year *</span><input type="number" min="1995" max="2030" required value={regForm.batch_year} onChange={(e) => setRegForm({ ...regForm, batch_year: Number(e.target.value) })} /></label>
                  </div>
                  <div className="f-row-3">
                    <label><span>Department *</span><select value={regForm.department} onChange={(e) => setRegForm({ ...regForm, department: e.target.value })}>{DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}</select></label>
                    <label><span>Degree</span><select value={regForm.degree} onChange={(e) => setRegForm({ ...regForm, degree: e.target.value })}><option>B.Tech</option><option>M.Tech</option><option>MBA</option><option>Diploma</option></select></label>
                    <label><span>Alumni Chapter</span><select value={regForm.chapter} onChange={(e) => setRegForm({ ...regForm, chapter: e.target.value })}>{CHAPTERS.map((c) => <option key={c}>{c}</option>)}</select></label>
                  </div>
                  <div className="f-row-2">
                    <label><span>Email *</span><input type="email" required value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} /></label>
                    <label><span>Mobile *</span><input type="tel" required value={regForm.mobile} onChange={(e) => setRegForm({ ...regForm, mobile: e.target.value })} /></label>
                  </div>
                  <div className="f-row-2">
                    <label><span>Current Role / Designation</span><input type="text" placeholder="e.g., Software Engineer" value={regForm.current_role} onChange={(e) => setRegForm({ ...regForm, current_role: e.target.value })} /></label>
                    <label><span>Company / Organization</span><input type="text" value={regForm.company} onChange={(e) => setRegForm({ ...regForm, company: e.target.value })} /></label>
                  </div>
                  <div className="f-row-3">
                    <label><span>City *</span><input type="text" required value={regForm.city} onChange={(e) => setRegForm({ ...regForm, city: e.target.value })} /></label>
                    <label><span>Country</span><input type="text" value={regForm.country} onChange={(e) => setRegForm({ ...regForm, country: e.target.value })} /></label>
                    <label><span>LinkedIn URL</span><input type="url" placeholder="https://linkedin.com/in/..." value={regForm.linkedin_url} onChange={(e) => setRegForm({ ...regForm, linkedin_url: e.target.value })} /></label>
                  </div>
                  <div className="check-pair">
                    <label className="chk-inline"><input type="checkbox" checked={regForm.willing_to_mentor} onChange={(e) => setRegForm({ ...regForm, willing_to_mentor: e.target.checked })} /> Willing to mentor students</label>
                    <label className="chk-inline"><input type="checkbox" checked={regForm.willing_to_recruit} onChange={(e) => setRegForm({ ...regForm, willing_to_recruit: e.target.checked })} /> Share campus placement openings</label>
                  </div>
                  <label><span>Bio / Notable Achievements</span><textarea rows={2} value={regForm.bio} onChange={(e) => setRegForm({ ...regForm, bio: e.target.value })} /></label>
                  <label className="upload-strip">
                    <Upload size={15} />
                    <span>{photoFile ? photoFile.name : 'Upload Profile Photo (JPG/PNG/WebP, max 5 MB)'}</span>
                    <input type="file" accept="image/*" onChange={(e) => setPhotoFile(e.target.files?.[0] || null)} />
                  </label>
                  <button type="submit" className="btn-crimson btn-full" disabled={regBusy}>
                    {regBusy ? <Loader2 size={16} className="spin" /> : null}
                    <span>{regBusy ? 'Saving...' : 'Complete Alumni Registration'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SAFE DEMO LOGIN MODAL */}
      {modal === 'login' && (
        <div className="al-modal-backdrop" onClick={() => setModal(null)}>
          <div className="al-modal al-modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="al-modal-head">
              <h3>Alumni Portal Login</h3>
              <button type="button" onClick={() => setModal(null)}><X size={20} /></button>
            </div>
            <div className="al-modal-body">
              <div className="safe-box">
                <ShieldCheck size={18} />
                <span>
                  Phishing-awareness demo: credentials entered here are cleared locally and{' '}
                  <strong>never stored or transmitted</strong>.
                </span>
              </div>
              {loginDemoDone ? (
                <div className="al-success-panel">
                  <Lock size={38} className="ok-ico" />
                  <h4>Inputs Cleared Safely</h4>
                  <p>No password was sent to Supabase. Use Register, Feedback, or Engage to test database storage.</p>
                  <button type="button" className="btn-crimson" onClick={() => setModal(null)}>Close</button>
                </div>
              ) : (
                <form onSubmit={handleDemoLogin} className="al-form">
                  <label><span>Email / Roll Number</span><input type="text" placeholder="alumni@example.com" value={loginUser} onChange={(e) => setLoginUser(e.target.value)} /></label>
                  <label><span>Password</span><input type="password" placeholder="Not stored or transmitted" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} /></label>
                  <button type="submit" className="btn-crimson btn-full">Preview Safe Demo Login</button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ENGAGE MODAL (Achievements / Careers / Contribution / Chapters / Mentor) */}
      {modal === 'engage' && (
        <div className="al-modal-backdrop" onClick={() => setModal(null)}>
          <div className="al-modal al-modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="al-modal-head">
              <h3>{engForm.engagement_type}</h3>
              <button type="button" onClick={() => setModal(null)}><X size={20} /></button>
            </div>
            <div className="al-modal-body">
              {engRef ? (
                <div className="al-success-panel">
                  <CheckCircle2 size={42} className="ok-ico" />
                  <h4>Submission Saved!</h4>
                  <p>Reference ID: <strong>{engRef}</strong></p>
                  <button type="button" className="btn-crimson" onClick={() => setModal(null)}>Done</button>
                </div>
              ) : (
                <form onSubmit={handleEngSubmit} className="al-form">
                  {engErr && <div className="al-err">{engErr}</div>}
                  <label><span>Full Name *</span><input type="text" required value={engForm.full_name} onChange={(e) => setEngForm({ ...engForm, full_name: e.target.value })} /></label>
                  <div className="f-row-2">
                    <label><span>Email *</span><input type="email" required value={engForm.email} onChange={(e) => setEngForm({ ...engForm, email: e.target.value })} /></label>
                    <label><span>Mobile</span><input type="tel" value={engForm.mobile} onChange={(e) => setEngForm({ ...engForm, mobile: e.target.value })} /></label>
                  </div>
                  <div className="f-row-2">
                    <label><span>Batch Year</span><input type="text" placeholder="e.g., 2016" value={engForm.batch_year} onChange={(e) => setEngForm({ ...engForm, batch_year: e.target.value })} /></label>
                    <label><span>Company / Chapter</span><input type="text" value={engForm.company_or_chapter} onChange={(e) => setEngForm({ ...engForm, company_or_chapter: e.target.value })} /></label>
                  </div>
                  <label><span>Details / Message *</span><textarea rows={3} required value={engForm.message} onChange={(e) => setEngForm({ ...engForm, message: e.target.value })} /></label>
                  <button type="submit" className="btn-crimson btn-full" disabled={engBusy}>
                    {engBusy ? <Loader2 size={16} className="spin" /> : null}
                    <span>{engBusy ? 'Submitting...' : `Submit ${engForm.engagement_type}`}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* FEEDBACK MODAL */}
      {modal === 'feedback' && (
        <div className="al-modal-backdrop" onClick={() => setModal(null)}>
          <div className="al-modal al-modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="al-modal-head">
              <h3><MessageSquare size={17} /> Alumni Feedback</h3>
              <button type="button" onClick={() => setModal(null)}><X size={20} /></button>
            </div>
            <div className="al-modal-body">
              {fbRef ? (
                <div className="al-success-panel">
                  <CheckCircle2 size={42} className="ok-ico" />
                  <h4>Thanks for your feedback!</h4>
                  <p>Reference ID: <strong>{fbRef}</strong></p>
                  <button type="button" className="btn-crimson" onClick={() => setModal(null)}>Close</button>
                </div>
              ) : (
                <form onSubmit={handleFeedbackSubmit} className="al-form">
                  {fbErr && <div className="al-err">{fbErr}</div>}
                  <div className="f-row-2">
                    <label><span>Name</span><input type="text" value={fbForm.full_name} onChange={(e) => setFbForm({ ...fbForm, full_name: e.target.value })} /></label>
                    <label><span>Email</span><input type="email" value={fbForm.email} onChange={(e) => setFbForm({ ...fbForm, email: e.target.value })} /></label>
                  </div>
                  <div className="f-row-2">
                    <label><span>Category</span><select value={fbForm.category} onChange={(e) => setFbForm({ ...fbForm, category: e.target.value })}><option>Portal Experience</option><option>Reunion &amp; Events</option><option>Alumni Directory</option><option>Suggestion</option></select></label>
                    <label><span>Rating ({fbForm.rating}/5)</span><input type="range" min="1" max="5" value={fbForm.rating} onChange={(e) => setFbForm({ ...fbForm, rating: Number(e.target.value) })} /></label>
                  </div>
                  <label><span>Comments *</span><textarea rows={3} required value={fbForm.comments} onChange={(e) => setFbForm({ ...fbForm, comments: e.target.value })} /></label>
                  <button type="submit" className="btn-crimson btn-full" disabled={fbBusy}>
                    {fbBusy ? <Loader2 size={16} className="spin" /> : null}
                    <span>{fbBusy ? 'Saving...' : 'Send Feedback'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* NEWS DETAIL MODAL */}
      {modal === 'news' && selectedNews && (
        <div className="al-modal-backdrop" onClick={() => setModal(null)}>
          <div className="al-modal al-modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="al-modal-head">
              <h3>Newsroom Announcement</h3>
              <button type="button" onClick={() => setModal(null)}><X size={20} /></button>
            </div>
            <div className="al-modal-body">
              <p className="news-modal-date">{selectedNews.published_label}</p>
              <h4 className="news-modal-title">{selectedNews.title}</h4>
              <p className="news-modal-body">{selectedNews.summary}</p>
              <a
                href="https://alumni.adityatekkali.edu.in"
                target="_blank"
                rel="noreferrer"
                className="btn-crimson btn-full"
              >
                <span>Open Official Newsroom</span> <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* TOASTS */}
      {toasts.length > 0 && (
        <div className="al-toasts" aria-live="polite">
          {toasts.map((t) => (
            <div key={t.id} className={`al-toast is-${t.type}`}>{t.msg}</div>
          ))}
        </div>
      )}
    </div>
  )
}
