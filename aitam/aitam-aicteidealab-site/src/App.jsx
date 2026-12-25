import { useEffect, useRef, useState } from 'react'
import {
  Bot,
  Calendar,
  CheckCircle2,
  Cpu,
  FileText,
  Laptop,
  Loader2,
  Lock,
  LogIn,
  Mail,
  MapPin,
  Menu,
  Palette,
  Phone,
  Printer,
  Scissors,
  Send,
  ShieldCheck,
  Sparkles,
  Upload,
  UserPlus,
  Wrench,
  X,
} from 'lucide-react'
import { supabase, uploadIdeaLabFile } from './lib/supabase'

const FALLBACK_FACILITIES = [
  {
    id: 'fac-1',
    code: '3DP-01',
    name: '3D Printing',
    description: 'Additive Manufacturing Systems for rapid prototyping',
    status: 'Available',
  },
  {
    id: 'fac-2',
    code: 'LSR-02',
    name: 'Laser Cutting',
    description: 'CNC Machining for precision fabrication',
    status: 'Available',
  },
  {
    id: 'fac-3',
    code: 'IOT-03',
    name: 'IoT Kits',
    description: 'Embedded Systems for smart device development',
    status: 'Available',
  },
  {
    id: 'fac-4',
    code: 'ROB-04',
    name: 'Robotics',
    description: 'Automation Tools for intelligent systems',
    status: 'Available',
  },
  {
    id: 'fac-5',
    code: 'VNL-05',
    name: 'Vinyl Printing',
    description: 'Cutting Machines for creative branding',
    status: 'Available',
  },
  {
    id: 'fac-6',
    code: 'CAD-06',
    name: 'Advanced Software',
    description: 'CAD, simulation, and digital manufacturing tools',
    status: 'Available',
  },
]

const FALLBACK_WORKSHOPS = [
  {
    id: 'ws-1',
    code: 'WS-101',
    title: 'Rapid Prototyping & 3D Printing Bootcamp',
    date_label: '18 Jan 2026',
    track: 'Additive Mfg',
    seats: 40,
    summary: 'Hands-on CAD-to-STL slicing, calibration, and dual-extrusion print execution.',
  },
  {
    id: 'ws-2',
    code: 'WS-102',
    title: 'Laser Cutting & Smart Enclosure Design',
    date_label: '25 Jan 2026',
    track: 'Fabrication',
    seats: 30,
    summary: 'Vector layout preparation, kerf compensation, and acrylic/wood assembly.',
  },
  {
    id: 'ws-3',
    code: 'WS-103',
    title: 'IoT Edge Nodes & Sensor Fusion Lab',
    date_label: '08 Feb 2026',
    track: 'Embedded IoT',
    seats: 50,
    summary: 'ESP32 telemetry, MQTT dashboards, and cloud alerting prototypes.',
  },
  {
    id: 'ws-4',
    code: 'WS-104',
    title: 'Autonomous Robotics & ROS2 Mini-Hackathon',
    date_label: '22 Feb 2026',
    track: 'Robotics',
    seats: 60,
    summary: 'Line-following, LIDAR mapping, and actuator control challenge.',
  },
]

const TEAM_CHIEF_MENTOR = {
  name: 'Sri. V.V. Nageswara Rao',
  role: 'Director, AITAM',
  img: '/images/mentor-nageswara.jpg',
}

const TEAM_COORDINATORS = [
  {
    name: 'Dr. Sateesh Kumar Gudla',
    role: 'Professor-ECE & Dean-IIC',
    img: '/images/coord-sateesh.jpg',
  },
  {
    name: 'Dr. Dowluru Sreeramulu',
    role: 'Professor-ME & Dean-R & D',
    img: '/images/coord-sreeramulu.jpg',
  },
]

const TEAM_GURUS = [
  {
    name: 'Mr. Raghuveer Dontikurti',
    role: 'Asst Prof-ME, Convenor-IIC',
    img: '/images/guru-raghuveer.jpg',
  },
  {
    name: 'Dr. Kelli Durga Prasad',
    role: 'Asst Prof-ME',
    img: '/images/guru-durgaprasad.jpg',
  },
  {
    name: 'Mr. Desetti Srinivasa Rao',
    role: 'Asst Prof-ECE',
    img: '/images/guru-srinivas.jpg',
  },
  {
    name: 'Mr. Ch. Prasad',
    role: 'Asst Prof-EEE',
    img: '/images/guru-prasad.jpg',
  },
]

const VISION_POINTS = [
  'To foster a culture of innovation and experiential learning',
  'To develop an ecosystem for knowledge exchange',
  'To create a vibrant culture of innovation and advanced research',
  'To equip students with entrepreneurial skills',
  'To prepare students for global contributions',
]

const MISSION_POINTS = [
  'Promote Innovation & Experiential Learning',
  'Foster Collaboration & Entrepreneurship',
  'Encourage Interdisciplinary Excellence',
  'Empower for Global Impact',
]

const KEY_ACTIVITIES = [
  'Skill Development Workshops & Certification Courses',
  'Interdisciplinary Projects',
  'Hackathons & Problemathons',
  'Prototype & Product Development',
  'Faculty Development Programs (FDPs)',
  'Industry & Startup Collaborations',
]

