import { useState, useEffect, useCallback, useMemo } from 'react'
import {
  Headphones,
  ArrowRight,
  ChevronDown,
  Search,
  Play,
  CheckCircle2,
  AlertCircle,
  X,
  Trophy,
  Clock,
  MapPin,
  ShieldCheck,
} from 'lucide-react'
import { supabase } from './lib/supabase'
import {
  HackHexLogo,
  AdityaDottLockup,
  Orbit48Seal,
  OpenAiCollectiveIcon,
} from './components/HackLogos'
import {
  RegisterModal,
  TeamLoginModal,
  HelpDeskModal,
  HackFeedbackSection,
} from './components/HackForms'

const FALLBACK_THEMES = [
  { theme_no: 1, code: 'TH-01', title: 'Agentic AI & OpenAI Workflows', tagline: 'Autonomous Campus & Enterprise Copilots', description: 'Build reliable multi-step AI agents solving education, productivity, and developer workflows.', prize_pool: '₹1,00,000', partner: 'OpenAI Student Collective', accent_color: '#EE7428' },
  { theme_no: 2, code: 'TH-02', title: 'Oracle Cloud & Data Intelligence', tagline: 'Scalable Cloud-Native Architectures', description: 'Leverage Oracle Autonomous DB, APEX, and cloud pipelines for high-impact real-time systems.', prize_pool: '₹85,000', partner: 'Oracle Academy', accent_color: '#DC2626' },
  { theme_no: 3, code: 'TH-03', title: 'Cyber Defense & Anti-Phishing', tagline: 'Zero-Trust Identity & Browser Safety', description: 'Detect spoofed domains, deepfake scams, and credential theft before harm occurs.', prize_pool: '₹75,000', partner: 'DOTT Security Lab', accent_color: '#0F172A' },
  { theme_no: 4, code: 'TH-04', title: 'FinTech & Inclusive Banking', tagline: 'Smart Payments, Credit & Fraud Engines', description: 'Design frictionless micro-lending, compliance checks, and real-time anomaly detection.', prize_pool: '₹75,000', partner: 'Industry Track', accent_color: '#0284C7' },
  { theme_no: 5, code: 'TH-05', title: 'HealthTech & MedAI Diagnostics', tagline: 'Accessible Rural & Clinical Triage', description: 'Combine wearable telemetry, imaging, and multilingual voice interfaces for healthcare.', prize_pool: '₹75,000', partner: 'Clinical AI Track', accent_color: '#16A34A' },
  { theme_no: 6, code: 'TH-06', title: 'Smart Campus & IoT Automation', tagline: 'Connected Energy, Labs & Mobility', description: 'Prototype edge sensors, digital twins, and EV fleet optimization for university campuses.', prize_pool: '₹65,000', partner: 'Maker Track', accent_color: '#D97706' },
  { theme_no: 7, code: 'TH-07', title: 'GreenTech & Climate Resilience', tagline: 'AgriTech, Water & Carbon Forecasting', description: 'Empower Andhra Pradesh farmers and coastal towns with predictive climate analytics.', prize_pool: '₹65,000', partner: 'Sustainability Track', accent_color: '#059669' },
  { theme_no: 8, code: 'TH-08', title: 'Open Innovation — Prototype to Product', tagline: 'Any Stack · Zero Boundaries', description: 'Wildcard track for bold startup MVPs ready to graduate from hackathon demo to shipped product.', prize_pool: '₹1,00,000', partner: 'Founders Track', accent_color: '#7C3AED' },
]

