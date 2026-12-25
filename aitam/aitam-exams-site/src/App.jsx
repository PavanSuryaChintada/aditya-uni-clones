import { useEffect, useState } from 'react'
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react'
import { supabase } from './lib/supabase'

const FALLBACK_NOTIFICATIONS = [
  {
    code: 'NOT-1',
    title: 'B.Tech I Semester Reg & Supply (AR22) Notification Jan-2027.',
    category: 'B.Tech',
    published_label: 'Dec 2026',
    is_new: true,
  },
  {
    code: 'NOT-2',
    title: 'MBA I Semester Reg & Supply (AR25, AR22) Not. & Timetable Jan-2027',
    category: 'MBA',
    published_label: 'Dec 2026',
    is_new: true,
  },
  {
    code: 'NOT-3',
    title: 'I BBA I Sem Reg & Supply (AR25) Not. & Timetable Jan-2027',
    category: 'BBA',
    published_label: 'Dec 2026',
    is_new: true,
  },
]

const SAMPLE_PAPERS = [
  { code: 'AR23-CSE-101', title: 'Programming for Problem Solving (C)', sem: 'I Sem', year: '2025' },
  { code: 'AR23-MAT-102', title: 'Linear Algebra & Calculus', sem: 'I Sem', year: '2025' },
  { code: 'AR20-ECE-302', title: 'Digital Signal Processing', sem: 'V Sem', year: '2024' },
  { code: 'AR22-MBA-104', title: 'Managerial Economics', sem: 'I Sem', year: '2025' },
]

function formatClock(d) {
  const datePart = d.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
  const timePart = d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  })
  return `${datePart} at ${timePart}`
}