const DEPARTMENTS = ['CSE', 'CSM', 'CSD', 'IT', 'ECE', 'EEE', 'ME', 'CIVIL', 'MBA', 'External / Startup']
const TIME_SLOTS = ['09:30 AM – 11:30 AM', '11:30 AM – 01:30 PM', '02:00 PM – 04:00 PM', '04:00 PM – 06:00 PM']

function FacilityIcon({ name }) {
  const n = (name || '').toLowerCase()
  if (n.includes('3d')) return <Printer size={38} className="fac-ico ico-slate" />
  if (n.includes('laser')) return <Scissors size={38} className="fac-ico ico-coral" />
  if (n.includes('iot')) return <Cpu size={38} className="fac-ico ico-sky" />
  if (n.includes('robot')) return <Bot size={38} className="fac-ico ico-navy" />
  if (n.includes('vinyl')) return <Palette size={38} className="fac-ico ico-amber" />
  return <Laptop size={38} className="fac-ico ico-teal" />
}

const INITIAL_REG = {
  full_name: '',
  roll_or_emp_id: '',
  email: '',
  mobile: '',
  role_type: 'Student',
  department: 'CSE',
  year_of_study: '3rd Year',
  facility_interest: ['3D Printing'],
  workshop_choice: 'Rapid Prototyping & 3D Printing Bootcamp',
  project_title: '',
  project_summary: '',
  preferred_date: '2026-01-18',
  preferred_time: '10:00',
  skill_level: 6,
  safety_brief_agreed: true,
}

const INITIAL_BOOKING = {
  requester_name: '',
  roll_or_emp_id: '',
  email: '',
  mobile: '',
  department: 'CSE',
  equipment_name: '3D Printing',
  booking_date: '2026-01-20',
  time_slot: TIME_SLOTS[0],
  team_size: 2,
  purpose: '',
  supervisor_name: '',
}

const INITIAL_INQUIRY = {
  full_name: '',
  email: '',
  mobile: '',
  subject: 'Lab Access & Orientation',
  urgency: 3,
  message: '',
}

