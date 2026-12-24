import { useState, useEffect, useCallback, useMemo } from 'react'
import {
  Landmark,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
  X,
  Upload,
  Loader2,
  Search,
  Calendar,
  MapPin,
  Users,
  ShieldAlert,
  ExternalLink,
  Star,
  Send,
  Mail,
  ShieldCheck,
  ArrowRight,
  VolumeX,
  Volume2,
} from 'lucide-react'
import { supabase, uploadSablFile } from './lib/supabase'
import { HeroOrbitalCrest } from './components/SablCrest'

const FALLBACK_EVENTS = [
  { event_code: 'EVT-501', title: 'Colours 2027 Annual Fest', club_name: 'Student Cultural Council', department: 'University Wide', category: 'Cultural', event_date: '2027-02-14', venue: 'Open Air Theatre', expected_attendees: 3200, budget_inr: 450000, approval_stage: 'Approved' },
  { event_code: 'EVT-502', title: 'AI Builders Summit', club_name: 'Owl Code Club', department: 'CSE', category: 'Technical', event_date: '2027-01-22', venue: 'Main Auditorium', expected_attendees: 650, budget_inr: 85000, approval_stage: 'Dean Review' },
  { event_code: 'EVT-503', title: 'National Robotics Expo', club_name: 'RoboMakers Guild', department: 'ECE & Mech', category: 'Technical', event_date: '2027-01-29', venue: 'Innovation Arena', expected_attendees: 480, budget_inr: 120000, approval_stage: 'Approved' },
  { event_code: 'EVT-504', title: 'NSS Mega Blood & Health Camp', club_name: 'NSS Units 2 & 7', department: 'Campus Wellness', category: 'Social', event_date: '2027-01-12', venue: 'Health Pavilion', expected_attendees: 900, budget_inr: 42000, approval_stage: 'Approved' },
  { event_code: 'EVT-505', title: 'Startup Pitch Conclave', club_name: 'E-Cell Aditya', department: 'School of Business', category: 'Entrepreneurship', event_date: '2027-02-04', venue: 'Seminar Hall A', expected_attendees: 280, budget_inr: 60000, approval_stage: 'HOD Endorsed' },
  { event_code: 'EVT-506', title: 'Inter-Uni Athletics Meet', club_name: 'Sports Council', department: 'Physical Ed', category: 'Sports', event_date: '2027-02-20', venue: 'Olympic Grounds', expected_attendees: 1100, budget_inr: 175000, approval_stage: 'Faculty Review' },
]

const FALLBACK_CLUBS = [
  { slug: 'owl-code', name: 'Owl Code Club', department: 'CSE & IT', members_count: 420, events_hosted: 28, coordinator_name: 'Dr. K. V. Rao' },
  { slug: 'e-cell', name: 'E-Cell Aditya', department: 'School of Business', members_count: 260, events_hosted: 19, coordinator_name: 'Dr. R. Madhavi' },
  { slug: 'nss-units', name: 'NSS Units 2 & 7', department: 'University Wide', members_count: 680, events_hosted: 34, coordinator_name: 'Dr. G. Suresh' },
  { slug: 'robomakers', name: 'RoboMakers Guild', department: 'ECE & Mechanical', members_count: 195, events_hosted: 16, coordinator_name: 'Dr. A. Ramesh' },
]

const LOGISTICS_OPTS = ['PA & Microphones', 'Projector / LED Wall', 'Stage Lighting', 'Photography & Video', 'Refreshments', 'Security & Barricades']
const ROLES = ['Student', 'Faculty', 'HOD', 'Dean', 'Admin']
const WORKFLOW = [
  { n: '1', title: 'Student Proposal', sub: 'Submit event details & budget' },
  { n: '2', title: 'Faculty Review', sub: 'Initial feasibility check' },
  { n: '3', title: 'HOD Endorsement', sub: 'Department sign-off' },
  { n: '4', title: 'Dean Approval', sub: 'Budget & venue clearance' },
  { n: '5', title: 'Digital Sync', sub: 'Published to campus calendar' },
]

function toggle(arr, v) {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]
}