const FALLBACK_TIMELINE = [
  { step_key: 'tl-1', phase_label: 'LEVEL 1 · OPEN', date_label: '01 NOV 2026', title: 'Team Registration & Idea Submission', description: 'Form a 2–6 member squad, pick your theme, and upload your pitch deck before the deadline.', status: 'Active' },
  { step_key: 'tl-2', phase_label: 'BOOTCAMP', date_label: '25 NOV 2026', title: 'Oracle & OpenAI Pre-Hack Workshops', description: 'Hands-on cloud credit setup, prompt engineering, and architecture review with mentors.', status: 'Upcoming' },
  { step_key: 'tl-3', phase_label: 'EVALUATION', date_label: '05 DEC 2026', title: 'Shortlist Announcement (Top 120 Teams)', description: 'Expert jury selects finalists for the 48-hour residential build sprint at Surampalem.', status: 'Upcoming' },
  { step_key: 'tl-4', phase_label: 'LEVEL 2 · FINALE', date_label: '18–20 DEC 2026', title: '48-Hour On-Site Residential Hackathon', description: 'Non-stop coding, midnight mentor clinics, live checkpoints, and grand jury demo day.', status: 'Upcoming' },
]

const FALLBACK_SCHEDULE = [
  { slot_key: 's1', day_no: 1, hour_mark: '00H · 09:00', title: 'Check-in, Swag Kit & Badge Printing', venue: 'Main Auditorium Foyer', speaker_or_host: 'DOTT Volunteer Desk' },
  { slot_key: 's2', day_no: 1, hour_mark: '02H · 11:00', title: 'Inauguration & Problem Statement Deep-Dive', venue: 'Grand Amphitheatre', speaker_or_host: 'Leadership · Oracle · OpenAI' },
  { slot_key: 's3', day_no: 1, hour_mark: '06H · 15:00', title: 'Architecture Review Checkpoint #1', venue: 'Innovation Labs A–D', speaker_or_host: 'Industry Mentors' },
  { slot_key: 's4', day_no: 2, hour_mark: '18H · 03:00', title: 'Midnight Chai, Debug Clinic & Mini-Quiz', venue: 'Open Court', speaker_or_host: 'Owl Code Club' },
  { slot_key: 's5', day_no: 2, hour_mark: '24H · 09:00', title: 'Mid-Sprint Live Prototype Evaluation', venue: 'Innovation Labs A–D', speaker_or_host: 'Technical Jury' },
  { slot_key: 's6', day_no: 2, hour_mark: '36H · 21:00', title: 'Pitch Polish & Load-Testing Bootcamp', venue: 'Seminar Hall 2', speaker_or_host: 'Founders & Alumni' },
  { slot_key: 's7', day_no: 3, hour_mark: '44H · 05:00', title: 'Code Freeze & Final Deck Submission', venue: 'CodeForge Portal', speaker_or_host: 'Automated Evaluator' },
  { slot_key: 's8', day_no: 3, hour_mark: '48H · 09:00', title: 'Grand Finale Demos & Prize Ceremony', venue: 'Main Auditorium', speaker_or_host: 'External Jury Panel' },
]

const FALLBACK_ADVISORY = [
  { member_key: 'adv-1', full_name: 'Sri N. Deepak Reddy', designation: 'Pro-Chancellor', organization: 'Aditya University', role_tag: 'Chief Patron', initials: 'ND', accent_color: '#0F172A' },
  { member_key: 'adv-2', full_name: 'Dr. M. B. Srinivas', designation: 'Vice-Chancellor', organization: 'Aditya University', role_tag: 'Patron', initials: 'MS', accent_color: '#EE7428' },
  { member_key: 'adv-3', full_name: 'Raghavendra Rao', designation: 'Developer Relations Lead', organization: 'Oracle Academy India', role_tag: 'Track Chair', initials: 'RR', accent_color: '#DC2626' },
  { member_key: 'adv-4', full_name: 'Anika Sharma', designation: 'Campus Lead · APAC', organization: 'OpenAI Student Collective', role_tag: 'AI Jury Chair', initials: 'AS', accent_color: '#7C3AED' },
  { member_key: 'adv-5', full_name: 'Dr. K. V. Rao', designation: 'Dean · School of Computing', organization: 'Aditya University', role_tag: 'Program Director', initials: 'KR', accent_color: '#0284C7' },
  { member_key: 'adv-6', full_name: 'T. Rajesh Kumar', designation: 'Head · DOTT & Placements', organization: 'Aditya University', role_tag: 'Convener', initials: 'TR', accent_color: '#16A34A' },
]