export default function App() {
  const [facilities, setFacilities] = useState(FALLBACK_FACILITIES)
  const [workshops, setWorkshops] = useState(FALLBACK_WORKSHOPS)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [dbReady, setDbReady] = useState(false)

  // Modals: 'register' | 'booking' | 'login' | 'calendar' | null
  const [activeModal, setActiveModal] = useState(null)

  // Registration form state
  const [regForm, setRegForm] = useState(INITIAL_REG)
  const [proposalFile, setProposalFile] = useState(null)
  const [regBusy, setRegBusy] = useState(false)
  const [regRef, setRegRef] = useState('')
  const [regError, setRegError] = useState('')

  // Equipment booking state
  const [bookForm, setBookForm] = useState(INITIAL_BOOKING)
  const [bookBusy, setBookBusy] = useState(false)
  const [bookRef, setBookRef] = useState('')
  const [bookError, setBookError] = useState('')

  // Demo Login state (zero credential capture!)
  const [loginUser, setLoginUser] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [demoSignedInNotice, setDemoSignedInNotice] = useState(false)

  // Contact Inquiry state
  const [inqForm, setInqForm] = useState(INITIAL_INQUIRY)
  const [inqBusy, setInqBusy] = useState(false)
  const [inqRef, setInqRef] = useState('')

  // Newsletter state
  const [newsEmail, setNewsEmail] = useState('')
  const [newsBusy, setNewsBusy] = useState(false)
  const [newsDone, setNewsDone] = useState(false)

  // Toasts
  const [toasts, setToasts] = useState([])
  const timersRef = useRef({})

  const toast = (type, msg) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((p) => [...p.slice(-3), { id, type, msg }])
    timersRef.current[id] = setTimeout(() => {
      setToasts((p) => p.filter((t) => t.id !== id))
      delete timersRef.current[id]
    }, 4500)
  }

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const [fRes, wRes] = await Promise.all([
          supabase.from('idealab_facilities').select('*').order('sort_order', { ascending: true }),
          supabase.from('idealab_workshops').select('*').order('sort_order', { ascending: true }),
        ])
        if (cancelled) return
        if (fRes.data?.length) setFacilities(fRes.data)
        if (wRes.data?.length) setWorkshops(wRes.data)
        if (!fRes.error && !wRes.error) setDbReady(true)
      } catch {
        // Keep exact screenshot fallback content
      }
    }
    load()
    return () => {
      cancelled = true
      Object.values(timersRef.current).forEach(clearTimeout)
    }
  }, [])

  useEffect(() => {
    if (!activeModal) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveModal(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeModal])

  const openModal = (name, preset = {}) => {
    setMobileMenuOpen(false)
    setRegError('')
    setBookError('')
    setRegRef('')
    setBookRef('')
    if (name === 'booking' && preset.equipment_name) {
      setBookForm((p) => ({ ...p, equipment_name: preset.equipment_name }))
    }
    if (name === 'register' && preset.workshop_choice) {
      setRegForm((p) => ({ ...p, workshop_choice: preset.workshop_choice }))
    }
    if (name === 'login') {
      setDemoSignedInNotice(false)
    }
    setActiveModal(name)
  }

  const toggleFacilityInterest = (name) => {
    setRegForm((p) => ({
      ...p,
      facility_interest: p.facility_interest.includes(name)
        ? p.facility_interest.filter((i) => i !== name)
        : [...p.facility_interest, name],
    }))
  }

  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    setRegError('')
    if (!regForm.safety_brief_agreed) {
      setRegError('Please agree to follow IDEA Lab equipment safety guidelines.')
      return
    }
    setRegBusy(true)
    try {
      const uploadRes = proposalFile ? await uploadIdeaLabFile(proposalFile, 'proposals') : {}
      const ref = `IDL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const { error } = await supabase.from('idealab_registrations').insert({
        reg_ref: ref,
        full_name: regForm.full_name.trim(),
        roll_or_emp_id: regForm.roll_or_emp_id.trim(),
        email: regForm.email.trim(),
        mobile: regForm.mobile.trim(),
        role_type: regForm.role_type,
        department: regForm.department,
        year_of_study: regForm.year_of_study || null,
        facility_interest: regForm.facility_interest,
        workshop_choice: regForm.workshop_choice || null,
        project_title: regForm.project_title.trim() || null,
        project_summary: regForm.project_summary.trim() || null,
        preferred_date: regForm.preferred_date || null,
        preferred_time: regForm.preferred_time || null,
        skill_level: Number(regForm.skill_level) || 5,
        safety_brief_agreed: regForm.safety_brief_agreed,
        proposal_url: uploadRes.url || null,
        proposal_name: uploadRes.name || null,
        proposal_size_bytes: uploadRes.size || null,
      })
      if (error) throw error
      setRegRef(ref)
      setRegForm(INITIAL_REG)
      setProposalFile(null)
      toast('success', `Registered successfully! Ref: ${ref}`)
    } catch (err) {
      const msg = err?.message || 'Run supabase/schema.sql in Supabase SQL Editor first to enable writes.'
      setRegError(msg)
      toast('error', msg)
    } finally {
      setRegBusy(false)
    }
  }

  const handleBookingSubmit = async (e) => {
    e.preventDefault()
    setBookError('')
    setBookBusy(true)
    try {
      const ref = `IDB-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const { error } = await supabase.from('idealab_bookings').insert({
        booking_ref: ref,
        requester_name: bookForm.requester_name.trim(),
        roll_or_emp_id: bookForm.roll_or_emp_id.trim(),
        email: bookForm.email.trim(),
        mobile: bookForm.mobile.trim(),
        department: bookForm.department,
        equipment_name: bookForm.equipment_name,
        booking_date: bookForm.booking_date,
        time_slot: bookForm.time_slot,
        team_size: Number(bookForm.team_size) || 1,
        purpose: bookForm.purpose.trim(),
        supervisor_name: bookForm.supervisor_name.trim() || null,
      })
      if (error) throw error
      setBookRef(ref)
      setBookForm(INITIAL_BOOKING)
      toast('success', `Equipment booking submitted! Ref: ${ref}`)
    } catch (err) {
      const msg = err?.message || 'Unable to save booking right now.'
      setBookError(msg)
      toast('error', msg)
    } finally {
      setBookBusy(false)
    }
  }

  // SAFE DEMO LOGIN: clears password locally, NEVER stores or transmits credentials!
  const handleDemoLoginSubmit = (e) => {
    e.preventDefault()
    setLoginUser('')
    setLoginPass('')
    setDemoSignedInNotice(true)
    toast('success', 'Demo notice: credentials were cleared locally and never stored.')
  }

  const handleInquirySubmit = async (e) => {
    e.preventDefault()
    setInqBusy(true)
    try {
      const ref = `IDQ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const { error } = await supabase.from('idealab_inquiries').insert({
        ticket_ref: ref,
        full_name: inqForm.full_name.trim(),
        email: inqForm.email.trim(),
        mobile: inqForm.mobile.trim() || null,
        subject: inqForm.subject,
        urgency: Number(inqForm.urgency) || 3,
        message: inqForm.message.trim(),
      })
      if (error) throw error
      setInqRef(ref)
      setInqForm(INITIAL_INQUIRY)
      toast('success', `Inquiry submitted (${ref})!`)
    } catch (err) {
      toast('error', err?.message || 'Failed to send inquiry.')
    } finally {
      setInqBusy(false)
    }
  }

  const handleNewsletter = async (e) => {
    e.preventDefault()
    if (!newsEmail.trim()) return
    setNewsBusy(true)
    try {
      const { error } = await supabase.from('idealab_newsletter').insert({
        email: newsEmail.trim().toLowerCase(),
      })
      if (error && error.code !== '23505') throw error
      setNewsDone(true)
      setNewsEmail('')
      toast('success', 'Subscribed to IDEA Lab alerts!')
    } catch (err) {
      toast('error', err?.message || 'Subscription failed.')
    } finally {
      setNewsBusy(false)
    }
  }

  const scrollTo = (id) => {
    setMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="il-page">
      {/* 1. TOP TENDER NOTICE TICKER BAR */}
      <div className="il-ticker-bar">
        <div className="il-container ticker-inner">
          <div className="ticker-track">
            <span className="ticker-new">NEW</span>
            <span className="ticker-text">
              Tender Notice – Dated 30/08/2025 – Sealed/Online tenders are invited from reputed and
              experienced suppliers for AICTE – IDEA Lab equipment &amp; consumables.
            </span>
          </div>
          <div className="ticker-actions">
            <button type="button" className="ticker-btn" onClick={() => openModal('login')}>
              <LogIn size={13} /> Login
            </button>
            <button type="button" className="ticker-btn ticker-btn-accent" onClick={() => openModal('register')}>
              <UserPlus size={13} /> Register
            </button>
          </div>
        </div>
      </div>

      {/* 2. STICKY WHITE HEADER */}
      <header className="il-header">
        <div className="il-container header-inner">
          <a href="#top" className="brand-link">
            <img
              src="/images/aitam-logo-header.png"
              alt="AITAM — Aditya Institute of Technology and Management"
              className="header-logo"
            />
          </a>

          <nav className="il-nav" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#vision">Vision &amp; Mission</a>
            <a href="#facilities">Facilities</a>
            <a href="#team">Team</a>
            <a href="#activities">Activities</a>
            <a href="#contact">Contact</a>
          </nav>

          <button
            type="button"
            className="il-menu-btn"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="il-mobile-nav">
            {['about', 'vision', 'facilities', 'team', 'activities', 'contact'].map((sec) => (
              <button key={sec} type="button" onClick={() => scrollTo(sec)}>
                {sec === 'vision' ? 'Vision & Mission' : sec.charAt(0).toUpperCase() + sec.slice(1)}
              </button>
            ))}
            <div className="mobile-btn-pair">
              <button type="button" className="btn-navy-outline" onClick={() => openModal('login')}>
                Login
              </button>
              <button type="button" className="btn-primary" onClick={() => openModal('register')}>
                Register
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* 3. HERO BANNER (Exact Slate Blue #2C5A84) */}
        <section className="il-hero">
          <div className="il-container hero-inner">
            <h1 className="hero-title">AICTE – IDEA Lab at AITAM</h1>
            <p className="hero-tagline">Innovate. Design. Engineer. Apply.</p>
            <p className="hero-desc">
              The AICTE IDEA Lab at Aditya Institute of Technology and Management (AITAM) is a
              multidisciplinary innovation space designed to inspire creativity, encourage
              problem-solving, and nurture future-ready skills.
            </p>
            <div className="hero-ctas">
              <button type="button" className="btn-hero-solid" onClick={() => openModal('register')}>
                <UserPlus size={16} /> Register for Lab
              </button>
              <button type="button" className="btn-hero-ghost" onClick={() => openModal('booking')}>
                <Wrench size={16} /> Book Equipment
              </button>
            </div>
          </div>
        </section>

        {/* 4. ABOUT IDEA LAB */}
        <section id="about" className="il-section il-bg-white">
          <div className="il-container">
            <h2 className="il-heading">About IDEA Lab</h2>
            <div className="about-grid">
              <div className="about-text">
                <p>
                  At AITAM, we believe great ideas don&apos;t just happen in classrooms — they need a
                  space to be explored, tested, and brought to life.
                </p>
                <p>
                  That&apos;s exactly what our AICTE IDEA Lab is all about. It&apos;s a creative,
                  hands-on innovation space where students, faculty, and even people from outside the
                  campus can work together to turn imagination into reality.
                </p>
                <p>
                  AICTE – IDEA Lab at AITAM serves as a collaborative hub for engineering, science,
                  management, and arts departments to transform ideas into impactful prototypes and
                  solutions.
                </p>
              </div>
              <div className="about-media">
                <img
                  src="/images/about-students.jpg"
                  alt="Students collaborating on prototypes at AITAM IDEA Lab"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. VISION & MISSION */}
        <section id="vision" className="il-section il-bg-soft">
          <div className="il-container">
            <h2 className="il-heading">Vision &amp; Mission</h2>
            <div className="vision-grid">
              <div className="vision-card">
                <img
                  src="/images/vision-lab.jpg"
                  alt="Computer & prototyping lab session at AITAM"
                />
              </div>
              <div className="vision-text">
                <h3>Our Vision</h3>
                <ul>
                  {VISION_POINTS.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>

                <h3>Our Mission</h3>
                <ul>
                  {MISSION_POINTS.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 6. FACILITIES & TECHNOLOGIES */}
        <section id="facilities" className="il-section il-bg-white">
          <div className="il-container">
            <h2 className="il-heading">Facilities &amp; Technologies</h2>
            <p className="il-sublead">
              The IDEA Lab at AITAM is equipped with state-of-the-art facilities to support
              innovation and prototyping:
            </p>

            <div className="facilities-grid">
              {facilities.map((fac) => (
                <button
                  key={fac.id || fac.code}
                  type="button"
                  className="facility-card"
                  onClick={() => openModal('booking', { equipment_name: fac.name })}
                  aria-label={`Book ${fac.name}`}
                >
                  <div className="fac-icon-wrap">
                    <FacilityIcon name={fac.name} />
                  </div>
                  <h3>{fac.name}</h3>
                  <p>{fac.description}</p>
                  <span className="fac-book-hint">Book slot →</span>
                </button>
              ))}
            </div>

            <div className="workshop-showcase">
              <img
                src="/images/workshop-banner.jpg"
                alt="Hands-on technical seminar inside AITAM IDEA Lab"
              />
            </div>
          </div>
        </section>

        {/* 7. OUR TEAM */}
        <section id="team" className="il-section il-bg-white team-section">
          <div className="il-container">
            <h2 className="il-heading">Our Team</h2>

            <div className="team-group">
              <h3 className="team-subhead">Chief Mentor</h3>
              <div className="team-row-1">
                <div className="member-card">
                  <div className="member-ring">
                    <img src={TEAM_CHIEF_MENTOR.img} alt={TEAM_CHIEF_MENTOR.name} />
                  </div>
                  <strong>{TEAM_CHIEF_MENTOR.name}</strong>
                  <span>{TEAM_CHIEF_MENTOR.role}</span>
                </div>
              </div>
            </div>

            <div className="team-group">
              <h3 className="team-subhead">Faculty Coordinators</h3>
              <div className="team-row-2">
                {TEAM_COORDINATORS.map((m) => (
                  <div key={m.name} className="member-card">
                    <div className="member-ring">
                      <img src={m.img} alt={m.name} />
                    </div>
                    <strong>{m.name}</strong>
                    <span>{m.role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="team-group">
              <h3 className="team-subhead">Lab/Tech Gurus</h3>
              <div className="team-row-4">
                {TEAM_GURUS.map((m) => (
                  <div key={m.name} className="member-card">
                    <div className="member-ring">
                      <img src={m.img} alt={m.name} />
                    </div>
                    <strong>{m.name}</strong>
                    <span>{m.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. KEY ACTIVITIES */}
        <section id="activities" className="il-section il-bg-soft">
          <div className="il-container">
            <h2 className="il-heading">Key Activities</h2>
            <div className="activities-grid">
              <div className="activities-media">
                <img
                  src="/images/workshop-banner.jpg"
                  alt="Students participating in IDEA Lab workshops and hackathons"
                />
              </div>
              <div className="activities-list-wrap">
                <ul className="activities-list">
                  {KEY_ACTIVITIES.map((act) => (
                    <li key={act}>{act}</li>
                  ))}
                </ul>
                <div className="activities-actions">
                  <button type="button" className="btn-primary" onClick={() => openModal('register')}>
                    <Calendar size={16} /> Join Upcoming Workshop
                  </button>
                  <button type="button" className="btn-navy-outline" onClick={() => openModal('calendar')}>
                    View Schedule
                  </button>
                </div>
              </div>
            </div>

            {/* Upcoming workshops strip */}
            <div className="workshops-grid">
              {workshops.map((ws) => (
                <article key={ws.id || ws.code} className="workshop-card">
                  <div className="ws-top">
                    <span className="ws-track">{ws.track}</span>
                    <span className="ws-date">{ws.date_label}</span>
                  </div>
                  <h4>{ws.title}</h4>
                  <p>{ws.summary}</p>
                  <div className="ws-footer">
                    <span>{ws.seats} seats</span>
                    <button
                      type="button"
                      className="ws-reg-link"
                      onClick={() => openModal('register', { workshop_choice: ws.title })}
                    >
                      Register →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. CONTACT / INQUIRY FORM */}
        <section id="contact" className="il-section il-bg-white">
          <div className="il-container contact-grid">
            <div>
              <h2 className="il-heading left-heading">Connect With the Lab</h2>
              <p className="contact-lead">
                Have a prototype idea, tender question, or equipment request? Send a direct inquiry
                to the AICTE – IDEA Lab desk at AITAM Tekkali.
              </p>
              <div className="contact-meta-list">
                <div className="contact-meta-item">
                  <MapPin size={18} />
                  <span>AITAM Campus, K. Kotturu, Tekkali, Andhra Pradesh</span>
                </div>
                <div className="contact-meta-item">
                  <Mail size={18} />
                  <a href="mailto:aicteidealab@adityatekkali.edu.in">aicteidealab@adityatekkali.edu.in</a>
                </div>
                <div className="contact-meta-item">
                  <Phone size={18} />
                  <a href="tel:9778903403">+91-9778903403</a>
                </div>
              </div>
              <div className="db-pill">
                <span className={`db-dot ${dbReady ? 'live' : ''}`} />
                {dbReady
                  ? 'Supabase live: idealab_* tables connected'
                  : 'Supabase configured (apply supabase/schema.sql to enable writes)'}
              </div>
            </div>

            <form onSubmit={handleInquirySubmit} className="il-form-card">
              <h3>Send an Inquiry</h3>
              {inqRef && (
                <div className="il-success">
                  <CheckCircle2 size={16} /> Inquiry logged! Ref: <strong>{inqRef}</strong>
                </div>
              )}
              <div className="row-2">
                <label>
                  <span>Full Name *</span>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={inqForm.full_name}
                    onChange={(e) => setInqForm({ ...inqForm, full_name: e.target.value })}
                  />
                </label>
                <label>
                  <span>Email *</span>
                  <input
                    type="email"
                    required
                    placeholder="student@adityatekkali.edu.in"
                    value={inqForm.email}
                    onChange={(e) => setInqForm({ ...inqForm, email: e.target.value })}
                  />
                </label>
              </div>
              <div className="row-2">
                <label>
                  <span>Mobile</span>
                  <input
                    type="tel"
                    placeholder="10-digit number"
                    value={inqForm.mobile}
                    onChange={(e) => setInqForm({ ...inqForm, mobile: e.target.value })}
                  />
                </label>
                <label>
                  <span>Subject</span>
                  <select
                    value={inqForm.subject}
                    onChange={(e) => setInqForm({ ...inqForm, subject: e.target.value })}
                  >
                    <option>Lab Access &amp; Orientation</option>
                    <option>Equipment Booking Help</option>
                    <option>Tender Notice Inquiry</option>
                    <option>Workshop / FDP Request</option>
                    <option>Startup / Industry Collaboration</option>
                  </select>
                </label>
              </div>
              <label>
                <span>Urgency ({inqForm.urgency}/5)</span>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={inqForm.urgency}
                  onChange={(e) => setInqForm({ ...inqForm, urgency: Number(e.target.value) })}
                />
              </label>
              <label>
                <span>Message *</span>
                <textarea
                  rows={3}
                  required
                  placeholder="Share your question or project brief..."
                  value={inqForm.message}
                  onChange={(e) => setInqForm({ ...inqForm, message: e.target.value })}
                />
              </label>
              <button type="submit" className="btn-primary btn-full" disabled={inqBusy}>
                {inqBusy ? <Loader2 size={16} className="spin" /> : <Send size={16} />}
                <span>{inqBusy ? 'Sending...' : 'Submit Inquiry'}</span>
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* 10. EXACT NAVY FOOTER ("Step into the IDEA Lab") */}
      <footer className="il-footer">
        <div className="il-container">
          <h2 className="footer-cta-title">Step into the IDEA Lab</h2>

          <div className="footer-top-row">
            <div className="footer-contact-block">
              <p>We&apos;ll experiment, learn, and create something amazing — together.</p>
              <p>
                <strong>Location:</strong> AITAM Campus, Tekkali, Andhra Pradesh
              </p>
              <p>
                <strong>Email:</strong> aicteidealab@adityatekkali.edu.in
              </p>
              <p>
                <strong>Phone:</strong> 9778903403
              </p>
            </div>
            <div className="footer-logo-box">
              <img src="/images/aitam-logo-footer.png" alt="AITAM Autonomous Logo" />
            </div>
          </div>

          <div className="footer-cols">
            <div>
              <h4>Quick Links</h4>
              <a href="#about">About IDEA Lab</a>
              <a href="#facilities">Facilities</a>
              <a href="#activities">Activities</a>
              <a href="#team">Our Team</a>
            </div>
            <div>
              <h4>Resources</h4>
              <button type="button" onClick={() => openModal('calendar')}>
                Workshop Calendar
              </button>
              <button type="button" onClick={() => scrollTo('facilities')}>
                Project Gallery
              </button>
              <button type="button" onClick={() => scrollTo('facilities')}>
                Equipment List
              </button>
              <button type="button" onClick={() => openModal('booking')}>
                Booking System
              </button>
            </div>
            <div>
              <h4>Contact Us</h4>
              <span>AITAM Campus, Tekkali</span>
              <a href="tel:9778903403">+91-9778903403</a>
              <a href="mailto:aicteidealab@adityatekkali.edu.in">aicteidealab@adityatekkali.edu.in</a>
            </div>
            <div>
              <h4>Alerts &amp; Updates</h4>
              {newsDone ? (
                <p className="news-ok">✓ Subscribed to IDEA Lab updates!</p>
              ) : (
                <form onSubmit={handleNewsletter} className="footer-news-form">
                  <input
                    type="email"
                    required
                    placeholder="Email for workshop alerts"
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                  />
                  <button type="submit" disabled={newsBusy}>
                    {newsBusy ? '...' : 'Join'}
                  </button>
                </form>
              )}
              <div className="follow-mini">
                <span>Facebook · Instagram · LinkedIn · YouTube</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2025 AICTE-IDEA Lab at AITAM. All Rights Reserved.</p>
            <p className="footer-dev">
              Developed and maintained by{' '}
              <a href="https://aicteidealab.adityatekkali.edu.in" target="_blank" rel="noreferrer">
                Sri S.V. Chandra Sekhar
              </a>
              , Assistant Professor, Department of CSM
            </p>
          </div>
        </div>
      </footer>

      {/* ================= MODALS ================= */}

      {/* A. REGISTER FOR LAB / WORKSHOP */}
      {activeModal === 'register' && (
        <div className="il-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="il-modal" onClick={(e) => e.stopPropagation()}>
            <div className="il-modal-head">
              <div>
                <span className="modal-eyebrow">AICTE – IDEA LAB</span>
                <h3>Lab Membership &amp; Workshop Registration</h3>
              </div>
              <button type="button" className="modal-x" onClick={() => setActiveModal(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="il-modal-body">
              {regRef ? (
                <div className="modal-success-box">
                  <CheckCircle2 size={44} />
                  <h4>Registration Saved!</h4>
                  <p>
                    Reference ID: <strong>{regRef}</strong>
                  </p>
                  <button type="button" className="btn-primary" onClick={() => setActiveModal(null)}>
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="il-form">
                  {regError && <div className="il-err">{regError}</div>}
                  <div className="row-3">
                    <label>
                      <span>Full Name *</span>
                      <input
                        type="text"
                        required
                        value={regForm.full_name}
                        onChange={(e) => setRegForm({ ...regForm, full_name: e.target.value })}
                      />
                    </label>
                    <label>
                      <span>Roll No / Emp ID *</span>
                      <input
                        type="text"
                        required
                        placeholder="e.g., 22A51A0501"
                        value={regForm.roll_or_emp_id}
                        onChange={(e) => setRegForm({ ...regForm, roll_or_emp_id: e.target.value })}
                      />
                    </label>
                    <label>
                      <span>Role</span>
                      <select
                        value={regForm.role_type}
                        onChange={(e) => setRegForm({ ...regForm, role_type: e.target.value })}
                      >
                        <option>Student</option>
                        <option>Faculty</option>
                        <option>External Innovator</option>
                        <option>Startup Team</option>
                      </select>
                    </label>
                  </div>
                  <div className="row-3">
                    <label>
                      <span>Email *</span>
                      <input
                        type="email"
                        required
                        value={regForm.email}
                        onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                      />
                    </label>
                    <label>
                      <span>Mobile *</span>
                      <input
                        type="tel"
                        required
                        value={regForm.mobile}
                        onChange={(e) => setRegForm({ ...regForm, mobile: e.target.value })}
                      />
                    </label>
                    <label>
                      <span>Department *</span>
                      <select
                        value={regForm.department}
                        onChange={(e) => setRegForm({ ...regForm, department: e.target.value })}
                      >
                        {DEPARTMENTS.map((d) => (
                          <option key={d}>{d}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <div className="row-3">
                    <label>
                      <span>Workshop Choice</span>
                      <select
                        value={regForm.workshop_choice}
                        onChange={(e) => setRegForm({ ...regForm, workshop_choice: e.target.value })}
                      >
                        {workshops.map((w) => (
                          <option key={w.id || w.code} value={w.title}>
                            {w.title}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      <span>Preferred Date</span>
                      <input
                        type="date"
                        value={regForm.preferred_date}
                        onChange={(e) => setRegForm({ ...regForm, preferred_date: e.target.value })}
                      />
                    </label>
                    <label>
                      <span>Preferred Time</span>
                      <input
                        type="time"
                        value={regForm.preferred_time}
                        onChange={(e) => setRegForm({ ...regForm, preferred_time: e.target.value })}
                      />
                    </label>
                  </div>
                  <div className="check-group">
                    <span className="grp-lbl">Facilities of Interest</span>
                    <div className="chip-grid">
                      {facilities.map((f) => (
                        <label
                          key={f.name}
                          className={`chip-check ${regForm.facility_interest.includes(f.name) ? 'is-on' : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={regForm.facility_interest.includes(f.name)}
                            onChange={() => toggleFacilityInterest(f.name)}
                          />
                          {f.name}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="row-2">
                    <label>
                      <span>Project Title</span>
                      <input
                        type="text"
                        placeholder="Optional prototype name"
                        value={regForm.project_title}
                        onChange={(e) => setRegForm({ ...regForm, project_title: e.target.value })}
                      />
                    </label>
                    <label>
                      <span>Prior Lab Experience ({regForm.skill_level}/10)</span>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={regForm.skill_level}
                        onChange={(e) => setRegForm({ ...regForm, skill_level: Number(e.target.value) })}
                      />
                    </label>
                  </div>
                  <label>
                    <span>Project Summary</span>
                    <textarea
                      rows={2}
                      placeholder="Brief description of what you want to prototype..."
                      value={regForm.project_summary}
                      onChange={(e) => setRegForm({ ...regForm, project_summary: e.target.value })}
                    />
                  </label>
                  <label className="file-box">
                    <Upload size={16} />
                    <span>{proposalFile ? proposalFile.name : 'Upload Idea Brief / CAD PDF (optional, max 5 MB)'}</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,image/*"
                      onChange={(e) => setProposalFile(e.target.files?.[0] || null)}
                    />
                  </label>
                  <label className="agree-row">
                    <input
                      type="checkbox"
                      checked={regForm.safety_brief_agreed}
                      onChange={(e) => setRegForm({ ...regForm, safety_brief_agreed: e.target.checked })}
                    />
                    <span>I agree to IDEA Lab safety protocols (demo form — use sample data only).</span>
                  </label>
                  <button type="submit" className="btn-primary btn-full" disabled={regBusy}>
                    {regBusy ? <Loader2 size={16} className="spin" /> : <Sparkles size={16} />}
                    <span>{regBusy ? 'Saving...' : 'Submit Registration'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* B. EQUIPMENT BOOKING MODAL */}
      {activeModal === 'booking' && (
        <div className="il-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="il-modal" onClick={(e) => e.stopPropagation()}>
            <div className="il-modal-head">
              <div>
                <span className="modal-eyebrow">BOOKING SYSTEM</span>
                <h3>Book IDEA Lab Equipment</h3>
              </div>
              <button type="button" className="modal-x" onClick={() => setActiveModal(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="il-modal-body">
              {bookRef ? (
                <div className="modal-success-box">
                  <CheckCircle2 size={44} />
                  <h4>Slot Requested!</h4>
                  <p>
                    Booking Reference: <strong>{bookRef}</strong>
                  </p>
                  <button type="button" className="btn-primary" onClick={() => setActiveModal(null)}>
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="il-form">
                  {bookError && <div className="il-err">{bookError}</div>}
                  <div className="row-2">
                    <label>
                      <span>Equipment *</span>
                      <select
                        value={bookForm.equipment_name}
                        onChange={(e) => setBookForm({ ...bookForm, equipment_name: e.target.value })}
                      >
                        {facilities.map((f) => (
                          <option key={f.name}>{f.name}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      <span>Department *</span>
                      <select
                        value={bookForm.department}
                        onChange={(e) => setBookForm({ ...bookForm, department: e.target.value })}
                      >
                        {DEPARTMENTS.map((d) => (
                          <option key={d}>{d}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <div className="row-3">
                    <label>
                      <span>Date *</span>
                      <input
                        type="date"
                        required
                        value={bookForm.booking_date}
                        onChange={(e) => setBookForm({ ...bookForm, booking_date: e.target.value })}
                      />
                    </label>
                    <label>
                      <span>Time Slot *</span>
                      <select
                        value={bookForm.time_slot}
                        onChange={(e) => setBookForm({ ...bookForm, time_slot: e.target.value })}
                      >
                        {TIME_SLOTS.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      <span>Team Size</span>
                      <input
                        type="number"
                        min="1"
                        max="15"
                        value={bookForm.team_size}
                        onChange={(e) => setBookForm({ ...bookForm, team_size: Number(e.target.value) })}
                      />
                    </label>
                  </div>
                  <div className="row-2">
                    <label>
                      <span>Requester Name *</span>
                      <input
                        type="text"
                        required
                        value={bookForm.requester_name}
                        onChange={(e) => setBookForm({ ...bookForm, requester_name: e.target.value })}
                      />
                    </label>
                    <label>
                      <span>Roll No / Emp ID *</span>
                      <input
                        type="text"
                        required
                        value={bookForm.roll_or_emp_id}
                        onChange={(e) => setBookForm({ ...bookForm, roll_or_emp_id: e.target.value })}
                      />
                    </label>
                  </div>
                  <div className="row-2">
                    <label>
                      <span>Email *</span>
                      <input
                        type="email"
                        required
                        value={bookForm.email}
                        onChange={(e) => setBookForm({ ...bookForm, email: e.target.value })}
                      />
                    </label>
                    <label>
                      <span>Mobile *</span>
                      <input
                        type="tel"
                        required
                        value={bookForm.mobile}
                        onChange={(e) => setBookForm({ ...bookForm, mobile: e.target.value })}
                      />
                    </label>
                  </div>
                  <label>
                    <span>Purpose / Prototype Details *</span>
                    <textarea
                      rows={2}
                      required
                      placeholder="Describe material, file type, or lab objective..."
                      value={bookForm.purpose}
                      onChange={(e) => setBookForm({ ...bookForm, purpose: e.target.value })}
                    />
                  </label>
                  <button type="submit" className="btn-primary btn-full" disabled={bookBusy}>
                    {bookBusy ? <Loader2 size={16} className="spin" /> : <Wrench size={16} />}
                    <span>{bookBusy ? 'Submitting...' : 'Request Equipment Slot'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* C. SAFE DEMO PORTAL LOGIN (NO CREDENTIAL STORAGE) */}
      {activeModal === 'login' && (
        <div className="il-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="il-modal il-modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="il-modal-head">
              <div>
                <span className="modal-eyebrow">DEMO PORTAL SIGN IN</span>
                <h3>IDEA Lab Member Login</h3>
              </div>
              <button type="button" className="modal-x" onClick={() => setActiveModal(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="il-modal-body">
              <div className="safe-notice">
                <ShieldCheck size={18} />
                <span>
                  Phishing-awareness demo: this sign-in screen clears inputs locally and{' '}
                  <strong>never stores or transmits passwords</strong>.
                </span>
              </div>
              {demoSignedInNotice ? (
                <div className="modal-success-box">
                  <Lock size={36} />
                  <h4>Inputs Cleared Safely</h4>
                  <p>No credentials were sent to Supabase. Use Register or Book Equipment to test database writes.</p>
                  <div className="demo-btns">
                    <button type="button" className="btn-primary" onClick={() => openModal('register')}>
                      Open Registration
                    </button>
                    <button type="button" className="btn-navy-outline" onClick={() => setActiveModal(null)}>
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleDemoLoginSubmit} className="il-form">
                  <label>
                    <span>Roll No / Faculty ID</span>
                    <input
                      type="text"
                      placeholder="e.g., DEMO-2025"
                      value={loginUser}
                      onChange={(e) => setLoginUser(e.target.value)}
                    />
                  </label>
                  <label>
                    <span>Password</span>
                    <input
                      type="password"
                      placeholder="Not stored or transmitted"
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                    />
                  </label>
                  <button type="submit" className="btn-primary btn-full">
                    <LogIn size={16} /> Preview Safe Demo Sign-In
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* D. WORKSHOP CALENDAR MODAL */}
      {activeModal === 'calendar' && (
        <div className="il-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="il-modal" onClick={(e) => e.stopPropagation()}>
            <div className="il-modal-head">
              <div>
                <span className="modal-eyebrow">RESOURCES</span>
                <h3>Workshop Calendar</h3>
              </div>
              <button type="button" className="modal-x" onClick={() => setActiveModal(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="il-modal-body">
              <div className="calendar-list">
                {workshops.map((ws) => (
                  <div key={ws.code} className="cal-row">
                    <FileText size={18} className="cal-ico" />
                    <div className="cal-info">
                      <strong>{ws.title}</strong>
                      <span>
                        {ws.date_label} · {ws.track} · {ws.seats} seats
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn-primary btn-sm"
                      onClick={() => openModal('register', { workshop_choice: ws.title })}
                    >
                      Register
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOASTS */}
      {toasts.length > 0 && (
        <div className="il-toasts" aria-live="polite">
          {toasts.map((t) => (
            <div key={t.id} className={`il-toast is-${t.type}`}>
              {t.msg}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
