import { useState, useEffect, useCallback, useMemo } from 'react'
import {
  Sun,
  Moon,
  Code2,
  Trophy,
  Award,
  Smartphone,
  Flame,
  Search,
  ArrowRight,
  CheckCircle2,
  Briefcase,
  Layers,
  MapPin,
  Mail,
} from 'lucide-react'
import { supabase } from './lib/supabase'
import {
  FALLBACK_TRACKS,
  FALLBACK_SKILLS,
  FALLBACK_LEADERBOARD,
  FALLBACK_CERTS,
  FALLBACK_APPS,
  FALLBACK_PROBLEMS,
} from './data/fallbackData'
import { AdityaBrandLogo } from './components/BrandMark'
import { ToastStack } from './components/Toast'
import {
  LoginModal,
  EnrollModal,
  HackathonSection,
  CertRequestModal,
  FeedbackAndContact,
  NewsletterWidget,
} from './components/MayaForms'

const CURRENT_YEAR = new Date().getFullYear()

function getThemeSessionKey() {
  try {
    let k = localStorage.getItem('maya_session_key')
    if (!k) {
      k = `maya-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
      localStorage.setItem('maya_session_key', k)
    }
    return k
  } catch {
    return 'maya-anon'
  }
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('maya_theme') || 'light'
    } catch {
      return 'light'
    }
  })
  const [tracks, setTracks] = useState(FALLBACK_TRACKS)
  const [skills, setSkills] = useState(FALLBACK_SKILLS)
  const [leaderboard, setLeaderboard] = useState(FALLBACK_LEADERBOARD)
  const [certs, setCerts] = useState(FALLBACK_CERTS)
  const [apps, setApps] = useState(FALLBACK_APPS)
  const [problems, setProblems] = useState(FALLBACK_PROBLEMS)

  const [skillFilter, setSkillFilter] = useState('All')
  const [skillSearch, setSkillSearch] = useState('')
  const [lbBranch, setLbBranch] = useState('All')
  const [loginOpen, setLoginOpen] = useState(false)
  const [enrollModal, setEnrollModal] = useState({ open: false, track: '' })
  const [certModal, setCertModal] = useState({ open: false, provider: '' })
  const [toasts, setToasts] = useState([])

  const notify = useCallback(({ type = 'success', title = '', message = '' }) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev, { id, type, title, message }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4800)
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('maya_theme', theme)
    } catch {
      // ignore
    }
  }, [theme])

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    supabase
      .from('maya_theme_preferences')
      .upsert(
        { session_key: getThemeSessionKey(), theme_mode: next, updated_at: new Date().toISOString() },
        { onConflict: 'session_key' }
      )
      .then(() => {})
      .catch(() => {})
  }

  useEffect(() => {
    let active = true
    async function hydrate() {
      const [tRes, sRes, lRes, cRes, aRes, pRes] = await Promise.all([
        supabase.from('maya_tracks').select('*').order('sort_order'),
        supabase.from('maya_skill_tracks').select('*').order('sort_order'),
        supabase.from('maya_leaderboard').select('*').order('rank_order'),
        supabase.from('maya_certifications').select('*').order('sort_order'),
        supabase.from('maya_apps').select('*').order('sort_order'),
        supabase.from('maya_owl_problems').select('*').order('sort_order'),
      ])
      if (!active) return
      if (tRes.data?.length) setTracks(tRes.data)
      if (sRes.data?.length) setSkills(sRes.data)
      if (lRes.data?.length) setLeaderboard(lRes.data)
      if (cRes.data?.length) setCerts(cRes.data)
      if (aRes.data?.length) setApps(aRes.data)
      if (pRes.data?.length) setProblems(pRes.data)
    }
    hydrate()
    return () => { active = false }
  }, [])

  const filteredSkills = useMemo(() => {
    return skills.filter((s) => {
      if (skillFilter !== 'All' && s.category !== skillFilter) return false
      if (!skillSearch.trim()) return true
      const q = skillSearch.toLowerCase()
      return (
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        (s.tools || []).some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [skills, skillFilter, skillSearch])

  const filteredLb = useMemo(() => {
    if (lbBranch === 'All') return leaderboard
    return leaderboard.filter((r) => r.branch === lbBranch)
  }, [leaderboard, lbBranch])

  return (
    <div className="maya-shell">
      {/* 1. EXACT NAVBAR REPLICA */}
      <header className="maya-navbar">
        <div className="maya-nav-inner">
          <a href="#top" className="maya-brand-link" aria-label="Maya Aditya University Home">
            <AdityaBrandLogo size={46} />
          </a>

          <nav className="maya-nav-links" aria-label="Primary Navigation">
            <a href="#my-maya">My Maya</a>
            <a href="#owl-code">Owl Code</a>
            <a href="#employability">Employability</a>
            <a href="#j-path">J-Path</a>
            <a href="#hackathon" className="has-new">
              Hackathon <sup className="nav-new-tag">New</sup>
            </a>
            <a href="#feedback">Feedback</a>
            <a href="#apps" className="has-new">
              Apps <sup className="nav-new-tag">New</sup>
            </a>
            <a href="#contact">Contact</a>
          </nav>

          <button type="button" className="maya-login-btn" onClick={() => setLoginOpen(true)}>
            Login
          </button>
        </div>
        <div className="maya-nav-accent-line" aria-hidden="true" />
      </header>

      {/* 2. EXACT HERO REPLICA */}
      <section id="top" className="maya-hero">
        <div className="maya-hero-bg" style={{ backgroundImage: 'url(/images/maya-hero.jpg)' }} aria-hidden="true" />
        <div className="maya-hero-overlay" aria-hidden="true" />
        <div className="maya-watermark" aria-hidden="true">MAYA</div>

        <div className="maya-hero-inner">
          <div className="maya-hero-content">
            <div className="maya-hero-eyebrow">
              <span className="maya-eyebrow-dash" />
              <span>ADITYA UNIVERSITY · DOTT</span>
            </div>

            <h1 className="maya-hero-title">
              <span>LEARN.</span>
              <span>BUILD.</span>
              <span className="is-orange">LAUNCH.</span>
            </h1>

            <p className="maya-hero-desc">
              Maya is your all-in-one student development platform to learn technology,
              sharpen your skills, practice coding, build projects, compete in challenges,
              earn certifications, and prepare for your career.
            </p>
          </div>
        </div>

        {/* Floating Vertical Dark / Light Toggle Pill (Matches Screenshot) */}
        <button
          type="button"
          className="maya-theme-pill"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          <span className="maya-theme-circle">
            {theme === 'light' ? <Sun size={15} /> : <Moon size={15} />}
          </span>
          <span className="maya-theme-label">{theme === 'light' ? 'Dark' : 'Light'}</span>
        </button>
      </section>

      {/* 3. MY MAYA — 8 GROWTH TRACKS */}
      <section id="my-maya" className="maya-section">
        <div className="maya-container">
          <div className="maya-section-head">
            <span className="maya-eyebrow-orange">MY MAYA ECOSYSTEM</span>
            <h2>8 Integrated Student Growth Tracks</h2>
            <p>Everything from first-year fundamentals to dream-company J-Path drives under one roof.</p>
          </div>
          <div className="maya-tracks-grid">
            {tracks.map((tr) => (
              <article key={tr.track_no} className="maya-track-card">
                <div className="track-card-top">
                  <span className="track-num" style={{ color: tr.accent_color }}>0{tr.track_no}</span>
                  {tr.badge && <span className="track-badge" style={{ background: `${tr.accent_color}18`, color: tr.accent_color }}>{tr.badge}</span>}
                </div>
                <h3>{tr.name}</h3>
                <span className="track-sub">{tr.tagline}</span>
                <p>{tr.description}</p>
                <small className="track-count">{tr.module_count}+ modules &amp; labs</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EMPLOYABILITY & SKILL TRACKS (Search + Filter + DB Enroll) */}
      <section id="employability" className="maya-section maya-surface-alt">
        <div className="maya-container">
          <div className="maya-section-head">
            <span className="maya-eyebrow-blue">EMPLOYABILITY &amp; SKILLS</span>
            <h2>Industry-Aligned Skill Tracks</h2>
            <p>Filter tracks by domain, inspect live cohort completion, and enroll directly into our Supabase database.</p>
          </div>

          <div className="maya-filter-bar">
            <div className="maya-search">
              <Search size={16} />
              <input type="search" placeholder="Search track or tool (React, Python, AWS, SQL)..." value={skillSearch} onChange={(e) => setSkillSearch(e.target.value)} />
            </div>
            <div className="maya-filter-tabs">
              {['All', 'Owl Code', 'Cloud & AI', 'J-Path', 'Employability'].map((cat) => (
                <button key={cat} type="button" className={skillFilter === cat ? 'is-active' : ''} onClick={() => setSkillFilter(cat)}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="maya-skills-grid">
            {filteredSkills.map((sk) => (
              <article key={sk.slug} className="maya-skill-card" style={{ borderTopColor: sk.accent_color }}>
                <div className="skill-top">
                  <span className="skill-cat">{sk.category}</span>
                  {sk.is_new && <span className="nav-new-pill">New</span>}
                </div>
                <h3>{sk.name}</h3>
                <span className="skill-meta">{sk.level} · {sk.duration_weeks} weeks · {sk.enrolled_count.toLocaleString('en-IN')} enrolled</span>
                <div className="skill-progress">
                  <div className="skill-progress-bar" style={{ width: `${sk.progress_pct}%`, background: sk.accent_color }} />
                </div>
                <div className="skill-tools">
                  {(sk.tools || []).map((t) => <span key={t}>{t}</span>)}
                </div>
                <div className="skill-foot">
                  <strong>{sk.progress_pct}% cohort avg</strong>
                  <button type="button" className="btn-skill-enroll" onClick={() => setEnrollModal({ open: true, track: sk.name })}>
                    Enroll <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OWL CODE ARENA & J-PATH LEADERBOARD */}
      <section id="owl-code" className="maya-section">
        <div className="maya-container">
          <div className="maya-grid-2-gap">
            {/* Owl Code Daily Problems */}
            <div className="maya-panel">
              <div className="panel-head">
                <Code2 size={22} className="ico-orange" />
                <div>
                  <h3>Owl Code Daily Practice</h3>
                  <span>Solve curated problems to earn XP &amp; climb the leaderboard</span>
                </div>
              </div>
              <div className="owl-list">
                {problems.map((p) => (
                  <div key={p.code} className="owl-row">
                    <div>
                      <span className="owl-code">{p.code} · {p.topic}</span>
                      <strong>{p.title}</strong>
                    </div>
                    <div className="owl-meta">
                      <span className={`diff-pill is-${p.difficulty.toLowerCase()}`}>{p.difficulty}</span>
                      <span className="owl-pts">{p.points} XP</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* J-Path Leaderboard */}
            <div id="j-path" className="maya-panel">
              <div className="panel-head">
                <Trophy size={22} className="ico-blue" />
                <div>
                  <h3>J-Path &amp; Maya Leaderboard</h3>
                  <span>Top student performers across coding streaks</span>
                </div>
              </div>
              <div className="lb-filter-row">
                {['All', 'CSE', 'AI & ML', 'IT', 'ECE'].map((b) => (
                  <button key={b} type="button" className={lbBranch === b ? 'is-on' : ''} onClick={() => setLbBranch(b)}>{b}</button>
                ))}
              </div>
              <div className="lb-list">
                {filteredLb.map((row) => (
                  <div key={row.roll_no} className={`lb-item ${row.rank_order <= 3 ? 'is-top' : ''}`}>
                    <span className="lb-rank">#{row.rank_order}</span>
                    <div className="lb-user">
                      <strong>{row.student_name}</strong>
                      <small>{row.branch} · {row.track_focus}</small>
                    </div>
                    <div className="lb-score">
                      <strong>{row.xp_points.toLocaleString('en-IN')} XP</strong>
                      <small><Flame size={12} /> {row.streak_days}d streak</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HACKATHON TEAM REGISTRATION (Every Input Type + Uploads) */}
      <HackathonSection onNotify={notify} />

      {/* 7. GLOBAL CERTIFICATIONS & APPS */}
      <section id="apps" className="maya-section maya-surface-alt">
        <div className="maya-container">
          <div className="maya-section-head">
            <span className="maya-eyebrow-blue">CERTIFY &amp; COMPANION APPS</span>
            <h2>Global Certifications &amp; Maya Apps</h2>
          </div>

          <div className="maya-cert-grid">
            {certs.map((c) => (
              <article key={c.slug} className="maya-cert-card">
                <Award size={22} style={{ color: c.accent_color }} />
                <span className="cert-prov">{c.provider}</span>
                <h3>{c.title}</h3>
                <small>{c.category}</small>
                <button type="button" className="btn-cert-req" onClick={() => setCertModal({ open: true, provider: c.provider })}>
                  Request Voucher
                </button>
              </article>
            ))}
          </div>

          <div className="maya-apps-grid">
            {apps.map((a) => (
              <article key={a.slug} className="maya-app-card">
                <div className="app-ico"><Smartphone size={22} /></div>
                <div className="app-body">
                  <strong>{a.name} {a.is_new && <span className="nav-new-pill">New</span>}</strong>
                  <p>{a.tagline}</p>
                  <small>{a.platform} · {a.downloads_label} downloads</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FEEDBACK & CONTACT FORMS */}
      <FeedbackAndContact onNotify={notify} />

      {/* 9. FOOTER WITH NEWSLETTER */}
      <footer className="maya-footer">
        <div className="maya-container">
          <div className="maya-footer-grid">
            <div>
              <div className="maya-footer-logo"><AdityaBrandLogo size={38} /></div>
              <p>Department of Technical Training (DOTT) student development hub empowering coders, builders, and future leaders at Aditya University.</p>
              <div className="maya-footer-contact">
                <span><MapPin size={14} /> Surampalem, Kakinada District, AP</span>
                <span><Mail size={14} /> maya@adityauniversity.in</span>
                <span><Briefcase size={14} /> J-Path &amp; Employability Cell</span>
                <span><Layers size={14} /> Owl Code · DoTT Lens</span>
              </div>
            </div>

            <div className="maya-footer-links">
              <h4>Platform</h4>
              <a href="#my-maya">My Maya</a>
              <a href="#owl-code">Owl Code</a>
              <a href="#employability">Employability</a>
              <a href="#j-path">J-Path Leaderboard</a>
              <a href="#hackathon">Hackathon</a>
              <a href="#apps">Apps &amp; Certifications</a>
            </div>

            <div>
              <NewsletterWidget onNotify={notify} />
            </div>
          </div>

          <div className="maya-footer-bottom">
            <span>© {CURRENT_YEAR} MAYA · Aditya University DOTT.</span>
            <span><CheckCircle2 size={13} /> Powered by Supabase</span>
          </div>
        </div>
      </footer>

      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} onNotify={notify} />
      <EnrollModal isOpen={enrollModal.open} trackName={enrollModal.track} skills={skills} onClose={() => setEnrollModal({ open: false, track: '' })} onNotify={notify} />
      <CertRequestModal isOpen={certModal.open} provider={certModal.provider} onClose={() => setCertModal({ open: false, provider: '' })} onNotify={notify} />
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}