const FALLBACK_TEAMS = [
  { team_code: 'HWA-001', team_name: 'ZeroTrust Ninjas', institution: 'Aditya University', theme_code: 'TH-03', members_count: 4, leader_name: 'Karthikeya R.', status: 'Shortlisted' },
  { team_code: 'HWA-002', team_name: 'Agentic Owls', institution: 'Aditya University', theme_code: 'TH-01', members_count: 4, leader_name: 'Ananya D.', status: 'Shortlisted' },
  { team_code: 'HWA-003', team_name: 'Oracle Forge', institution: 'JNTUK Kakinada', theme_code: 'TH-02', members_count: 3, leader_name: 'Sai Teja V.', status: 'Shortlisted' },
  { team_code: 'HWA-004', team_name: 'MedPulse AI', institution: 'NIT Tadepalligudem', theme_code: 'TH-05', members_count: 4, leader_name: 'Meghana P.', status: 'Shortlisted' },
  { team_code: 'HWA-005', team_name: 'DeltaPay Labs', institution: 'IIIT Hyderabad', theme_code: 'TH-04', members_count: 3, leader_name: 'Rohan K.', status: 'Shortlisted' },
  { team_code: 'HWA-006', team_name: 'AgriSight Vizag', institution: 'AU College of Engg', theme_code: 'TH-07', members_count: 4, leader_name: 'Divya S.', status: 'Shortlisted' },
]

const FALLBACK_VIDEOS = [
  { video_key: 'v1', title: 'Building Multi-Agent Apps Safely', speaker: 'OpenAI Student Collective', duration: '18:42', category: 'Workshop', summary: 'Tool-calling guardrails, eval harnesses, and fast hackathon prototyping.' },
  { video_key: 'v2', title: 'Deploy Full-Stack on Oracle Cloud Free Tier', speaker: 'Oracle Academy Team', duration: '24:15', category: 'Cloud Lab', summary: 'Spin up Autonomous DB, REST endpoints, and container hosting in minutes.' },
  { video_key: 'v3', title: 'Winning a 48-Hour Jury Pitch', speaker: 'HackWithAditya Alumni', duration: '12:10', category: 'Pitch Prep', summary: 'Structuring live demos, failure fallbacks, and crisp business metrics.' },
]

const FALLBACK_FAQS = [
  { faq_key: 'fq1', category: 'Eligibility', question: 'Who can register for HackWithAditya 2026?', answer: 'Undergraduate, postgraduate, and diploma students from any recognized institution across India can register in teams of 2 to 6 members.' },
  { faq_key: 'fq2', category: 'Cost', question: 'Is there any registration fee?', answer: 'No — HackWithAditya 2026 is completely free. Shortlisted teams receive on-site residential accommodation, meals, high-speed Wi-Fi, and swag kits.' },
  { faq_key: 'fq3', category: 'Hardware', question: 'What should we bring for the 48-hour sprint?', answer: 'Bring your laptops, chargers, extension cords, college ID cards, and any specialized IoT sensors if competing in TH-06.' },
  { faq_key: 'fq4', category: 'Credits', question: 'Do participants get Oracle Cloud & AI API credits?', answer: 'Yes! Every shortlisted squad receives Oracle Academy sandbox credits and guided access to OpenAI Student Collective starter kits.' },
]

const RULES = [
  { no: '01', title: 'Original Work Only', desc: 'All code must be committed inside the 48-hour sprint window. Pre-built boilerplate templates and public open-source libraries are allowed.' },
  { no: '02', title: 'Team Size: 2–6 Members', desc: 'Cross-department and cross-college teams are warmly encouraged. Each student may belong to only one team.' },
  { no: '03', title: 'Live Deployed Demo', desc: 'Final jury scoring requires a working prototype (web/mobile/hardware) plus a public GitHub repo and 3-minute live pitch.' },
  { no: '04', title: 'Judging Rubric', desc: 'Innovation (25%), Technical Depth (25%), Real-World Impact (25%), UX & Demo Quality (15%), Pitch Clarity (10%).' },
]