export default function App() {
  const [clock, setClock] = useState(() => formatClock(new Date()))
  const [notifications, setNotifications] = useState(FALLBACK_NOTIFICATIONS)
  const [menuOpen, setMenuOpen] = useState(false)
  // 'hall' | 'notifications' | 'results' | 'papers' | 'contact' | null
  const [modal, setModal] = useState(null)

  // Safe demo login fields inside Hall / Results modal (never stored!)
  const [demoRoll, setDemoRoll] = useState('')
  const [demoPass, setDemoPass] = useState('')
  const [demoCleared, setDemoCleared] = useState(false)

  // Exam request form (Supabase exams_requests)
  const [reqForm, setReqForm] = useState({
    request_type: 'Revaluation / Recounting',
    student_name: '',
    roll_number: '',
    email: '',
    mobile: '',
    regulation: 'AR23',
    semester: 'I Sem',
    subject_details: '',
  })
  const [rBusy, setRBusy] = useState(false)
  const [rRef, setRRef] = useState('')
  const [rErr, setRErr] = useState('')

  // Contact inquiry form (Supabase exams_inquiries)
  const [inq, setInq] = useState({ full_name: '', email: '', mobile: '', message: '' })
  const [iBusy, setIBusy] = useState(false)
  const [iRef, setIRef] = useState('')
  const [iErr, setIErr] = useState('')

  useEffect(() => {
    const id = setInterval(() => setClock(formatClock(new Date())), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    let cancelled = false
    supabase
      .from('exams_notifications')
      .select('*')
      .order('sort_order', { ascending: true })
      .then(({ data }) => {
        if (!cancelled && data?.length) setNotifications(data)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  const openModal = (m) => {
    setMenuOpen(false)
    setDemoCleared(false)
    setRRef('')
    setRErr('')
    setIRef('')
    setIErr('')
    setModal(m)
  }

  const handleSafeLookup = (e) => {
    e.preventDefault()
    setDemoRoll('')
    setDemoPass('')
    setDemoCleared(true)
  }

  const handleRequestSubmit = async (e) => {
    e.preventDefault()
    setRErr('')
    setRBusy(true)
    try {
      const ref = `EXR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const { error } = await supabase.from('exams_requests').insert({
        req_ref: ref,
        request_type: reqForm.request_type,
        student_name: reqForm.student_name.trim(),
        roll_number: reqForm.roll_number.trim(),
        email: reqForm.email.trim(),
        mobile: reqForm.mobile.trim() || null,
        regulation: reqForm.regulation,
        semester: reqForm.semester,
        subject_details: reqForm.subject_details.trim(),
      })
      if (error) throw error
      setRRef(ref)
      setReqForm({ ...reqForm, student_name: '', roll_number: '', email: '', mobile: '', subject_details: '' })
    } catch (err) {
      setRErr(err?.message || 'Run supabase/schema.sql in Supabase SQL Editor to enable writes.')
    } finally {
      setRBusy(false)
    }
  }

  const handleInquirySubmit = async (e) => {
    e.preventDefault()
    setIErr('')
    setIBusy(true)
    try {
      const ref = `EXQ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const { error } = await supabase.from('exams_inquiries').insert({
        ticket_ref: ref,
        full_name: inq.full_name.trim(),
        email: inq.email.trim(),
        mobile: inq.mobile.trim() || null,
        message: inq.message.trim(),
      })
      if (error) throw error
      setIRef(ref)
      setInq({ full_name: '', email: '', mobile: '', message: '' })
    } catch (err) {
      setIErr(err?.message || 'Run supabase/schema.sql in Supabase SQL Editor to enable writes.')
    } finally {
      setIBusy(false)
    }
  }

  const tickerText = notifications.map((n) => n.title)

  return (
    <div className="ex-page">
      {/* 1. EXACT DARK BOOTSTRAP NAVBAR */}
      <nav className="ex-navbar">
        <div className="ex-nav-inner">
          <a href="#top" className="ex-brand">
            AITAM Examinations
          </a>

          <div className="ex-nav-links">
            <button type="button" onClick={() => openModal('hall')}>Exam Hall Information</button>
            <button type="button" onClick={() => openModal('notifications')}>Latest Notifications</button>
            <button type="button" onClick={() => openModal('results')}>Result Announcements</button>
            <button type="button" onClick={() => openModal('papers')}>Old Question Papers</button>
            <button type="button" onClick={() => openModal('contact')}>Contact Us</button>
          </div>

          <span className="ex-clock">{clock}</span>

          <button
            type="button"
            className="ex-burger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <div className="ex-mobile-menu">
            <button type="button" onClick={() => openModal('hall')}>Exam Hall Information</button>
            <button type="button" onClick={() => openModal('notifications')}>Latest Notifications</button>
            <button type="button" onClick={() => openModal('results')}>Result Announcements</button>
            <button type="button" onClick={() => openModal('papers')}>Old Question Papers</button>
            <button type="button" onClick={() => openModal('contact')}>Contact Us</button>
          </div>
        )}
      </nav>

      {/* 2. MARQUEE NOTIFICATION BAR */}
      <div className="ex-ticker">
        <div className="ex-marquee">
          {[...tickerText, ...tickerText].map((text, idx) => (
            <span key={idx} className="ex-ticker-item">
              <span className="ex-new-badge">NEW</span>
              <span>{text}</span>
              <span className="ex-pipe">|</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. MAIN 5-CARD SERVICE PORTAL GRID */}
      <main id="top" className="ex-main">
        <div className="ex-container">
          <h1 className="ex-title">Welcome to Examination Online Service Portal</h1>

          <div className="ex-grid">
            <div className="ex-card card-blue">
              <h2>Examination Hall Information</h2>
              <button type="button" onClick={() => openModal('hall')}>Click Here</button>
            </div>

            <div className="ex-card card-green">
              <h2>Latest Exam Notifications</h2>
              <button type="button" onClick={() => openModal('notifications')}>Click Here</button>
            </div>

            <div className="ex-card card-red">
              <h2>Result Announcements</h2>
              <button type="button" onClick={() => openModal('results')}>Click Here</button>
            </div>

            <div className="ex-card card-teal">
              <h2>Old Question Papers</h2>
              <button type="button" onClick={() => openModal('papers')}>Click Here</button>
            </div>

            <div className="ex-card card-purple">
              <h2>Contact Information</h2>
              <button type="button" onClick={() => openModal('contact')}>Click Here</button>
            </div>
          </div>
        </div>
      </main>

      {/* 4. EXACT DARK FOOTER */}
      <footer className="ex-footer">
        <p>© 2026 AITAM Examinations. All rights reserved.</p>
        <p>Developed by Sri.K.V.Chandra Sekhar, Assistant Professor, Department of CSM</p>
      </footer>

      {/* ================= MODALS ================= */}

      {(modal === 'hall' || modal === 'results') && (
        <div className="ex-modal-backdrop" onClick={() => setModal(null)}>
          <div className="ex-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ex-modal-head">
              <h3>{modal === 'hall' ? 'Examination Hall Information' : 'Result Announcements & Service Request'}</h3>
              <button type="button" onClick={() => setModal(null)}><X size={18} /></button>
            </div>
            <div className="ex-modal-body">
              <div className="ex-safe-note">
                <ShieldCheck size={17} />
                <span>
                  Phishing-awareness demo: Roll No / Password sign-in inputs are cleared locally and{' '}
                  <strong>never sent or stored in Supabase</strong>.
                </span>
              </div>

              {demoCleared ? (
                <div className="ex-cleared">
                  <Lock size={30} />
                  <p>Inputs cleared safely. No credentials were transmitted.</p>
                </div>
              ) : (
                <form onSubmit={handleSafeLookup} className="ex-form ex-mb">
                  <div className="ex-r2">
                    <label><span>Hall Ticket / Roll No</span><input type="text" placeholder="e.g., DEMO-2026" value={demoRoll} onChange={(e) => setDemoRoll(e.target.value)} /></label>
                    <label><span>Password</span><input type="password" placeholder="Not stored" value={demoPass} onChange={(e) => setDemoPass(e.target.value)} /></label>
                  </div>
                  <button type="submit" className="ex-btn-dark">Preview Safe Demo Lookup</button>
                </form>
              )}

              <hr className="ex-hr" />
              <h4 className="ex-sub-h">Submit Exam Service Request (Supabase)</h4>
              {rRef ? (
                <div className="ex-ok"><CheckCircle2 size={20} /> Request saved! Ref: <strong>{rRef}</strong></div>
              ) : (
                <form onSubmit={handleRequestSubmit} className="ex-form">
                  {rErr && <div className="ex-err">{rErr}</div>}
                  <div className="ex-r2">
                    <label><span>Request Type</span><select value={reqForm.request_type} onChange={(e) => setReqForm({ ...reqForm, request_type: e.target.value })}><option>Revaluation / Recounting</option><option>Hall Seating Clarification</option><option>Memo / Transcript Copy</option><option>Supply Fee Verification</option></select></label>
                    <label><span>Student Name *</span><input type="text" required value={reqForm.student_name} onChange={(e) => setReqForm({ ...reqForm, student_name: e.target.value })} /></label>
                  </div>
                  <div className="ex-r2">
                    <label><span>Roll Number *</span><input type="text" required value={reqForm.roll_number} onChange={(e) => setReqForm({ ...reqForm, roll_number: e.target.value })} /></label>
                    <label><span>Email *</span><input type="email" required value={reqForm.email} onChange={(e) => setReqForm({ ...reqForm, email: e.target.value })} /></label>
                  </div>
                  <label><span>Subject / Details *</span><textarea rows={2} required value={reqForm.subject_details} onChange={(e) => setReqForm({ ...reqForm, subject_details: e.target.value })} /></label>
                  <button type="submit" className="ex-btn-blue" disabled={rBusy}>
                    {rBusy ? <Loader2 size={15} className="spin" /> : 'Submit Request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {modal === 'notifications' && (
        <div className="ex-modal-backdrop" onClick={() => setModal(null)}>
          <div className="ex-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ex-modal-head">
              <h3>Latest Exam Notifications</h3>
              <button type="button" onClick={() => setModal(null)}><X size={18} /></button>
            </div>
            <div className="ex-modal-body">
              <div className="ex-list">
                {notifications.map((n) => (
                  <div key={n.code} className="ex-list-row">
                    <FileText size={16} />
                    <div>
                      <strong>{n.title}</strong>
                      <span>{n.category} · {n.published_label}</span>
                    </div>
                  </div>
                ))}
              </div>
              <a href="https://exams.adityatekkali.edu.in" target="_blank" rel="noreferrer" className="ex-btn-blue">
                Open Official Portal <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}

      {modal === 'papers' && (
        <div className="ex-modal-backdrop" onClick={() => setModal(null)}>
          <div className="ex-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ex-modal-head">
              <h3>Old Question Papers</h3>
              <button type="button" onClick={() => setModal(null)}><X size={18} /></button>
            </div>
            <div className="ex-modal-body">
              <div className="ex-list">
                {SAMPLE_PAPERS.map((p) => (
                  <div key={p.code} className="ex-list-row">
                    <FileText size={16} />
                    <div>
                      <strong>{p.title}</strong>
                      <span>{p.code} · {p.sem} · {p.year}</span>
                    </div>
                  </div>
                ))}
              </div>
              <a href="https://exams.adityatekkali.edu.in" target="_blank" rel="noreferrer" className="ex-btn-blue">
                Browse Official Archive <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}

      {modal === 'contact' && (
        <div className="ex-modal-backdrop" onClick={() => setModal(null)}>
          <div className="ex-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ex-modal-head">
              <h3>Examination Cell Contact</h3>
              <button type="button" onClick={() => setModal(null)}><X size={18} /></button>
            </div>
            <div className="ex-modal-body">
              <div className="ex-meta">
                <p><MapPin size={15} /> Controller of Examinations, AITAM Tekkali, AP</p>
                <p><Phone size={15} /> +91 92466 57908</p>
                <p><Mail size={15} /> exams@adityatekkali.edu.in</p>
              </div>
              {iRef ? (
                <div className="ex-ok"><CheckCircle2 size={20} /> Inquiry saved! Ticket Ref: <strong>{iRef}</strong></div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="ex-form">
                  {iErr && <div className="ex-err">{iErr}</div>}
                  <div className="ex-r2">
                    <label><span>Full Name *</span><input type="text" required value={inq.full_name} onChange={(e) => setInq({ ...inq, full_name: e.target.value })} /></label>
                    <label><span>Email *</span><input type="email" required value={inq.email} onChange={(e) => setInq({ ...inq, email: e.target.value })} /></label>
                  </div>
                  <label><span>Mobile</span><input type="tel" value={inq.mobile} onChange={(e) => setInq({ ...inq, mobile: e.target.value })} /></label>
                  <label><span>Message *</span><textarea rows={3} required value={inq.message} onChange={(e) => setInq({ ...inq, message: e.target.value })} /></label>
                  <button type="submit" className="ex-btn-blue" disabled={iBusy}>
                    {iBusy ? <Loader2 size={15} className="spin" /> : 'Send Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
