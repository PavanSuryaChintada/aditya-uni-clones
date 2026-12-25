import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FileText,
  Flame,
  Flag,
  HelpCircle,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Trophy,
  Upload,
  Users,
  X,
  Zap,
} from 'lucide-react'
import { supabase, uploadAgkcFile } from './lib/supabase'
import { AgkcSealEmblem, AitamLogo, MiniKartArt, TealSwoosh } from './components/AgkcMarks'

const FALLBACK_TIMELINE = [
  { id: 't1', sno: 1, event_name: 'Registration Closing Date', event_date_label: '05th - January - 2025' },
  { id: 't2', sno: 2, event_name: 'Virtuals', event_date_label: '01st - February - 2025' },
  { id: 't3', sno: 3, event_name: 'Release of Check-List', event_date_label: '05th - February - 2025' },
  { id: 't4', sno: 4, event_name: 'Accomodation Confirmation', event_date_label: '15th - February - 2025' },
  { id: 't5', sno: 5, event_name: 'Dynamic Round Starts', event_date_label: '04th - March - 2025' },
  { id: 't6', sno: 6, event_name: 'Dynamic Round Ends', event_date_label: '07th - March - 2025' },
]

const FALLBACK_FAQS = [
  {
    id: 'f1',
    faq_key: 'f1',
    question: 'How do I register for the Championship?',
    answer:
      'Registration can be done online through our website. Visit the Registration page and follow the instructions to complete the registration process. A registration fee of ₹20,000/- must be paid to confirm your participation.',
  },
  {
    id: 'f2',
    faq_key: 'f2',
    question: 'What is the schedule for the Championship?',
    answer:
      'Registration closes on 05th January 2025, Virtuals on 01st February 2025, Check-List release on 05th February 2025, and Dynamic Rounds take place on campus from 04th to 07th March 2025.',
  },
  {
    id: 'f3',
    faq_key: 'f3',
    question: 'Do we have an accommodation Facility on the Campus?',
    answer:
      'Yes! AITAM provides safe on-campus hostel accommodation and dining for outstation teams. Confirmation closes on 15th February 2025 — enable the Accommodation toggle while registering.',
  },
]

const FALLBACK_EVENTS = [
  {
    id: 'e1',
    event_code: 'TI-01',
    title: 'Technical Inspection & Brake Test',
    round_type: 'Static / Safety',
    points: 100,
    summary: 'Mandatory chassis, kill-switch, firewall, ergonomics, and dynamic brake lock verification.',
  },
  {
    id: 'e2',
    event_code: 'DR-02',
    title: 'Acceleration & Skidpad',
    round_type: 'Dynamic',
    points: 150,
    summary: '75-meter straight-line launch speed test followed by lateral grip figure-8 skidpad.',
  },
  {
    id: 'e3',
    event_code: 'DR-03',
    title: 'Autocross Time Trial',
    round_type: 'Dynamic',
    points: 200,
    summary: 'Single-kart timed sprint through chicanes, hairpins, and technical slaloms.',
  },
  {
    id: 'e4',
    event_code: 'DR-04',
    title: 'Endurance & Fuel/Battery Efficiency',
    round_type: 'Dynamic · Finale',
    points: 400,
    summary: 'Wheel-to-wheel endurance laps testing reliability, thermal management, and driver consistency.',
  },
]

const GALLERY_ITEMS = [
  {
    id: 'g1',
    src: '/images/gallery-1.jpg',
    title: 'Spartans 4.0 On Track',
    caption: 'High-speed qualifying run during AGKC Season 1 at AITAM Tekkali.',
  },
  {
    id: 'g2',
    src: '/images/gallery-2.jpg',
    title: 'Grand Opening Ceremony',
    caption: 'Balloon launch and dignitary welcome at the AGKC Season 1 arena.',
  },
  {
    id: 'g3',
    src: '/images/gallery-3.jpg',
    title: 'Checkered Flag Wave-Off',
    caption: 'Official flag-off marking the start of the Season 1 endurance finale.',
  },
  {
    id: 'g4',
    src: '/images/hero-track.jpg',
    title: 'Main Straightaway Battle',
    caption: 'Spectator-lined straightaway sprint with competing student karts.',
  },
  {
    id: 'g5',
    src: '/images/about-kart.jpg',
    title: 'Corner Entry Precision',
    caption: 'Driver attacking the apex past the cheering crowd at AITAM campus.',
  },
]

const ADDON_OPTIONS = [
  'Pit Tent',
  'Tool Table',
  'Welding Access',
  'EV Charging',
  'Transponder Mount',
  'Fuel Drums',
]

const TSHIRT_SIZES = ['S', 'M', 'L', 'XL', 'XXL']

const INITIAL_REG = {
  category: 'Combustion',
  team_name: '',
  kart_number: '',
  college_name: '',
  city: '',
  state: 'Andhra Pradesh',
  captain_name: '',
  captain_email: '',
  captain_mobile: '',
  driver_name: '',
  driver_license_no: '',
  faculty_advisor: '',
  advisor_mobile: '',
  team_size: 12,
  powertrain_spec: '',
  tshirt_size: 'L',
  payment_ref: '',
  arrival_date: '2025-03-03',
  arrival_time: '10:00',
  addons_needed: ['Pit Tent'],
  experience_rating: 6,
  livery_color: '#1AB69D',
  social_url: '',
  accommodation_needed: true,
  pit_power_needed: true,
  whatsapp_updates: true,
  notes: '',
  rules_accepted: true,
}

const INITIAL_INQUIRY = {
  full_name: '',
  email: '',
  mobile: '',
  college_name: '',
  topic: 'Registration & Fee',
  urgency: 3,
  message: '',
}