export default function App() {
  const [events, setEvents] = useState(FALLBACK_EVENTS)
  const [clubs, setClubs] = useState(FALLBACK_CLUBS)
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('All')
  const [muted, setMuted] = useState(true)

  const [loginModal, setLoginModal] = useState({ open: false, role: 'Student', id: '', pw: '', warned: false })
  const [toasts, setToasts] = useState([])

  // Event Proposal Form (Every HTML input type + dual uploads!)
  const [prop, setProp] = useState({
    event_title: '', club_name: 'Owl Code Club', department: 'CSE', category: 'Technical',
    organizer_name: '', organizer_email: '', organizer_mobile: '', venue_preference: 'Main Auditorium',
    start_date: '', end_date: '', start_time: '09:30', end_time: '16:30',
    expected_attendees: 200, estimated_budget: 35000, event_scope: 'Intra-University',
    priority_level: 'Standard', logistics_needed: ['PA & Microphones', 'Projector / LED Wall'],
    impact_score: 8, promo_url: '', poster_accent_color: '#0F2D59',
    budget_required: true, certificates_issued: true, press_coverage: false,
    agenda_summary: '', terms_accepted: true,
  })
  const [pdfFile, setPdfFile] = useState(null)
  const [posterFile, setPosterFile] = useState(null)
  const [propBusy, setPropBusy] = useState(false)
  const [propRef, setPropRef] = useState('')

  // Feedback & Newsletter
  const [fb, setFb] = useState({ is_anonymous: false, full_name: '', email: '', event_name: '', role_type: 'Student', rating: 5, nps_score: 9, liked_tags: ['Fast Approvals'], message: '' })
  const [fbFile, setFbFile] = useState(null)
  const [fbBusy, setFbBusy] = useState(false)
  const [nl, setNl] = useState({ full_name: '', email: '', frequency: 'Weekly', topics: ['Technical', 'Cultural'] })
  const [nlBusy, setNlBusy] = useState(false)

  const notify = useCallback((type, title, message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev, { id, type, title, message }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4500)
  }, [])

  useEffect(() => {
    let active = true
    Promise.all([
      supabase.from('sabl_events').select('*').order('sort_order'),
      supabase.from('sabl_clubs').select('*').order('sort_order'),
    ]).then(([ev, cl]) => {
      if (!active) return
      if (ev.data?.length) setEvents(ev.data)
      if (cl.data?.length) setClubs(cl.data)
    })
    return () => { active = false }
  }, [])

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      if (catFilter !== 'All' && e.category !== catFilter) return false
      if (!search.trim()) return true
      const q = search.toLowerCase()
      return e.title.toLowerCase().includes(q) || e.club_name.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q)
    })
  }, [events, search, catFilter])

  async function submitProposal(e) {
    e.preventDefault()
    if (!prop.event_title.trim() || !prop.organizer_name.trim() || !prop.organizer_email.trim() || !prop.start_date || !prop.agenda_summary.trim()) {
      notify('error', 'Missing Required Fields', 'Fill in title, organizer details, start date, and agenda.')
      return
    }
    setPropBusy(true)
    const ref = `CEM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      let pdfMeta = { url: null, name: null, size: null }
      let imgMeta = { url: null, name: null }
      if (pdfFile) pdfMeta = await uploadSablFile(pdfFile, 'proposals')
      if (posterFile) imgMeta = await uploadSablFile(posterFile, 'posters')

      const { error } = await supabase.from('sabl_proposals').insert({
        proposal_ref: ref,
        ...prop,
        end_date: prop.end_date || prop.start_date,
        expected_attendees: Number(prop.expected_attendees),
        estimated_budget: Number(prop.estimated_budget) || 0,
        organizer_email: prop.organizer_email.trim().toLowerCase(),
        promo_url: prop.promo_url.trim() || null,
        proposal_pdf_url: pdfMeta.url,
        proposal_pdf_name: pdfMeta.name,
        proposal_pdf_size_bytes: pdfMeta.size,
        poster_url: imgMeta.url,
        poster_name: imgMeta.name,
      })
      if (error) throw error
      setPropRef(ref)
      notify('success', 'Event Proposal Submitted!', `Ref: ${ref} queued for Faculty Review.`)
    } catch (err) {
      notify('error', 'Proposal Error', err.message)
    } finally {
      setPropBusy(false)
    }
  }

  async function submitFeedback(e) {
    e.preventDefault()
    if (!fb.message.trim()) return
    setFbBusy(true)
    const ref = `SFDB-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      let att = { url: null, name: null }
      if (fbFile) att = await uploadSablFile(fbFile, 'feedback')
      const { error } = await supabase.from('sabl_feedback').insert({
        ticket_ref: ref, ...fb,
        full_name: fb.is_anonymous ? 'Anonymous' : fb.full_name || null,
        email: fb.is_anonymous ? null : fb.email || null,
        attachment_url: att.url, attachment_name: att.name,
      })
      if (error) throw error
      notify('success', 'Feedback Saved', `Ref: ${ref}`)
      setFb({ ...fb, message: '' }); setFbFile(null)
    } catch (err) {
      notify('error', 'Error', err.message)
    } finally { setFbBusy(false) }
  }

  async function submitNewsletter(e) {
    e.preventDefault()
    if (!nl.email.trim()) return
    setNlBusy(true)
    try {
      const { error } = await supabase.from('sabl_newsletter').insert({ ...nl, email: nl.email.trim().toLowerCase() })
      if (error && error.code === '23505') notify('info', 'Already Subscribed', 'You are already receiving CEM event alerts.')
      else if (error) throw error
      else { notify('success', 'Subscribed!', `${nl.frequency} alerts active for ${nl.email}.`); setNl({ ...nl, full_name: '', email: '' }) }
    } catch (err) {
      notify('error', 'Error', err.message)
    } finally { setNlBusy(false) }
  }

  function handleSafeLogin(e) {
    e.preventDefault()
    setLoginModal((p) => ({ ...p, id: '', pw: '', warned: true }))
  }

  return (
    <div className="sabl-shell">
      {/* 1. EXACT TOP DARK NAVY ANNOUNCEMENT BAR */}
      <div className="sabl-topbar">
        <div className="sabl-topbar-inner">
          <div className="sabl-topbar-left">
            <span className="sabl-official-pill">OFFICIAL PORTAL</span>
            <Landmark size={13} className="sabl-gold-ico" />
            <span className="sabl-topbar-text">
              <strong>ADITYA UNIVERSITY</strong> — NAAC A++ Grade Accredited | UGC &amp; AICTE Approved
            </span>
          </div>
          <span className="sabl-topbar-domain">adityauniversity.in</span>
        </div>
      </div>

      {/* 2. EXACT WHITE STICKY HEADER */}
      <header className="sabl-header">
        <div className="sabl-header-inner">
          <div className="sabl-brand-group">
            <a href="#top" className="sabl-gold-brand">
              <img src="/images/aditya-gold.png" alt="Aditya University" width="46" height="46" />
              <div className="sabl-gold-words">
                <span className="g-top">ADITYA</span>
                <span className="g-sub">UNIVERSITY</span>
              </div>
            </a>

            <div className="sabl-h-div" aria-hidden="true" />

            <div className="sabl-naac-block">
              <span className="nb-lbl">ACCREDITED BY</span>
              <strong className="nb-main">NAAC</strong>
              <span className="nb-pill">A++ Grade</span>
            </div>
          </div>

          <div className="sabl-header-pills">
            <a href="#proposals" className="sabl-cem-pill">
              <GraduationCap size={16} />
              <strong>CEM</strong> <span>Portal</span>
            </a>

            <button
              type="button"
              className="sabl-login-pill"
              onClick={() => setLoginModal({ open: true, role: 'Student', id: '', pw: '', warned: false })}
            >
              Portal Login
            </button>
          </div>

          <div className="sabl-mini-crest-card" aria-hidden="true">
            <img src="/images/aditya-gold.png" alt="" width="24" height="24" />
            <span>ADITYA</span>
            <small>UNIVERSITY</small>
          </div>
        </div>
      </header>

      {/* 3. EXACT SPLIT HERO */}
      <section id="top" className="sabl-hero">
        <div className="sabl-hero-inner">
          <div className="sabl-hero-left">
            <span className="sabl-hero-pill">ADITYA UNIVERSITY</span>

            <h1 className="sabl-hero-title">
              <span className="is-navy">Shaping Futures.</span>
              <span className="is-cerulean">Empowering Minds</span>
            </h1>

            <p className="sabl-hero-desc">
              Aditya University is committed to nurturing innovation, leadership, and excellence
              through future-ready education and seamless campus governance.
            </p>

            <ul className="sabl-hero-metrics">
              <li>A++ NAAC Grade</li>
              <li>500+ Events Governance</li>
              <li>100% Verified Digital Sync</li>
            </ul>
          </div>

          <div className="sabl-hero-right">
            <HeroOrbitalCrest />
          </div>
        </div>

        {/* Subtle circular mute icon button (matches bottom-right screenshot detail) */}
        <button
          type="button"
          className="sabl-audio-fab"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? 'Unmute ambient feedback' : 'Mute ambient feedback'}
        >
          {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      </section>

      {/* 4. GOVERNANCE STATS */}
      <section className="sabl-stats-band">
        <div className="sabl-container sabl-stats-grid">
          <div><strong>500+</strong><span>Events Governed</span></div>
          <div><strong>89%</strong><span>First-Pass Approval</span></div>
          <div><strong>45</strong><span>Active Student Clubs</span></div>
          <div><strong>12</strong><span>Academic Departments</span></div>
        </div>
      </section>

      {/* 5. ROLE SELECTOR & APPROVAL WORKFLOW */}
      <section id="roles" className="sabl-section">
        <div className="sabl-container">
          <div className="sabl-sec-head">
            <span className="sabl-eyebrow">MULTI-ROLE GOVERNANCE</span>
            <h2>Select Your Portal Role</h2>
          </div>

          <div className="sabl-roles-grid">
            {ROLES.map((r) => (
              <div key={r} className="sabl-role-card">
                <div className="role-badge">{r[0]}</div>
                <h3>{r}</h3>
                <button
                  type="button"
                  className="btn-sabl-blue sm"
                  onClick={() => setLoginModal({ open: true, role: r, id: '', pw: '', warned: false })}
                >
                  Login as {r}
                </button>
              </div>
            ))}
          </div>

          <div className="sabl-workflow">
            {WORKFLOW.map((w, idx) => (
              <div key={w.n} className="wf-step">
                <span className="wf-num">{w.n}</span>
                <strong>{w.title}</strong>
                <small>{w.sub}</small>
                {idx < WORKFLOW.length - 1 && <ArrowRight size={16} className="wf-arrow" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LIVE EVENTS & CLUBS DIRECTORY */}
      <section id="events" className="sabl-section alt">
        <div className="sabl-container">
          <div className="sabl-head-row">
            <div>
              <span className="sabl-eyebrow">LIVE FROM SUPABASE</span>
              <h2>Campus Event Calendar</h2>
            </div>
            <div className="sabl-filter-row">
              <div className="sabl-search">
                <Search size={15} />
                <input type="search" placeholder="Search event, club, venue..." value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="sabl-select-sm">
                <option value="All">All Categories</option>
                <option>Technical</option><option>Cultural</option><option>Social</option><option>Entrepreneurship</option><option>Sports</option>
              </select>
            </div>
          </div>

          <div className="sabl-events-grid">
            {filteredEvents.map((ev) => (
              <article key={ev.event_code} className="sabl-event-card">
                <div className="ev-top">
                  <span className="ev-cat">{ev.category}</span>
                  <span className={`ev-stage ${ev.approval_stage === 'Approved' ? 'is-ok' : ''}`}>{ev.approval_stage}</span>
                </div>
                <h3>{ev.title}</h3>
                <p className="ev-club">{ev.club_name} · {ev.department}</p>
                <div className="ev-meta">
                  <span><Calendar size={13} /> {ev.event_date}</span>
                  <span><MapPin size={13} /> {ev.venue}</span>
                  <span><Users size={13} /> {ev.expected_attendees} attendees</span>
                </div>
                <div className="ev-foot">
                  <span>Budget: <strong>₹{Number(ev.budget_inr).toLocaleString('en-IN')}</strong></span>
                  <span className="ev-code">{ev.event_code}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="sabl-clubs-row">
            {clubs.map((cl) => (
              <div key={cl.slug} className="sabl-club-chip">
                <strong>{cl.name}</strong>
                <span>{cl.members_count} members · {cl.events_hosted} events · {cl.coordinator_name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SUBMIT EVENT PROPOSAL (Every HTML Input Type + Uploads!) */}
      <section id="proposals" className="sabl-section">
        <div className="sabl-container">
          <div className="sabl-sec-head">
            <span className="sabl-eyebrow">CEM PROPOSAL ENGINE</span>
            <h2>Submit New Event Proposal</h2>
            <p>All fields save directly to <code>sabl_proposals</code> and files upload to <code>sabl-uploads</code>.</p>
          </div>

          {propRef ? (
            <div className="sabl-success-card">
              <CheckCircle2 size={44} className="sabl-green-ico" />
              <h3>Proposal Submitted for Faculty Review!</h3>
              <p>Tracking Reference: <strong>{propRef}</strong></p>
              <button type="button" className="btn-sabl-blue" onClick={() => setPropRef('')}>Submit Another Proposal</button>
            </div>
          ) : (
            <form className="sabl-card-form" onSubmit={submitProposal}>
              <div className="sabl-grid-3">
                <div className="sabl-field"><label>Event Title *</label><input type="text" placeholder="e.g., National Cloud Summit" value={prop.event_title} onChange={(e) => setProp({ ...prop, event_title: e.target.value })} required /></div>
                <div className="sabl-field"><label>Club / Society</label><input type="text" value={prop.club_name} onChange={(e) => setProp({ ...prop, club_name: e.target.value })} /></div>
                <div className="sabl-field">
                  <label>Department</label>
                  <select value={prop.department} onChange={(e) => setProp({ ...prop, department: e.target.value })}>
                    {['CSE', 'AI & ML', 'IT', 'ECE', 'EEE', 'Mechanical', 'Civil', 'School of Business', 'Pharmacy', 'University Wide'].map((d) => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div className="sabl-field"><label>Organizer Name *</label><input type="text" value={prop.organizer_name} onChange={(e) => setProp({ ...prop, organizer_name: e.target.value })} required /></div>
                <div className="sabl-field"><label>Organizer Email *</label><input type="email" value={prop.organizer_email} onChange={(e) => setProp({ ...prop, organizer_email: e.target.value })} required /></div>
                <div className="sabl-field"><label>Organizer Mobile</label><input type="tel" value={prop.organizer_mobile} onChange={(e) => setProp({ ...prop, organizer_mobile: e.target.value })} required /></div>
                <div className="sabl-field">
                  <label>Category</label>
                  <select value={prop.category} onChange={(e) => setProp({ ...prop, category: e.target.value })}>
                    {['Technical', 'Cultural', 'Sports', 'Social', 'Entrepreneurship', 'Workshop'].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="sabl-field">
                  <label>Preferred Venue</label>
                  <select value={prop.venue_preference} onChange={(e) => setProp({ ...prop, venue_preference: e.target.value })}>
                    {['Main Auditorium', 'Open Air Theatre', 'Seminar Hall A', 'Innovation Arena', 'Olympic Grounds'].map((v) => <option key={v}>{v}</option>)}
                  </select>
                </div>
                <div className="sabl-field"><label>Promo / Website URL</label><input type="url" placeholder="https://..." value={prop.promo_url} onChange={(e) => setProp({ ...prop, promo_url: e.target.value })} /></div>
                <div className="sabl-field"><label>Start Date *</label><input type="date" value={prop.start_date} onChange={(e) => setProp({ ...prop, start_date: e.target.value })} required /></div>
                <div className="sabl-field"><label>End Date</label><input type="date" value={prop.end_date} onChange={(e) => setProp({ ...prop, end_date: e.target.value })} /></div>
                <div className="sabl-field"><label>Start Time</label><input type="time" value={prop.start_time} onChange={(e) => setProp({ ...prop, start_time: e.target.value })} /></div>
                <div className="sabl-field"><label>End Time</label><input type="time" value={prop.end_time} onChange={(e) => setProp({ ...prop, end_time: e.target.value })} /></div>
                <div className="sabl-field"><label>Expected Attendees</label><input type="number" min="10" max="5000" value={prop.expected_attendees} onChange={(e) => setProp({ ...prop, expected_attendees: e.target.value })} /></div>
                <div className="sabl-field"><label>Estimated Budget (₹)</label><input type="number" min="0" step="500" value={prop.estimated_budget} onChange={(e) => setProp({ ...prop, estimated_budget: e.target.value })} /></div>
              </div>

              <div className="sabl-grid-3">
                <div className="sabl-field">
                  <label>Event Scope</label>
                  <div className="sabl-chips">
                    {['Intra-University', 'Inter-College', 'National'].map((s) => (
                      <label key={s} className={`sabl-chip ${prop.event_scope === s ? 'is-on' : ''}`}>
                        <input type="radio" name="ev-scope" checked={prop.event_scope === s} onChange={() => setProp({ ...prop, event_scope: s })} />
                        <span>{s}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="sabl-field">
                  <div className="sabl-range-head"><label>Estimated Impact Score</label><strong>{prop.impact_score}/10</strong></div>
                  <input type="range" min="1" max="10" value={prop.impact_score} onChange={(e) => setProp({ ...prop, impact_score: Number(e.target.value) })} />
                </div>
                <div className="sabl-field">
                  <label>Poster Accent Color</label>
                  <div className="sabl-color-row">
                    <input type="color" value={prop.poster_accent_color} onChange={(e) => setProp({ ...prop, poster_accent_color: e.target.value })} />
                    <span style={{ background: prop.poster_accent_color }}>{prop.poster_accent_color.toUpperCase()}</span>
                  </div>
                </div>
              </div>

              <div className="sabl-field">
                <label>Logistics &amp; AV Required</label>
                <div className="sabl-chips">
                  {LOGISTICS_OPTS.map((l) => (
                    <label key={l} className={`sabl-chip ${prop.logistics_needed.includes(l) ? 'is-on' : ''}`}>
                      <input type="checkbox" checked={prop.logistics_needed.includes(l)} onChange={() => setProp({ ...prop, logistics_needed: toggle(prop.logistics_needed, l) })} />
                      <span>{l}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="sabl-grid-2">
                <label className="sabl-dropzone">
                  <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setPdfFile(e.target.files?.[0] || null)} />
                  <Upload size={18} />
                  <strong>{pdfFile ? pdfFile.name : 'Upload Event Proposal PDF / DOC (max 5MB)'}</strong>
                  <span>Stored in sabl-uploads</span>
                </label>
                <label className="sabl-dropzone">
                  <input type="file" accept="image/*" onChange={(e) => setPosterFile(e.target.files?.[0] || null)} />
                  <Upload size={18} />
                  <strong>{posterFile ? posterFile.name : 'Upload Event Poster Banner (optional)'}</strong>
                  <span>PNG, JPG, WebP</span>
                </label>
              </div>

              <div className="sabl-field"><label>Agenda &amp; Expected Outcomes *</label><textarea rows="3" value={prop.agenda_summary} onChange={(e) => setProp({ ...prop, agenda_summary: e.target.value })} required /></div>

              <div className="sabl-toggles-row">
                <label className="sabl-toggle"><input type="checkbox" checked={prop.budget_required} onChange={(e) => setProp({ ...prop, budget_required: e.target.checked })} /><span className="sabl-track" /><span>Requires budget sanction</span></label>
                <label className="sabl-toggle"><input type="checkbox" checked={prop.certificates_issued} onChange={(e) => setProp({ ...prop, certificates_issued: e.target.checked })} /><span className="sabl-track" /><span>E-Certificates issued</span></label>
                <label className="sabl-toggle"><input type="checkbox" checked={prop.press_coverage} onChange={(e) => setProp({ ...prop, press_coverage: e.target.checked })} /><span className="sabl-track" /><span>Request press coverage</span></label>
              </div>

              <div className="sabl-submit-row">
                <span className="sabl-secure"><ShieldCheck size={15} /> Direct Supabase Integration</span>
                <button type="submit" className="btn-sabl-blue" disabled={propBusy}>
                  {propBusy ? <Loader2 size={15} className="spin" /> : <Send size={15} />}
                  <span>{propBusy ? 'Submitting...' : 'Submit Proposal'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 8. FEEDBACK & NEWSLETTER */}
      <section className="sabl-section alt">
        <div className="sabl-container sabl-grid-2">
          <form className="sabl-card-form" onSubmit={submitFeedback}>
            <span className="sabl-eyebrow">EVENT FEEDBACK</span>
            <h3>Rate a Recent Campus Event</h3>
            <div className="sabl-stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" onClick={() => setFb({ ...fb, rating: n })} aria-label={`${n} star`}>
                  <Star size={21} fill={n <= fb.rating ? '#F59E0B' : 'none'} color={n <= fb.rating ? '#F59E0B' : '#94A3B8'} />
                </button>
              ))}
              <span>{fb.rating}/5</span>
            </div>
            <div className="sabl-field"><div className="sabl-range-head"><label>NPS (0–10)</label><strong>{fb.nps_score}/10</strong></div><input type="range" min="0" max="10" value={fb.nps_score} onChange={(e) => setFb({ ...fb, nps_score: Number(e.target.value) })} /></div>
            <label className="sabl-toggle"><input type="checkbox" checked={fb.is_anonymous} onChange={(e) => setFb({ ...fb, is_anonymous: e.target.checked })} /><span className="sabl-track" /><span>Anonymous</span></label>
            {!fb.is_anonymous && (
              <div className="sabl-grid-2">
                <div className="sabl-field"><input type="text" placeholder="Name" value={fb.full_name} onChange={(e) => setFb({ ...fb, full_name: e.target.value })} /></div>
                <div className="sabl-field"><input type="email" placeholder="Email" value={fb.email} onChange={(e) => setFb({ ...fb, email: e.target.value })} /></div>
              </div>
            )}
            <div className="sabl-field"><textarea rows="2" placeholder="Share feedback..." value={fb.message} onChange={(e) => setFb({ ...fb, message: e.target.value })} required /></div>
            <div className="sabl-submit-row">
              <label className="sabl-file-chip"><input type="file" accept=".pdf,image/*" onChange={(e) => setFbFile(e.target.files?.[0] || null)} /><Upload size={14} /> {fbFile ? fbFile.name : 'Attach File'}</label>
              <button type="submit" className="btn-sabl-blue" disabled={fbBusy}>{fbBusy ? 'Sending...' : 'Submit'}</button>
            </div>
          </form>

          <form className="sabl-card-form dark" onSubmit={submitNewsletter}>
            <span className="sabl-eyebrow gold">EVENT ALERTS</span>
            <h3><Mail size={18} /> Campus Event Calendar Digest</h3>
            <p className="sabl-dim">Subscribe for upcoming fest schedules, proposal deadlines, and approval notices.</p>
            <div className="sabl-field"><label>Name</label><input type="text" value={nl.full_name} onChange={(e) => setNl({ ...nl, full_name: e.target.value })} /></div>
            <div className="sabl-field"><label>Email *</label><input type="email" value={nl.email} onChange={(e) => setNl({ ...nl, email: e.target.value })} required /></div>
            <div className="sabl-chips">
              {['Weekly', 'Monthly'].map((f) => (
                <label key={f} className={`sabl-chip dark ${nl.frequency === f ? 'is-on' : ''}`}>
                  <input type="radio" name="snl-f" checked={nl.frequency === f} onChange={() => setNl({ ...nl, frequency: f })} />
                  <span>{f}</span>
                </label>
              ))}
            </div>
            <button type="submit" className="btn-sabl-gold" disabled={nlBusy}>{nlBusy ? 'Joining...' : 'Subscribe'}</button>
          </form>
        </div>
      </section>

      {/* SAFE ZERO-CREDENTIAL PORTAL LOGIN MODAL */}
      {loginModal.open && (
        <div className="sabl-backdrop" role="dialog" aria-modal="true" aria-label="CEM Portal Login Demo">
          <div className="sabl-modal">
            <div className="sabl-modal-head">
              <h3>{loginModal.role} Portal Login</h3>
              <button type="button" onClick={() => setLoginModal((p) => ({ ...p, open: false }))} aria-label="Close"><X size={18} /></button>
            </div>
            <div className="sabl-modal-body">
              {loginModal.warned ? (
                <div className="sabl-warn">
                  <ShieldAlert size={30} className="warn-ico" />
                  <h4>Simulated Demo Login Only</h4>
                  <p>No credentials were sent or saved. Visit the official portal at <code>https://sabl.adityauniversity.in</code>.</p>
                  <a href="https://sabl.adityauniversity.in" rel="noopener noreferrer" className="btn-sabl-blue full">
                    Go to Official SABL <ExternalLink size={14} />
                  </a>
                </div>
              ) : (
                <form className="sabl-form-stack" onSubmit={handleSafeLogin} autoComplete="off">
                  <div className="sabl-field"><label>{loginModal.role} ID / Email</label><input type="text" value={loginModal.id} onChange={(e) => setLoginModal((p) => ({ ...p, id: e.target.value }))} /></div>
                  <div className="sabl-field"><label>Password</label><input type="password" placeholder="Do not enter real password" value={loginModal.pw} onChange={(e) => setLoginModal((p) => ({ ...p, pw: e.target.value }))} autoComplete="new-password" /></div>
                  <button type="submit" className="btn-sabl-blue full">Sign In (Demo)</button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {toasts.length > 0 && (
        <div className="sabl-toasts" role="status" aria-live="polite">
          {toasts.map((t) => (
            <div key={t.id} className={`sabl-toast is-${t.type}`}>
              {t.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
              <div><strong>{t.title}</strong><span>{t.message}</span></div>
              <button type="button" onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))}><X size={14} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