const RULER_TICKS = Array.from({ length: 17 }, (_, i) => i)

export default function App() {
  const [themes, setThemes] = useState(FALLBACK_THEMES)
  const [timeline, setTimeline] = useState(FALLBACK_TIMELINE)
  const [schedule, setSchedule] = useState(FALLBACK_SCHEDULE)
  const [advisory, setAdvisory] = useState(FALLBACK_ADVISORY)
  const [teams, setTeams] = useState(FALLBACK_TEAMS)
  const [videos, setVideos] = useState(FALLBACK_VIDEOS)
  const [faqs, setFaqs] = useState(FALLBACK_FAQS)

  const [dayTab, setDayTab] = useState(1)
  const [teamSearch, setTeamSearch] = useState('')
  const [teamThemeFilter, setTeamThemeFilter] = useState('All')
  const [openFaq, setOpenFaq] = useState(0)

  const [regModal, setRegModal] = useState({ open: false, theme: '' })
  const [loginOpen, setLoginOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [toasts, setToasts] = useState([])

  const notify = useCallback(({ type = 'success', title = '', message = '' }) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev, { id, type, title, message }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4500)
  }, [])

  useEffect(() => {
    let active = true
    async function load() {
      const [th, tl, sc, ad, tm, vd, fq] = await Promise.all([
        supabase.from('codeforge_themes').select('*').order('sort_order'),
        supabase.from('codeforge_timeline').select('*').order('sort_order'),
        supabase.from('codeforge_schedule').select('*').order('sort_order'),
        supabase.from('codeforge_advisory').select('*').order('sort_order'),
        supabase.from('codeforge_shortlisted_teams').select('*').order('sort_order'),
        supabase.from('codeforge_videos').select('*').order('sort_order'),
        supabase.from('codeforge_faqs').select('*').order('sort_order'),
      ])
      if (!active) return
      if (th.data?.length) setThemes(th.data)
      if (tl.data?.length) setTimeline(tl.data)
      if (sc.data?.length) setSchedule(sc.data)
      if (ad.data?.length) setAdvisory(ad.data)
      if (tm.data?.length) setTeams(tm.data)
      if (vd.data?.length) setVideos(vd.data)
      if (fq.data?.length) setFaqs(fq.data)
    }
    load()
    return () => { active = false }
  }, [])

  const daySlots = useMemo(() => schedule.filter((s) => s.day_no === dayTab), [schedule, dayTab])
  const filteredTeams = useMemo(() => {
    return teams.filter((t) => {
      if (teamThemeFilter !== 'All' && t.theme_code !== teamThemeFilter) return false
      if (!teamSearch.trim()) return true
      const q = teamSearch.toLowerCase()
      return (
        t.team_name.toLowerCase().includes(q) ||
        t.team_code.toLowerCase().includes(q) ||
        t.institution.toLowerCase().includes(q)
      )
    })
  }, [teams, teamSearch, teamThemeFilter])

  return (
    <div className="hwa-shell">
      {/* 1. EXACT BLUEPRINT NAVBAR */}
      <header className="hwa-navbar">
        <div className="hwa-nav-inner">
          <a href="#top" className="hwa-brand-a"><HackHexLogo /></a>

          <nav className="hwa-nav-links" aria-label="Primary Navigation">
            <a href="#themes">THEMES</a>
            <a href="#timeline">TIMELINE</a>
            <a href="#schedule">SCHEDULE</a>
            <a href="#rules">RULES</a>
            <a href="#advisory">ADVISORY</a>
            <a href="#videos">VIDEOS</a>
            <a href="#shortlisted">SHORTLISTED</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="hwa-nav-actions">
            <button type="button" className="hwa-ghost-btn" onClick={() => setHelpOpen(true)}>
              <Headphones size={14} /> <span>HELP DESK</span>
            </button>
            <button type="button" className="hwa-ghost-btn" onClick={() => setLoginOpen(true)}>
              TEAM LOGIN
            </button>
            <button type="button" className="btn-hwa-orange sm" onClick={() => setRegModal({ open: true, theme: '' })}>
              <span>REGISTER FREE</span> <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </header>

      {/* 2. EXACT HACKWITHADITYA 2026 BLUEPRINT HERO */}
      <section id="top" className="hwa-hero">
        <div className="hwa-hero-glow" aria-hidden="true" />

        {/* Corner Tech Annotations */}
        <div className="hwa-spec-tl" aria-hidden="true">
          <div><span className="hwa-sq" /> EDITION 01</div>
          <div>AU · HWA · 2026</div>
          <div>LEVEL 1 → LEVEL 2</div>
        </div>

        <div className="hwa-spec-tr" aria-hidden="true">
          <div>PROTOTYPE →</div>
          <div>PRODUCT</div>
          <div className="hwa-dash-meter">
            <span /><span /><span /><span />
            <span className="is-o" /><span className="is-o" />
          </div>
        </div>

        {/* Left 48-Hour Orbiting Seal */}
        <div className="hwa-left-seal">
          <Orbit48Seal />
        </div>

        {/* Right 00H - 48H Vertical Ruler */}
        <div className="hwa-right-ruler" aria-hidden="true">
          {RULER_TICKS.map((t) => {
            const label = t === 0 ? '00H' : t === 8 ? '24H' : t === 16 ? '48H' : ''
            const major = t === 0 || t === 8 || t === 16
            return (
              <div key={t} className={`ruler-row ${major ? 'is-major' : ''}`}>
                <span className="ruler-tick" />
                {label && <span className={`ruler-lbl ${t === 16 ? 'is-o' : ''}`}>{label}</span>}
              </div>
            )
          })}
        </div>

        {/* Center Main Poster Stack */}
        <div className="hwa-hero-center">
          <AdityaDottLockup />

          <h2 className="hwa-uni-spaced">ADITYA UNIVERSITY</h2>

          <div className="hwa-presents-row">
            <span className="hwa-line-o" />
            <span>PRESENTS</span>
            <span className="hwa-line-o" />
          </div>

          <h1 className="hwa-main-title">
            <span className="is-dark">HACKWITH</span>
            <span className="is-orange">ADITYA</span>
          </h1>

          <div className="hwa-year-row">
            <span className="hwa-dash-line" />
            <span className="hwa-year-hollow">2026</span>
            <span className="hwa-dash-line" />
          </div>

          <p className="hwa-tagline">
            GREAT BUILDS START <span>BEFORE</span> THE HACKATHON
          </p>

          <div className="hwa-meta-row">
            <span>18–20 DECEMBER 2026</span>
            <span className="dot">·</span>
            <span className="hwa-pill-48">48 HOURS</span>
            <span className="dot">·</span>
            <span>ON-SITE, RESIDENTIAL</span>
          </div>

          {/* Partners Strip */}
          <div className="hwa-partners-box">
            <div className="hwa-partner-item">
              <span className="p-lbl">IN ASSOCIATION WITH</span>
              <div className="p-brand">
                <span className="oracle-oval" aria-hidden="true" />
                <strong>ORACLE ACADEMY</strong>
              </div>
            </div>
            <div className="hwa-partner-div" aria-hidden="true" />
            <div className="hwa-partner-item">
              <span className="p-lbl">IN COLLABORATION WITH</span>
              <div className="p-brand">
                <OpenAiCollectiveIcon />
                <strong>OPENAI STUDENT COLLECTIVE</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 08 THEMES */}
      <section id="themes" className="hwa-section">
        <div className="hwa-container">
          <div className="hwa-sec-head-left">
            <div className="hwa-sec-num-row">
              <span className="hwa-big-num">08</span>
              <span className="hwa-big-lbl">THEMES</span>
            </div>
            <p>Pick a domain aligned with real campus, industry, and AI engineering challenges.</p>
          </div>

          <div className="hwa-themes-grid">
            {themes.map((t) => (
              <article key={t.code} className="hwa-theme-card">
                <div className="tc-top">
                  <span className="tc-code" style={{ color: t.accent_color }}>{t.code}</span>
                  <span className="tc-prize"><Trophy size={13} /> {t.prize_pool}</span>
                </div>
                <h3>{t.title}</h3>
                <span className="tc-tag">{t.tagline}</span>
                <p>{t.description}</p>
                <div className="tc-foot">
                  <small>{t.partner}</small>
                  <button type="button" onClick={() => setRegModal({ open: true, theme: t.title })}>
                    SELECT <ArrowRight size={13} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TIMELINE */}
      <section id="timeline" className="hwa-section alt">
        <div className="hwa-container">
          <div className="hwa-sec-head-left">
            <span className="hwa-mono-tag">■ LEVEL 1 → LEVEL 2</span>
            <h2>EVENT TIMELINE</h2>
          </div>
          <div className="hwa-timeline-grid">
            {timeline.map((step) => (
              <div key={step.step_key} className={`hwa-tl-card ${step.status === 'Active' ? 'is-live' : ''}`}>
                <span className="tl-phase">{step.phase_label}</span>
                <strong>{step.date_label}</strong>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 48-HOUR SCHEDULE */}
      <section id="schedule" className="hwa-section">
        <div className="hwa-container">
          <div className="hwa-sec-head-row">
            <div>
              <span className="hwa-mono-tag">■ 00H — 48H RUNBOOK</span>
              <h2>HACKATHON SCHEDULE</h2>
            </div>
            <div className="hwa-day-tabs">
              {[1, 2, 3].map((d) => (
                <button key={d} type="button" className={dayTab === d ? 'is-on' : ''} onClick={() => setDayTab(d)}>
                  DAY 0{d}
                </button>
              ))}
            </div>
          </div>

          <div className="hwa-schedule-list">
            {daySlots.map((slot) => (
              <div key={slot.slot_key} className="hwa-slot-row">
                <span className="slot-time"><Clock size={14} /> {slot.hour_mark}</span>
                <div className="slot-body">
                  <strong>{slot.title}</strong>
                  <small><MapPin size={12} /> {slot.venue} · {slot.speaker_or_host}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RULES */}
      <section id="rules" className="hwa-section alt">
        <div className="hwa-container">
          <div className="hwa-sec-head-left">
            <span className="hwa-mono-tag">■ FAIR PLAY &amp; SCORING</span>
            <h2>RULES &amp; JUDGING</h2>
          </div>
          <div className="hwa-rules-grid">
            {RULES.map((r) => (
              <div key={r.no} className="hwa-rule-card">
                <span className="rule-no">{r.no}</span>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ADVISORY & VIDEOS */}
      <section id="advisory" className="hwa-section">
        <div className="hwa-container">
          <div className="hwa-sec-head-left">
            <span className="hwa-mono-tag">■ PATRONS &amp; JURY</span>
            <h2>ADVISORY BOARD</h2>
          </div>
          <div className="hwa-advisory-grid">
            {advisory.map((m) => (
              <div key={m.member_key} className="hwa-adv-card">
                <div className="adv-avatar" style={{ background: m.accent_color }}>{m.initials}</div>
                <div>
                  <span className="adv-tag">{m.role_tag}</span>
                  <h3>{m.full_name}</h3>
                  <small>{m.designation} · {m.organization}</small>
                </div>
              </div>
            ))}
          </div>

          <div id="videos" className="hwa-videos-block">
            <div className="hwa-sec-head-left">
              <span className="hwa-mono-tag">■ PREP WORKSHOPS</span>
              <h2>BUILD BEFORE THE HACKATHON</h2>
            </div>
            <div className="hwa-videos-grid">
              {videos.map((v) => (
                <div key={v.video_key} className="hwa-video-card">
                  <div className="vid-thumb"><Play size={22} /><span>{v.duration}</span></div>
                  <span className="vid-cat">{v.category}</span>
                  <h3>{v.title}</h3>
                  <p>{v.summary}</p>
                  <small>{v.speaker}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. SHORTLISTED TEAMS */}
      <section id="shortlisted" className="hwa-section alt">
        <div className="hwa-container">
          <div className="hwa-sec-head-row">
            <div>
              <span className="hwa-mono-tag">■ LEVEL 2 FINALISTS</span>
              <h2>SHORTLISTED TEAMS ({filteredTeams.length})</h2>
            </div>
            <div className="hwa-filter-row">
              <div className="hwa-search">
                <Search size={15} />
                <input type="search" placeholder="Search team, code, college..." value={teamSearch} onChange={(e) => setTeamSearch(e.target.value)} />
              </div>
              <select value={teamThemeFilter} onChange={(e) => setTeamThemeFilter(e.target.value)} className="hwa-select-sm">
                <option value="All">All Themes</option>
                {themes.map((t) => <option key={t.code} value={t.code}>{t.code}</option>)}
              </select>
            </div>
          </div>

          <div className="hwa-table-wrap">
            <table className="hwa-table">
              <thead>
                <tr><th>CODE</th><th>TEAM</th><th>INSTITUTION</th><th>THEME</th><th>LEADER</th><th>SIZE</th><th>STATUS</th></tr>
              </thead>
              <tbody>
                {filteredTeams.map((tm) => (
                  <tr key={tm.team_code}>
                    <td className="mono-b">{tm.team_code}</td>
                    <td><strong>{tm.team_name}</strong></td>
                    <td>{tm.institution}</td>
                    <td><span className="code-pill">{tm.theme_code}</span></td>
                    <td>{tm.leader_name}</td>
                    <td>{tm.members_count}</td>
                    <td><span className="status-pill">{tm.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section id="faq" className="hwa-section">
        <div className="hwa-container narrow">
          <div className="hwa-sec-head-left">
            <span className="hwa-mono-tag">■ QUESTIONS</span>
            <h2>FAQ</h2>
          </div>
          <div className="hwa-faq-list">
            {faqs.map((f, i) => (
              <div key={f.faq_key} className={`hwa-faq-item ${openFaq === i ? 'is-open' : ''}`}>
                <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span><small>{f.category}</small>{f.question}</span>
                  <ChevronDown size={17} />
                </button>
                {openFaq === i && <div className="hwa-faq-ans">{f.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FEEDBACK & NEWSLETTER */}
      <HackFeedbackSection onNotify={notify} />

      {/* 11. BRAND FOOTER */}
      <footer className="hwa-footer">
        <div className="hwa-container hwa-foot-inner">
          <div>
            <HackHexLogo />
            <p>Aditya University · DOTT · 18–20 December 2026 · Surampalem, Andhra Pradesh</p>
          </div>
          <div className="hwa-foot-right">
            <span><ShieldCheck size={14} /> Powered by Supabase</span>
            <button type="button" className="btn-hwa-orange sm" onClick={() => setRegModal({ open: true, theme: '' })}>
              REGISTER FREE <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </footer>

      <RegisterModal isOpen={regModal.open} themes={themes} initialTheme={regModal.theme} onClose={() => setRegModal({ open: false, theme: '' })} onNotify={notify} />
      <TeamLoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
      <HelpDeskModal isOpen={helpOpen} onClose={() => setHelpOpen(false)} onNotify={notify} />

      {toasts.length > 0 && (
        <div className="hwa-toasts" role="status" aria-live="polite">
          {toasts.map((t) => (
            <div key={t.id} className={`hwa-toast is-${t.type}`}>
              {t.type === 'error' ? <AlertCircle size={17} /> : <CheckCircle2 size={17} />}
              <div><strong>{t.title}</strong><span>{t.message}</span></div>
              <button type="button" aria-label="Dismiss" onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))}><X size={14} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