function renderFormattedFaqAnswer(text) {
  const parts = text.split(/(₹20,000\/-)/g)
  return parts.map((part, idx) =>
    part === '₹20,000/-' ? (
      <strong key={idx} className="faq-fee-highlight">
        {part}
      </strong>
    ) : (
      part
    ),
  )
}

export default function App() {
  const [timeline, setTimeline] = useState(FALLBACK_TIMELINE)
  const [faqs, setFaqs] = useState(FALLBACK_FAQS)
  const [events, setEvents] = useState(FALLBACK_EVENTS)
  const [openFaqId, setOpenFaqId] = useState('f1')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [dbConnected, setDbConnected] = useState(false)

  // Gallery carousel
  const [galleryOffset, setGalleryOffset] = useState(0)
  const [lightboxItem, setLightboxItem] = useState(null)
  const totalDots = 16

  // Registration modal
  const [regModalOpen, setRegModalOpen] = useState(false)
  const [regForm, setRegForm] = useState(INITIAL_REG)
  const [designFile, setDesignFile] = useState(null)
  const [receiptFile, setReceiptFile] = useState(null)
  const [idDocFile, setIdDocFile] = useState(null)
  const [regSubmitting, setRegSubmitting] = useState(false)
  const [regResult, setRegResult] = useState(null)
  const [regError, setRegError] = useState('')

  // Contact inquiry form
  const [inquiryForm, setInquiryForm] = useState(INITIAL_INQUIRY)
  const [inquirySubmitting, setInquirySubmitting] = useState(false)
  const [inquiryRef, setInquiryRef] = useState('')

  // Newsletter form
  const [newsEmail, setNewsEmail] = useState('')
  const [newsName, setNewsName] = useState('')
  const [newsInterest, setNewsInterest] = useState('Both')
  const [newsSubmitting, setNewsSubmitting] = useState(false)
  const [newsDone, setNewsDone] = useState(false)

  // Toast notifications
  const [toasts, setToasts] = useState([])
  const toastTimerRef = useRef({})

  const pushToast = (type, message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev.slice(-3), { id, type, message }])
    toastTimerRef.current[id] = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
      delete toastTimerRef.current[id]
    }, 4500)
  }

  useEffect(() => {
    let cancelled = false
    async function loadCatalog() {
      try {
        const [tRes, fRes, eRes] = await Promise.all([
          supabase.from('agkc_timeline').select('*').order('sort_order', { ascending: true }),
          supabase.from('agkc_faqs').select('*').order('sort_order', { ascending: true }),
          supabase.from('agkc_events').select('*').order('sort_order', { ascending: true }),
        ])
        if (cancelled) return
        if (tRes.data?.length) setTimeline(tRes.data)
        if (fRes.data?.length) {
          setFaqs(fRes.data)
          setOpenFaqId(fRes.data[0].id || fRes.data[0].faq_key)
        }
        if (eRes.data?.length) setEvents(eRes.data)
        if (!tRes.error && !fRes.error && !eRes.error) setDbConnected(true)
      } catch {
        // Keep exact fallback copy if offline
      }
    }
    loadCatalog()
    return () => {
      cancelled = true
      Object.values(toastTimerRef.current).forEach(clearTimeout)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 280)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!regModalOpen && !lightboxItem) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setRegModalOpen(false)
        setLightboxItem(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [regModalOpen, lightboxItem])

  const visibleGallery = useMemo(() => {
    return [0, 1, 2].map((i) => GALLERY_ITEMS[(galleryOffset + i) % GALLERY_ITEMS.length])
  }, [galleryOffset])

  const openRegistration = (category = 'Combustion') => {
    setRegForm((prev) => ({ ...prev, category }))
    setRegResult(null)
    setRegError('')
    setRegModalOpen(true)
  }

  const toggleAddon = (addon) => {
    setRegForm((prev) => ({
      ...prev,
      addons_needed: prev.addons_needed.includes(addon)
        ? prev.addons_needed.filter((item) => item !== addon)
        : [...prev.addons_needed, addon],
    }))
  }

  const handleRegSubmit = async (e) => {
    e.preventDefault()
    setRegError('')
    if (!regForm.rules_accepted) {
      setRegError('Please accept the AGKC Rule Book and registration fee declaration.')
      return
    }
    setRegSubmitting(true)
    try {
      const [designUp, receiptUp, idUp] = await Promise.all([
        designFile ? uploadAgkcFile(designFile, 'design-reports') : Promise.resolve({}),
        receiptFile ? uploadAgkcFile(receiptFile, 'payment-receipts') : Promise.resolve({}),
        idDocFile ? uploadAgkcFile(idDocFile, 'id-docs') : Promise.resolve({}),
      ])

      const payload = {
        category: regForm.category,
        team_name: regForm.team_name.trim(),
        kart_number: regForm.kart_number.trim() || null,
        college_name: regForm.college_name.trim(),
        city: regForm.city.trim(),
        state: regForm.state.trim(),
        captain_name: regForm.captain_name.trim(),
        captain_email: regForm.captain_email.trim(),
        captain_mobile: regForm.captain_mobile.trim(),
        driver_name: regForm.driver_name.trim(),
        driver_license_no: regForm.driver_license_no.trim() || null,
        faculty_advisor: regForm.faculty_advisor.trim() || null,
        advisor_mobile: regForm.advisor_mobile.trim() || null,
        team_size: Number(regForm.team_size) || 12,
        powertrain_spec: regForm.powertrain_spec.trim() || null,
        tshirt_size: regForm.tshirt_size,
        registration_fee: 20000,
        payment_ref: regForm.payment_ref.trim() || null,
        arrival_date: regForm.arrival_date || null,
        arrival_time: regForm.arrival_time || null,
        addons_needed: regForm.addons_needed,
        experience_rating: Number(regForm.experience_rating) || 6,
        livery_color: regForm.livery_color,
        social_url: regForm.social_url.trim() || null,
        accommodation_needed: regForm.accommodation_needed,
        pit_power_needed: regForm.pit_power_needed,
        whatsapp_updates: regForm.whatsapp_updates,
        notes: regForm.notes.trim() || null,
        design_report_url: designUp.url || null,
        design_report_name: designUp.name || null,
        design_report_size_bytes: designUp.size || null,
        receipt_url: receiptUp.url || null,
        receipt_name: receiptUp.name || null,
        id_doc_url: idUp.url || null,
        id_doc_name: idUp.name || null,
        rules_accepted: regForm.rules_accepted,
      }

      const generatedRef = `AGKC-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const { error } = await supabase
        .from('agkc_registrations')
        .insert({ ...payload, reg_ref: generatedRef })

      if (error) throw error

      setRegResult({ ref: generatedRef, team: payload.team_name, category: payload.category })
      setRegForm(INITIAL_REG)
      setDesignFile(null)
      setReceiptFile(null)
      setIdDocFile(null)
      pushToast('success', `Registration saved! Ref: ${generatedRef}`)
    } catch (err) {
      const msg = err?.message || 'Unable to submit registration right now. Please retry.'
      setRegError(msg)
      pushToast('error', msg)
    } finally {
      setRegSubmitting(false)
    }
  }

  const handleInquirySubmit = async (e) => {
    e.preventDefault()
    setInquirySubmitting(true)
    try {
      const ticketRef = `AGKQ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const { error } = await supabase.from('agkc_inquiries').insert({
        ticket_ref: ticketRef,
        full_name: inquiryForm.full_name.trim(),
        email: inquiryForm.email.trim(),
        mobile: inquiryForm.mobile.trim() || null,
        college_name: inquiryForm.college_name.trim() || null,
        topic: inquiryForm.topic,
        urgency: Number(inquiryForm.urgency) || 3,
        message: inquiryForm.message.trim(),
      })
      if (error) throw error
      setInquiryRef(ticketRef)
      setInquiryForm(INITIAL_INQUIRY)
      pushToast('success', `Inquiry submitted (${ticketRef}). Our coordinators will respond soon.`)
    } catch (err) {
      pushToast('error', err?.message || 'Failed to submit inquiry.')
    } finally {
      setInquirySubmitting(false)
    }
  }

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault()
    if (!newsEmail.trim()) return
    setNewsSubmitting(true)
    try {
      const { error } = await supabase.from('agkc_newsletter').insert({
        email: newsEmail.trim().toLowerCase(),
        full_name: newsName.trim() || null,
        category_interest: newsInterest,
      })
      if (error) {
        if (error.code === '23505') {
          pushToast('success', 'You are already subscribed to AGKC Season 2 updates!')
          setNewsDone(true)
        } else {
          throw error
        }
      } else {
        setNewsDone(true)
        pushToast('success', 'Subscribed to AGKC Season 2 race alerts!')
      }
      setNewsEmail('')
      setNewsName('')
    } catch (err) {
      pushToast('error', err?.message || 'Subscription failed.')
    } finally {
      setNewsSubmitting(false)
    }
  }

  const activeDotIndex = galleryOffset % totalDots

  const scrollToSection = (id) => {
    setMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="agkc-page">
      {/* 1. TOP DARK ANNOUNCEMENT BAR */}
      <div className="agkc-topbar">
        <div className="agkc-container topbar-inner">
          <div className="topbar-left">
            <span>The battle for the championship begins</span>
            <button type="button" className="topbar-hurry" onClick={() => openRegistration('Combustion')}>
              Hurry up!
            </button>
            <span className="new-burst" aria-label="New">
              NEW
            </span>
          </div>
          <div className="topbar-right">
            <button type="button" className="topbar-item" onClick={() => scrollToSection('contact')}>
              Quick Contact
            </button>
            <span className="topbar-sep" />
            <a href="tel:9014364243" className="topbar-item">
              <Phone size={13} className="topbar-icon" />
              <span>Call: 9014364243</span>
            </a>
            <span className="topbar-sep" />
            <a href="tel:8688219725" className="topbar-item">
              <Phone size={13} className="topbar-icon" />
              <span>Call: 8688219725</span>
            </a>
            <span className="topbar-sep" />
            <div className="topbar-socials" aria-label="Social media">
              <a href="https://agkc.adityatekkali.edu.in" target="_blank" rel="noreferrer" aria-label="Facebook">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a href="https://agkc.adityatekkali.edu.in" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a href="https://agkc.adityatekkali.edu.in" target="_blank" rel="noreferrer" aria-label="Twitter">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                </svg>
              </a>
              <a href="https://agkc.adityatekkali.edu.in" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 2. STICKY WHITE HEADER */}
      <header className="agkc-header">
        <div className="agkc-container header-inner">
          <a href="#home" className="brand-link" onClick={() => setMobileMenuOpen(false)}>
            <AitamLogo />
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#rulebook">Rule Book</a>
            <a href="#gallery">Gallery</a>
            <a href="#faq">Faq</a>
            <a href="#events">Events</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="header-actions">
            <button type="button" className="btn-teal header-cta" onClick={() => openRegistration('Combustion')}>
              <span>Registration</span>
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-nav">
            {['home', 'about', 'rulebook', 'gallery', 'faq', 'events', 'contact'].map((sec) => (
              <button key={sec} type="button" onClick={() => scrollToSection(sec)}>
                {sec === 'rulebook' ? 'Rule Book' : sec === 'faq' ? 'Faq' : sec.charAt(0).toUpperCase() + sec.slice(1)}
              </button>
            ))}
            <button
              type="button"
              className="btn-teal mobile-cta"
              onClick={() => {
                setMobileMenuOpen(false)
                openRegistration('Combustion')
              }}
            >
              <span>Registration</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </header>

      <main>
        {/* 3. HERO SECTION */}
        <section id="home" className="agkc-hero">
          <div className="agkc-container hero-grid">
            <div className="hero-left">
              <div className="hero-top-kart">
                <MiniKartArt />
              </div>
              <h1 className="hero-title">
                AITAM&apos;S Go Karting Championship Season 2
              </h1>
              <p className="hero-date">4th to 7th March, 2025</p>
              <p className="hero-subtitle">The battle for the championship begins</p>
              <div className="hero-cta-row">
                <button type="button" className="btn-teal hero-btn" onClick={() => openRegistration('Combustion')}>
                  <span>Register Now</span>
                  <ArrowRight size={16} />
                </button>
                <div className="hero-bottom-kart">
                  <MiniKartArt flipped />
                </div>
              </div>
            </div>

            <div className="hero-right">
              <div className="hero-bg-blob" aria-hidden="true" />
              <div className="dot-grid dot-teal hero-dots" aria-hidden="true" />
              <div className="dashed-ring hero-ring" aria-hidden="true" />
              <div className="hero-photo-frame">
                <img
                  src="/images/hero-track.jpg"
                  alt="Go-kart racing battle on AITAM Tekkali track"
                  className="hero-photo"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. ABOUT / WELCOME SECTION */}
        <section id="about" className="agkc-about">
          <div className="agkc-container about-grid">
            <div className="about-visual">
              <div className="dot-grid dot-teal about-dots-top" aria-hidden="true" />
              <div className="dot-grid dot-pink about-dots-bottom" aria-hidden="true" />
              <div className="about-circle-accent" aria-hidden="true" />
              <div className="about-photo-frame">
                <img
                  src="/images/about-kart.jpg"
                  alt="Student go-kart driver racing during AITAM AGKC"
                  className="about-photo"
                />
              </div>
              <div className="podium-badges" aria-label="1st, 2nd, 3rd place podium">
                <span className="podium-badge badge-1">1</span>
                <span className="podium-badge badge-2">2</span>
                <span className="podium-badge badge-3">3</span>
              </div>
            </div>

            <div className="about-content">
              <p className="eyebrow">WELCOME TO</p>
              <h2 className="section-heading">
                AITAM&apos;S Go Karting Championship Season 2
              </h2>
              <TealSwoosh />
              <p className="about-copy">
                Welcome to the thrilling realm of Go-Karting, a sport where velocity meets precision,
                and champions are forged through intense competition. The Aditya Institute of
                Technology and Management (AITAM) in Tekkali proudly presents its annual Go-Karting
                Championship, Season-II. This event continues to symbolize excitement, passion, and
                an unwavering dedication to perfection. Nestled in the serene backdrop of AITAM, we
                are your gateway to an adrenaline-fueled adventure.
              </p>
              <p className="categories-label">REGISTER NOW ON TWO CATEGORIES:</p>
              <div className="category-btn-row">
                <button
                  type="button"
                  className="btn-teal cat-btn"
                  onClick={() => openRegistration('Combustion')}
                >
                  <span>Combustion</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="btn-teal cat-btn"
                  onClick={() => openRegistration('Electric')}
                >
                  <span>Electric</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. TIME LINE SECTION */}
        <section id="timeline" className="agkc-timeline">
          <div className="agkc-container timeline-inner">
            <div className="center-heading-wrap">
              <h2 className="timeline-heading">Time Line</h2>
              <TealSwoosh />
            </div>

            <div className="timeline-table-shell">
              <div className="dot-grid dot-teal timeline-dots" aria-hidden="true" />
              <div className="dashed-ring timeline-ring" aria-hidden="true" />
              <div className="timeline-scroll">
                <table className="timeline-table">
                  <thead>
                    <tr>
                      <th className="col-sno">SNO</th>
                      <th>Event</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {timeline.map((row) => (
                      <tr key={row.id || row.sno}>
                        <td className="col-sno">{row.sno}</td>
                        <td>{row.event_name}</td>
                        <td>{row.event_date_label}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 6. EVENTS & RULE BOOK SECTION */}
        <section id="events" className="agkc-events">
          <span id="rulebook" className="anchor-offset" />
          <div className="agkc-container">
            <div className="events-header-row">
              <div>
                <p className="eyebrow">RULE BOOK &amp; ROUNDS</p>
                <h2 className="section-heading">Championship Events</h2>
                <TealSwoosh />
              </div>
              <div className="rulebook-pill-card">
                <div className="rulebook-pill-info">
                  <ShieldCheck size={20} />
                  <div>
                    <strong>AGKC Season 2 Rule Book</strong>
                    <span>Combustion &amp; Electric · Fee ₹20,000/- per team</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn-teal btn-sm"
                  onClick={() => openRegistration('Combustion')}
                >
                  <span>Register Team</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            <div className="events-grid">
              {events.map((ev) => (
                <article key={ev.id || ev.event_code} className="event-card">
                  <div className="event-card-top">
                    <span className="event-code">{ev.event_code}</span>
                    <span className="event-points">
                      <Trophy size={13} />
                      {ev.points} pts
                    </span>
                  </div>
                  <p className="event-round-type">{ev.round_type}</p>
                  <h3 className="event-title">{ev.title}</h3>
                  <p className="event-summary">{ev.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. GALLERY SECTION */}
        <section id="gallery" className="agkc-gallery">
          <div className="dot-grid dot-pink gallery-dots-right" aria-hidden="true" />
          <div className="agkc-container gallery-inner">
            <div className="center-heading-wrap">
              <p className="eyebrow">GALLERY</p>
              <h2 className="section-heading gallery-heading">
                AGKC SEASON 1<br />Highlights
              </h2>
              <TealSwoosh />
            </div>

            <div className="gallery-grid">
              {visibleGallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="gallery-card"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`View ${item.title}`}
                >
                  <img src={item.src} alt={item.title} />
                  <div className="gallery-overlay">
                    <strong>{item.title}</strong>
                    <span>{item.caption}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="gallery-dots" role="tablist" aria-label="Gallery slides">
              {Array.from({ length: totalDots }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={activeDotIndex === idx}
                  aria-label={`Slide ${idx + 1}`}
                  className={`gallery-dot ${activeDotIndex === idx ? 'is-active' : ''}`}
                  onClick={() => setGalleryOffset(idx % GALLERY_ITEMS.length)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 8. FAQ SECTION */}
        <section id="faq" className="agkc-faq">
          <div className="agkc-container faq-grid">
            <div className="faq-left">
              <h2 className="section-heading">Frequently Asked Questions.</h2>
              <TealSwoosh />

              <div className="faq-list">
                {faqs.map((faq) => {
                  const itemId = faq.id || faq.faq_key
                  const isOpen = openFaqId === itemId
                  return (
                    <div key={itemId} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        className="faq-question"
                        onClick={() => setOpenFaqId(isOpen ? '' : itemId)}
                        aria-expanded={isOpen}
                      >
                        <span>{faq.question}</span>
                        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </button>
                      {isOpen && (
                        <div className="faq-answer">
                          <p>{renderFormattedFaqAnswer(faq.answer)}</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="faq-right">
              <div className="dot-grid dot-teal faq-dots" aria-hidden="true" />
              <div className="dashed-ring faq-ring" aria-hidden="true" />
              <AgkcSealEmblem />
            </div>
          </div>
        </section>

        {/* 9. QUICK CONTACT / INQUIRY SECTION */}
        <section id="contact" className="agkc-contact">
          <div className="agkc-container contact-grid">
            <div className="contact-info">
              <p className="eyebrow">QUICK CONTACT</p>
              <h2 className="section-heading">Have Questions About AGKC Season 2?</h2>
              <TealSwoosh />
              <p className="contact-copy">
                Reach out to the AITAM Tekkali Go-Karting organizing committee for technical rules,
                hostel accommodation, pit setup, or team registration verification.
              </p>

              <div className="contact-cards">
                <a href="tel:9014364243" className="contact-detail-card">
                  <Phone size={18} />
                  <div>
                    <strong>Event Coordinator 1</strong>
                    <span>+91 9014364243</span>
                  </div>
                </a>
                <a href="tel:8688219725" className="contact-detail-card">
                  <Phone size={18} />
                  <div>
                    <strong>Event Coordinator 2</strong>
                    <span>+91 8688219725</span>
                  </div>
                </a>
                <div className="contact-detail-card">
                  <MapPin size={18} />
                  <div>
                    <strong>Venue</strong>
                    <span>AITAM Campus, K. Kotturu, Tekkali, Srikakulam, AP 532201</span>
                  </div>
                </div>
                <div className="contact-detail-card">
                  <Calendar size={18} />
                  <div>
                    <strong>Dynamic Rounds</strong>
                    <span>04th – 07th March, 2025 · Registration Fee ₹20,000/-</span>
                  </div>
                </div>
              </div>

              <div className="db-status-note">
                <span className={`db-dot ${dbConnected ? 'is-live' : ''}`} />
                <span>
                  {dbConnected
                    ? 'Connected live to Supabase (agkc_* tables & agkc-uploads storage)'
                    : 'Supabase ready — submissions sync directly to agkc_* tables'}
                </span>
              </div>
            </div>

            <div className="contact-form-card">
              <h3>Send an Inquiry</h3>
              <p className="form-sub">Stored directly in our organizing desk database.</p>

              {inquiryRef && (
                <div className="inline-success">
                  <CheckCircle2 size={18} />
                  <div>
                    <strong>Inquiry received!</strong> Ticket Ref: <code>{inquiryRef}</code>
                  </div>
                </div>
              )}

              <form onSubmit={handleInquirySubmit} className="agkc-form">
                <div className="form-row-2">
                  <label>
                    <span>Full Name *</span>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={inquiryForm.full_name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, full_name: e.target.value })}
                    />
                  </label>
                  <label>
                    <span>Email Address *</span>
                    <input
                      type="email"
                      required
                      placeholder="team@college.edu.in"
                      value={inquiryForm.email}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                    />
                  </label>
                </div>

                <div className="form-row-2">
                  <label>
                    <span>Mobile Number</span>
                    <input
                      type="tel"
                      placeholder="10-digit mobile"
                      value={inquiryForm.mobile}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, mobile: e.target.value })}
                    />
                  </label>
                  <label>
                    <span>College / Institution</span>
                    <input
                      type="text"
                      placeholder="e.g., AITAM Tekkali"
                      value={inquiryForm.college_name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, college_name: e.target.value })}
                    />
                  </label>
                </div>

                <div className="form-row-2">
                  <label>
                    <span>Topic</span>
                    <select
                      value={inquiryForm.topic}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, topic: e.target.value })}
                    >
                      <option>Registration &amp; Fee</option>
                      <option>Rule Book &amp; Technical Inspection</option>
                      <option>Combustion Category</option>
                      <option>Electric Category</option>
                      <option>Accommodation &amp; Travel</option>
                      <option>Sponsorship &amp; Media</option>
                    </select>
                  </label>
                  <label>
                    <span>Urgency Level ({inquiryForm.urgency}/5)</span>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={inquiryForm.urgency}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, urgency: Number(e.target.value) })}
                    />
                  </label>
                </div>

                <label>
                  <span>Message *</span>
                  <textarea
                    rows={4}
                    required
                    placeholder="Ask about rulebook specs, payment confirmation, pit facilities, or accommodation..."
                    value={inquiryForm.message}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                  />
                </label>

                <button type="submit" className="btn-teal btn-full" disabled={inquirySubmitting}>
                  {inquirySubmitting ? (
                    <>
                      <Loader2 size={16} className="spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Inquiry</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* 10. FOOTER WITH NEWSLETTER */}
      <footer className="agkc-footer">
        <div className="agkc-container footer-grid">
          <div className="footer-brand">
            <div className="footer-logo-wrap">
              <AitamLogo />
            </div>
            <p className="footer-desc">
              AITAM&apos;s Go Karting Championship (AGKC) Season 2 — where student engineering teams
              battle across Combustion and Electric categories from 4th to 7th March, 2025.
            </p>
            <a
              href="https://agkc.adityatekkali.edu.in"
              target="_blank"
              rel="noreferrer"
              className="footer-official-link"
            >
              <span>Official Site: agkc.adityatekkali.edu.in</span>
              <ExternalLink size={13} />
            </a>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About Championship</a>
            <a href="#timeline">Time Line</a>
            <a href="#rulebook">Rule Book &amp; Events</a>
            <a href="#gallery">Season 1 Highlights</a>
            <a href="#faq">FAQs</a>
          </div>

          <div className="footer-links">
            <h4>Contact Desk</h4>
            <a href="tel:9014364243">
              <Phone size={13} /> 9014364243
            </a>
            <a href="tel:8688219725">
              <Phone size={13} /> 8688219725
            </a>
            <span className="footer-text-item">
              <MapPin size={13} /> Tekkali, Andhra Pradesh
            </span>
            <span className="footer-text-item">
              <Clock size={13} /> Fee: ₹20,000/- per team
            </span>
          </div>

          <div className="footer-newsletter">
            <h4>Race Alerts &amp; Updates</h4>
            <p>Get checklist releases, rulebook revisions, and paddock announcements.</p>
            {newsDone ? (
              <div className="news-success">
                <CheckCircle2 size={16} /> Subscribed to AGKC Season 2 updates!
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="news-form">
                <input
                  type="text"
                  placeholder="Your name (optional)"
                  value={newsName}
                  onChange={(e) => setNewsName(e.target.value)}
                />
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                />
                <div className="news-row">
                  <select
                    value={newsInterest}
                    onChange={(e) => setNewsInterest(e.target.value)}
                    aria-label="Category interest"
                  >
                    <option value="Both">Both Categories</option>
                    <option value="Combustion">Combustion</option>
                    <option value="Electric">Electric</option>
                  </select>
                  <button type="submit" className="btn-teal btn-sm" disabled={newsSubmitting}>
                    {newsSubmitting ? <Loader2 size={14} className="spin" /> : 'Subscribe'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <div className="agkc-container footer-bottom-inner">
            <span>© 2025 AITAM Tekkali · AGKC Season 2</span>
            <span>Demo replica on agkc.aitamtekkali.site</span>
          </div>
        </div>
      </footer>

      {/* 11. FULL REGISTRATION MODAL (ALL INPUT TYPES + SUPABASE STORAGE) */}
      {regModalOpen && (
        <div
          className="agkc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reg-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setRegModalOpen(false)
          }}
        >
          <div className="agkc-modal">
            <div className="agkc-modal-header">
              <div>
                <p className="modal-eyebrow">AGKC SEASON 2 · REGISTRATION FORM</p>
                <h2 id="reg-modal-title">Team Registration ({regForm.category})</h2>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setRegModalOpen(false)}
                aria-label="Close registration modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="agkc-modal-body">
              {regResult ? (
                <div className="reg-success-view">
                  <CheckCircle2 size={46} className="success-icon" />
                  <h3>Team Registered Successfully!</h3>
                  <p>
                    Your <strong>{regResult.category}</strong> entry for{' '}
                    <strong>{regResult.team}</strong> has been saved to the AGKC Supabase database.
                  </p>
                  <div className="reg-ref-box">
                    <span>Reference ID</span>
                    <strong>{regResult.ref}</strong>
                  </div>
                  <p className="reg-next-note">
                    Keep this reference ID handy for payment verification (₹20,000/-) and Virtuals
                    check-in on 01st February 2025.
                  </p>
                  <button
                    type="button"
                    className="btn-teal"
                    onClick={() => {
                      setRegResult(null)
                      setRegModalOpen(false)
                    }}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRegSubmit} className="reg-form">
                  <div className="fee-banner">
                    <Sparkles size={16} />
                    <span>
                      Official Registration Fee: <strong>₹20,000/-</strong> per team · Dynamic
                      Rounds: <strong>04th – 07th March, 2025</strong>
                    </span>
                  </div>

                  {regError && <div className="inline-error">{regError}</div>}

                  {/* Category Radio Cards */}
                  <div className="form-section-block">
                    <h4>
                      <Flag size={15} /> 1. Racing Category
                    </h4>
                    <div className="category-radio-grid">
                      {['Combustion', 'Electric'].map((cat) => (
                        <label
                          key={cat}
                          className={`category-radio-card ${regForm.category === cat ? 'is-selected' : ''}`}
                        >
                          <input
                            type="radio"
                            name="category"
                            value={cat}
                            checked={regForm.category === cat}
                            onChange={() => setRegForm({ ...regForm, category: cat })}
                          />
                          {cat === 'Combustion' ? <Flame size={18} /> : <Zap size={18} />}
                          <div>
                            <strong>{cat}</strong>
                            <span>{cat === 'Combustion' ? 'IC Engine Go-Kart' : 'EV Battery Powertrain'}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Team & Institution */}
                  <div className="form-section-block">
                    <h4>
                      <Users size={15} /> 2. Team &amp; Institution Details
                    </h4>
                    <div className="form-row-3">
                      <label>
                        <span>Team Name *</span>
                        <input
                          type="text"
                          required
                          placeholder="e.g., Spartans 4.0"
                          value={regForm.team_name}
                          onChange={(e) => setRegForm({ ...regForm, team_name: e.target.value })}
                        />
                      </label>
                      <label>
                        <span>Preferred Kart Number</span>
                        <input
                          type="text"
                          placeholder="e.g., 20"
                          value={regForm.kart_number}
                          onChange={(e) => setRegForm({ ...regForm, kart_number: e.target.value })}
                        />
                      </label>
                      <label>
                        <span>Team Size (5–30) *</span>
                        <input
                          type="number"
                          min="5"
                          max="30"
                          required
                          value={regForm.team_size}
                          onChange={(e) => setRegForm({ ...regForm, team_size: Number(e.target.value) })}
                        />
                      </label>
                    </div>

                    <div className="form-row-3">
                      <label>
                        <span>College / University *</span>
                        <input
                          type="text"
                          required
                          placeholder="Institution name"
                          value={regForm.college_name}
                          onChange={(e) => setRegForm({ ...regForm, college_name: e.target.value })}
                        />
                      </label>
                      <label>
                        <span>City *</span>
                        <input
                          type="text"
                          required
                          placeholder="e.g., Tekkali"
                          value={regForm.city}
                          onChange={(e) => setRegForm({ ...regForm, city: e.target.value })}
                        />
                      </label>
                      <label>
                        <span>State *</span>
                        <input
                          type="text"
                          required
                          value={regForm.state}
                          onChange={(e) => setRegForm({ ...regForm, state: e.target.value })}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Captain, Driver & Advisor */}
                  <div className="form-section-block">
                    <h4>
                      <Mail size={15} /> 3. Captain, Driver &amp; Faculty Advisor
                    </h4>
                    <div className="form-row-3">
                      <label>
                        <span>Team Captain Name *</span>
                        <input
                          type="text"
                          required
                          placeholder="Full name"
                          value={regForm.captain_name}
                          onChange={(e) => setRegForm({ ...regForm, captain_name: e.target.value })}
                        />
                      </label>
                      <label>
                        <span>Captain Email *</span>
                        <input
                          type="email"
                          required
                          placeholder="captain@college.edu.in"
                          value={regForm.captain_email}
                          onChange={(e) => setRegForm({ ...regForm, captain_email: e.target.value })}
                        />
                      </label>
                      <label>
                        <span>Captain Mobile *</span>
                        <input
                          type="tel"
                          required
                          placeholder="10-digit mobile"
                          value={regForm.captain_mobile}
                          onChange={(e) => setRegForm({ ...regForm, captain_mobile: e.target.value })}
                        />
                      </label>
                    </div>

                    <div className="form-row-2">
                      <label>
                        <span>Primary Driver Name *</span>
                        <input
                          type="text"
                          required
                          placeholder="Driver full name"
                          value={regForm.driver_name}
                          onChange={(e) => setRegForm({ ...regForm, driver_name: e.target.value })}
                        />
                      </label>
                      <label>
                        <span>Driver License No</span>
                        <input
                          type="text"
                          placeholder="Optional DL number"
                          value={regForm.driver_license_no}
                          onChange={(e) => setRegForm({ ...regForm, driver_license_no: e.target.value })}
                        />
                      </label>
                    </div>

                    <div className="form-row-2">
                      <label>
                        <span>Faculty Advisor Name</span>
                        <input
                          type="text"
                          placeholder="Prof. / Dr."
                          value={regForm.faculty_advisor}
                          onChange={(e) => setRegForm({ ...regForm, faculty_advisor: e.target.value })}
                        />
                      </label>
                      <label>
                        <span>Advisor Mobile</span>
                        <input
                          type="tel"
                          placeholder="10-digit mobile"
                          value={regForm.advisor_mobile}
                          onChange={(e) => setRegForm({ ...regForm, advisor_mobile: e.target.value })}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Kart Specs, Logistics & Preferences */}
                  <div className="form-section-block">
                    <h4>
                      <HelpCircle size={15} /> 4. Kart Specs, Payment &amp; Arrival Logistics
                    </h4>
                    <div className="form-row-2">
                      <label>
                        <span>Powertrain Specification</span>
                        <input
                          type="text"
                          placeholder={
                            regForm.category === 'Electric'
                              ? 'e.g., 48V 3kW BLDC + LiFePO4'
                              : 'e.g., 125cc 4-Stroke Honda'
                          }
                          value={regForm.powertrain_spec}
                          onChange={(e) => setRegForm({ ...regForm, powertrain_spec: e.target.value })}
                        />
                      </label>
                      <label>
                        <span>Payment Reference / UTR (₹20,000/-)</span>
                        <input
                          type="text"
                          placeholder="UTR / Transaction ID"
                          value={regForm.payment_ref}
                          onChange={(e) => setRegForm({ ...regForm, payment_ref: e.target.value })}
                        />
                      </label>
                    </div>

                    <div className="form-row-3">
                      <label>
                        <span>Expected Arrival Date</span>
                        <input
                          type="date"
                          value={regForm.arrival_date}
                          onChange={(e) => setRegForm({ ...regForm, arrival_date: e.target.value })}
                        />
                      </label>
                      <label>
                        <span>Expected Arrival Time</span>
                        <input
                          type="time"
                          value={regForm.arrival_time}
                          onChange={(e) => setRegForm({ ...regForm, arrival_time: e.target.value })}
                        />
                      </label>
                      <label>
                        <span>Team Social / Website URL</span>
                        <input
                          type="url"
                          placeholder="https://instagram.com/team..."
                          value={regForm.social_url}
                          onChange={(e) => setRegForm({ ...regForm, social_url: e.target.value })}
                        />
                      </label>
                    </div>

                    <div className="form-row-2">
                      <label>
                        <span>Racing Experience Rating ({regForm.experience_rating}/10)</span>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={regForm.experience_rating}
                          onChange={(e) =>
                            setRegForm({ ...regForm, experience_rating: Number(e.target.value) })
                          }
                        />
                      </label>
                      <label>
                        <span>Kart Livery Accent Color</span>
                        <div className="color-picker-row">
                          <input
                            type="color"
                            value={regForm.livery_color}
                            onChange={(e) => setRegForm({ ...regForm, livery_color: e.target.value })}
                          />
                          <span
                            className="color-swatch-label"
                            style={{ borderLeftColor: regForm.livery_color }}
                          >
                            {regForm.livery_color.toUpperCase()}
                          </span>
                        </div>
                      </label>
                    </div>

                    <div className="inline-group">
                      <span className="group-label">Captain T-Shirt Size</span>
                      <div className="pill-radio-row">
                        {TSHIRT_SIZES.map((sz) => (
                          <label
                            key={sz}
                            className={`pill-radio ${regForm.tshirt_size === sz ? 'is-selected' : ''}`}
                          >
                            <input
                              type="radio"
                              name="tshirt_size"
                              value={sz}
                              checked={regForm.tshirt_size === sz}
                              onChange={() => setRegForm({ ...regForm, tshirt_size: sz })}
                            />
                            {sz}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="inline-group">
                      <span className="group-label">Pit Add-ons Needed</span>
                      <div className="addon-grid">
                        {ADDON_OPTIONS.map((addon) => (
                          <label
                            key={addon}
                            className={`addon-check ${regForm.addons_needed.includes(addon) ? 'is-selected' : ''}`}
                          >
                            <input
                              type="checkbox"
                              checked={regForm.addons_needed.includes(addon)}
                              onChange={() => toggleAddon(addon)}
                            />
                            <span>{addon}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="toggle-row">
                      <label className="toggle-item">
                        <input
                          type="checkbox"
                          checked={regForm.accommodation_needed}
                          onChange={(e) =>
                            setRegForm({ ...regForm, accommodation_needed: e.target.checked })
                          }
                        />
                        <span>Campus Accommodation</span>
                      </label>
                      <label className="toggle-item">
                        <input
                          type="checkbox"
                          checked={regForm.pit_power_needed}
                          onChange={(e) =>
                            setRegForm({ ...regForm, pit_power_needed: e.target.checked })
                          }
                        />
                        <span>Pit 230V Power Supply</span>
                      </label>
                      <label className="toggle-item">
                        <input
                          type="checkbox"
                          checked={regForm.whatsapp_updates}
                          onChange={(e) =>
                            setRegForm({ ...regForm, whatsapp_updates: e.target.checked })
                          }
                        />
                        <span>WhatsApp Race Alerts</span>
                      </label>
                    </div>
                  </div>

                  {/* Uploads to Supabase Storage */}
                  <div className="form-section-block">
                    <h4>
                      <Upload size={15} /> 5. Documents Upload (Supabase Storage · max 5 MB each)
                    </h4>
                    <div className="upload-grid">
                      <label className="upload-box">
                        <FileText size={18} />
                        <strong>Design Report</strong>
                        <span>{designFile ? designFile.name : 'PDF / DOC / DOCX'}</span>
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx,image/*"
                          onChange={(e) => setDesignFile(e.target.files?.[0] || null)}
                        />
                      </label>
                      <label className="upload-box">
                        <Upload size={18} />
                        <strong>Payment Receipt</strong>
                        <span>{receiptFile ? receiptFile.name : 'JPG / PNG / PDF'}</span>
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          onChange={(e) => setReceiptFile(e.target.files?.[0] || null)}
                        />
                      </label>
                      <label className="upload-box">
                        <ShieldCheck size={18} />
                        <strong>Captain College ID</strong>
                        <span>{idDocFile ? idDocFile.name : 'JPG / PNG / PDF'}</span>
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          onChange={(e) => setIdDocFile(e.target.files?.[0] || null)}
                        />
                      </label>
                    </div>
                  </div>

                  <label>
                    <span>Additional Notes / Pit Requirements</span>
                    <textarea
                      rows={3}
                      placeholder="Any special shipping, trailer parking, or dietary requirements..."
                      value={regForm.notes}
                      onChange={(e) => setRegForm({ ...regForm, notes: e.target.value })}
                    />
                  </label>

                  <label className="consent-check">
                    <input
                      type="checkbox"
                      checked={regForm.rules_accepted}
                      onChange={(e) => setRegForm({ ...regForm, rules_accepted: e.target.checked })}
                    />
                    <span>
                      I confirm our team will adhere to the AGKC Season 2 Rule Book and understand
                      that this page is a phishing-awareness demo (use sample details only).
                    </span>
                  </label>

                  <div className="modal-actions">
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => setRegModalOpen(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn-teal" disabled={regSubmitting}>
                      {regSubmitting ? (
                        <>
                          <Loader2 size={16} className="spin" />
                          <span>Saving to Supabase...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Registration</span>
                          <ArrowRight size={16} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* GALLERY LIGHTBOX */}
      {lightboxItem && (
        <div
          className="agkc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
            >
              <X size={20} />
            </button>
            <img src={lightboxItem.src} alt={lightboxItem.title} />
            <div className="lightbox-caption">
              <h3>{lightboxItem.title}</h3>
              <p>{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* SCROLL TO TOP BUTTON (matches screenshots) */}
      {showScrollTop && (
        <button
          type="button"
          className="scroll-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
        >
          <ChevronUp size={20} />
        </button>
      )}

      {/* TOAST STACK */}
      {toasts.length > 0 && (
        <div className="agkc-toasts" aria-live="polite">
          {toasts.map((t) => (
            <div key={t.id} className={`agkc-toast is-${t.type}`}>
              {t.type === 'success' ? <CheckCircle2 size={16} /> : <HelpCircle size={16} />}
              <span>{t.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
