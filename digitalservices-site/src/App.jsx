import { useState, useEffect, useCallback, useMemo } from 'react'
import {
  Eye,
  EyeOff,
  ShieldAlert,
  ExternalLink,
  X,
  Search,
  CheckCircle2,
  AlertCircle,
  Upload,
  Loader2,
  Send,
  Star,
  Mail,
  ShieldCheck,
  Clock,
} from 'lucide-react'
import { supabase, uploadDsFile } from './lib/supabase'

const FALLBACK_SERVICES = [
  { service_code: 'DS-01', title: 'Faculty LMS & Course Portal Access', category: 'Academic', sla_text: '4 hrs', description: 'Provisioning and role mapping for semester subjects, syllabus PDFs, and digital attendance.' },
  { service_code: 'DS-02', title: 'Institutional Email & Workspace', category: 'Identity', sla_text: '24 hrs', description: 'Request department group aliases, shared drives, and official collaboration accounts.' },
  { service_code: 'DS-03', title: 'Examination & Evaluation Resources', category: 'Academics', sla_text: '12 hrs', description: 'Question bank templates, internal marks upload tools, and moderation workflows.' },
  { service_code: 'DS-04', title: 'Research Journal & E-Library VPN', category: 'Library', sla_text: '24 hrs', description: 'Remote IEEE, Springer, and Scopus journal access for faculty and doctoral scholars.' },
  { service_code: 'DS-05', title: 'Campus Circular & Notice Dispatch', category: 'Governance', sla_text: '6 hrs', description: 'Broadcast verified notices across departments, hostels, and student dashboards.' },
  { service_code: 'DS-06', title: 'Classroom AV & Smartboard Setup', category: 'Infrastructure', sla_text: '2 hrs', description: 'Book projector calibration, live lecture recording, and seminar hall conferencing.' },
]

const ACCESS_SCOPES = ['LMS Portal', 'E-Library VPN', 'Shared Drive', 'Exam Module', 'Notice Board', 'Smartboard / AV']
const CHANNELS = ['Email', 'Phone', 'SMS', 'Campus Intercom']

function toggle(arr, v) {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]
}

export default function App() {
  // Exact split-screen login UI state (STRICTLY ZERO credential capture!)
  const [empId, setEmpId] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [demoNotice, setDemoNotice] = useState(false)
  const [forgotOpen, setForgotOpen] = useState(false)

  // Below-the-fold non-sensitive Digital Services workspace
  const [services, setServices] = useState(FALLBACK_SERVICES)
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('All')

  const [req, setReq] = useState({
    requester_name: '', department: 'CSE', email: '', mobile: '',
    service_category: 'Academic', request_type: 'Academic Resource',
    campus_block: 'Main Admin Block', urgency_level: 3, devices_count: 1,
    preferred_date: '', preferred_time: '10:30', reference_url: '',
    tag_color: '#9E751E', channels_needed: ['Email'],
    access_scopes: ['LMS Portal'], sms_updates: true, hod_approved: false,
    details: '',
  })
  const [reqFile, setReqFile] = useState(null)
  const [reqBusy, setReqBusy] = useState(false)
  const [reqRef, setReqRef] = useState('')

  const [fb, setFb] = useState({ is_anonymous: false, full_name: '', email: '', rating: 5, nps_score: 9, message: '' })
  const [fbFile, setFbFile] = useState(null)
  const [fbBusy, setFbBusy] = useState(false)

  const [nl, setNl] = useState({ full_name: '', email: '', frequency: 'Weekly', topics: ['Maintenance', 'New Tools'] })
  const [nlBusy, setNlBusy] = useState(false)

  const [toasts, setToasts] = useState([])
  const notify = useCallback((type, title, message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((p) => [...p, { id, type, title, message }])
    setTimeout(() => setToasts((p) => p.filter((x) => x.id !== id)), 4500)
  }, [])

  useEffect(() => {
    let active = true
    supabase.from('digitalservices_catalog').select('*').order('sort_order').then(({ data }) => {
      if (active && data?.length) setServices(data)
    })
    return () => { active = false }
  }, [])

  const filteredServices = useMemo(() => {
    return services.filter((s) => {
      if (catFilter !== 'All' && s.category !== catFilter) return false
      if (!search.trim()) return true
      const q = search.toLowerCase()
      return s.title.toLowerCase().includes(q) || s.service_code.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
    })
  }, [services, search, catFilter])

  // STRICTLY SAFE: clears credentials immediately in memory, never transmits or saves!
  function handleSimulatedSignIn(e) {
    e.preventDefault()
    setEmpId('')
    setPassword('')
    setDemoNotice(true)
    notify('info', 'Phishing Demo — Nothing Sent', 'Employee ID & password cleared locally and never stored.')
  }

  async function submitRequest(e) {
    e.preventDefault()
    if (!req.requester_name.trim() || !req.email.trim() || !req.details.trim()) {
      notify('error', 'Missing Fields', 'Enter your name, email, and request details.')
      return
    }
    setReqBusy(true)
    const ref = `DSR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      let att = { url: null, name: null, size: null }
      if (reqFile) att = await uploadDsFile(reqFile, 'requests')
      const { error } = await supabase.from('digitalservices_requests').insert({
        request_ref: ref, ...req,
        email: req.email.trim().toLowerCase(),
        devices_count: Number(req.devices_count) || 1,
        preferred_date: req.preferred_date || null,
        preferred_time: req.preferred_time || null,
        reference_url: req.reference_url.trim() || null,
        attachment_url: att.url, attachment_name: att.name, attachment_size_bytes: att.size,
      })
      if (error) throw error
      setReqRef(ref)
      notify('success', 'Service Request Logged!', `Ref: ${ref} saved to Supabase.`)
    } catch (err) {
      notify('error', 'Request Error', err.message)
    } finally { setReqBusy(false) }
  }

  async function submitFeedback(e) {
    e.preventDefault()
    if (!fb.message.trim()) return
    setFbBusy(true)
    const ref = `DSF-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      let att = { url: null, name: null }
      if (fbFile) att = await uploadDsFile(fbFile, 'feedback')
      const { error } = await supabase.from('digitalservices_feedback').insert({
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
      const { error } = await supabase.from('digitalservices_newsletter').insert({ ...nl, email: nl.email.trim().toLowerCase() })
      if (error && error.code === '23505') notify('info', 'Already Subscribed', 'You are already subscribed to alerts.')
      else if (error) throw error
      else { notify('success', 'Subscribed!', `${nl.frequency} alerts active for ${nl.email}.`); setNl({ ...nl, full_name: '', email: '' }) }
    } catch (err) {
      notify('error', 'Error', err.message)
    } finally { setNlBusy(false) }
  }

  return (
    <div className="ds-shell">
      {/* 1. EXACT 50/50 SPLIT-SCREEN REPLICA */}
      <section className="ds-split" aria-label="Digital Services Sign In">
        {/* Left Navy Sign In Panel */}
        <div className="ds-left">
          <div className="ds-left-inner">
            <h1 className="ds-signin-title">Sign In</h1>

            {demoNotice ? (
              <div className="ds-demo-box" role="alert">
                <ShieldAlert size={24} className="ds-gold-ico" />
                <strong>Simulated Login Only</strong>
                <p>
                  No Employee ID or password was transmitted or saved. Always verify{' '}
                  <code>digitalservices.adityauniversity.in</code>.
                </p>
                <a
                  href="https://digitalservices.adityauniversity.in"
                  rel="noopener noreferrer"
                  className="ds-gold-btn"
                >
                  GO TO OFFICIAL SITE <ExternalLink size={13} />
                </a>
                <button type="button" className="ds-link-btn" onClick={() => setDemoNotice(false)}>
                  Back to preview
                </button>
              </div>
            ) : (
              <form className="ds-login-form" onSubmit={handleSimulatedSignIn} autoComplete="off">
                <input
                  type="text"
                  className="ds-pill-input"
                  placeholder="Employee ID"
                  value={empId}
                  onChange={(e) => setEmpId(e.target.value)}
                  aria-label="Employee ID"
                  autoComplete="off"
                />

                <div className="ds-pw-wrap">
                  <input
                    type={showPw ? 'text' : 'password'}
                    className="ds-pill-input has-eye"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    aria-label="Password"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="ds-eye-btn"
                    onClick={() => setShowPw((v) => !v)}
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                  >
                    {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <div className="ds-forgot-row">
                  <button type="button" className="ds-forgot-link" onClick={() => setForgotOpen(true)}>
                    Forgot your password?
                  </button>
                </div>

                <button type="submit" className="ds-gold-btn">
                  SIGN IN
                </button>
              </form>
            )}
          </div>

          <div className="ds-left-foot">
            <div>DigitalServices</div>
            <div>Developed by <span>IT Applications</span></div>
          </div>
        </div>

        {/* Right Brushed Metallic Gold Brand Panel */}
        <div className="ds-right">
          <div className="ds-right-inner">
            <div className="ds-brand-lockup">
              <img
                src="/images/aditya-crest.png"
                alt="Aditya University Crest"
                className="ds-white-crest"
              />
              <div className="ds-brand-words">
                <span className="ds-w-top">ADITYA</span>
                <span className="ds-w-sub">UNIVERSITY</span>
              </div>
            </div>

            <h2 className="ds-welcome">Welcome to Digital Services</h2>
            <p className="ds-welcome-sub">Access all your academic resources in one place.</p>
          </div>
        </div>
      </section>

      {/* 2. BELOW-THE-FOLD NON-SENSITIVE SERVICE DESK & DB-INTEGRATED FORMS */}
      <main className="ds-workspace" id="services">
        <div className="ds-container">
          {/* Catalog */}
          <section className="ds-ws-block">
            <div className="ds-head-row">
              <div>
                <span className="ds-eyebrow">ACADEMIC &amp; IT CATALOG</span>
                <h2>Digital Services Directory</h2>
              </div>
              <div className="ds-filter-row">
                <div className="ds-search">
                  <Search size={14} />
                  <input type="search" placeholder="Search service..." value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="ds-sel-sm">
                  <option value="All">All Categories</option>
                  <option>Academic</option><option>Identity</option><option>Library</option><option>Governance</option><option>Infrastructure</option>
                </select>
              </div>
            </div>

            <div className="ds-catalog-grid">
              {filteredServices.map((sv) => (
                <article key={sv.service_code} className="ds-sv-card">
                  <div className="sv-top">
                    <span className="sv-code">{sv.service_code} · {sv.category}</span>
                    <span className="sv-sla"><Clock size={12} /> {sv.sla_text}</span>
                  </div>
                  <h3>{sv.title}</h3>
                  <p>{sv.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Service Request Form (ALL input types) */}
          <section className="ds-ws-block" id="request-form">
            <div className="ds-sec-head">
              <span className="ds-eyebrow">SUPABASE-INTEGRATED REQUEST ENGINE</span>
              <h2>Submit a Digital Service Request</h2>
            </div>

            {reqRef ? (
              <div className="ds-success-box">
                <CheckCircle2 size={40} className="ds-green-ico" />
                <h3>Service Request Recorded</h3>
                <p>Reference ID: <strong>{reqRef}</strong></p>
                <button type="button" className="ds-gold-btn auto" onClick={() => setReqRef('')}>Submit Another</button>
              </div>
            ) : (
              <form className="ds-panel-form" onSubmit={submitRequest}>
                <div className="ds-grid-3">
                  <div className="ds-field"><label>Requester Name *</label><input type="text" value={req.requester_name} onChange={(e) => setReq({ ...req, requester_name: e.target.value })} required /></div>
                  <div className="ds-field"><label>Email *</label><input type="email" value={req.email} onChange={(e) => setReq({ ...req, email: e.target.value })} required /></div>
                  <div className="ds-field"><label>Mobile</label><input type="tel" value={req.mobile} onChange={(e) => setReq({ ...req, mobile: e.target.value })} /></div>
                  <div className="ds-field">
                    <label>Department</label>
                    <select value={req.department} onChange={(e) => setReq({ ...req, department: e.target.value })}>
                      {['CSE', 'AI & ML', 'IT', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Business', 'Pharmacy', 'Admin Office'].map((d) => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="ds-field">
                    <label>Service Category</label>
                    <select value={req.service_category} onChange={(e) => setReq({ ...req, service_category: e.target.value })}>
                      {['Academic', 'Identity', 'Library', 'Governance', 'Infrastructure'].map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="ds-field">
                    <label>Campus Block</label>
                    <select value={req.campus_block} onChange={(e) => setReq({ ...req, campus_block: e.target.value })}>
                      {['Main Admin Block', 'Cotton Bhavan', 'KL Rao Bhavan', 'Bill Gates Block', 'Central Library'].map((b) => <option key={b}>{b}</option>)}
                    </select>
                  </div>
                  <div className="ds-field"><label>Preferred Date</label><input type="date" value={req.preferred_date} onChange={(e) => setReq({ ...req, preferred_date: e.target.value })} /></div>
                  <div className="ds-field"><label>Preferred Time</label><input type="time" value={req.preferred_time} onChange={(e) => setReq({ ...req, preferred_time: e.target.value })} /></div>
                  <div className="ds-field"><label>Reference URL</label><input type="url" placeholder="https://..." value={req.reference_url} onChange={(e) => setReq({ ...req, reference_url: e.target.value })} /></div>
                  <div className="ds-field"><label>Devices / Users Count</label><input type="number" min="1" max="50" value={req.devices_count} onChange={(e) => setReq({ ...req, devices_count: e.target.value })} /></div>
                  <div className="ds-field">
                    <div className="ds-range-lbl"><label>Urgency Level</label><strong>{req.urgency_level}/5</strong></div>
                    <input type="range" min="1" max="5" value={req.urgency_level} onChange={(e) => setReq({ ...req, urgency_level: Number(e.target.value) })} />
                  </div>
                  <div className="ds-field">
                    <label>Priority Tag Color</label>
                    <div className="ds-color-row">
                      <input type="color" value={req.tag_color} onChange={(e) => setReq({ ...req, tag_color: e.target.value })} />
                      <span style={{ background: req.tag_color }}>{req.tag_color.toUpperCase()}</span>
                    </div>
                  </div>
                </div>

                <div className="ds-grid-2">
                  <div className="ds-field">
                    <label>Request Type</label>
                    <div className="ds-chips">
                      {['Academic Resource', 'Account Setup', 'AV / Lab Support'].map((r) => (
                        <label key={r} className={`ds-chip ${req.request_type === r ? 'is-on' : ''}`}>
                          <input type="radio" name="ds-rt" checked={req.request_type === r} onChange={() => setReq({ ...req, request_type: r })} />
                          <span>{r}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="ds-field">
                    <label>Preferred Notification Channels</label>
                    <div className="ds-chips">
                      {CHANNELS.map((c) => (
                        <label key={c} className={`ds-chip ${req.channels_needed.includes(c) ? 'is-on' : ''}`}>
                          <input type="checkbox" checked={req.channels_needed.includes(c)} onChange={() => setReq({ ...req, channels_needed: toggle(req.channels_needed, c) })} />
                          <span>{c}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="ds-field">
                  <label>Resources / Access Scopes Needed</label>
                  <div className="ds-chips">
                    {ACCESS_SCOPES.map((sc) => (
                      <label key={sc} className={`ds-chip ${req.access_scopes.includes(sc) ? 'is-on' : ''}`}>
                        <input type="checkbox" checked={req.access_scopes.includes(sc)} onChange={() => setReq({ ...req, access_scopes: toggle(req.access_scopes, sc) })} />
                        <span>{sc}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <label className="ds-drop">
                  <input type="file" accept=".pdf,.doc,.docx,image/*" onChange={(e) => setReqFile(e.target.files?.[0] || null)} />
                  <Upload size={17} />
                  <strong>{reqFile ? reqFile.name : 'Attach Supporting Memo / Screenshot (PDF, DOC, JPG, PNG · max 5MB)'}</strong>
                  <span>Stored in Supabase digitalservices-uploads</span>
                </label>

                <div className="ds-field"><label>Request Details *</label><textarea rows="3" value={req.details} onChange={(e) => setReq({ ...req, details: e.target.value })} required /></div>

                <div className="ds-toggles">
                  <label className="ds-toggle"><input type="checkbox" checked={req.sms_updates} onChange={(e) => setReq({ ...req, sms_updates: e.target.checked })} /><span className="ds-track" /><span>Send status updates</span></label>
                  <label className="ds-toggle"><input type="checkbox" checked={req.hod_approved} onChange={(e) => setReq({ ...req, hod_approved: e.target.checked })} /><span className="ds-track" /><span>HOD approval obtained</span></label>
                </div>

                <div className="ds-submit-row">
                  <span className="ds-secure"><ShieldCheck size={14} /> Direct Supabase Sync</span>
                  <button type="submit" className="ds-gold-btn auto" disabled={reqBusy}>
                    {reqBusy ? <Loader2 size={15} className="spin" /> : <Send size={14} />}
                    <span>{reqBusy ? 'SUBMITTING...' : 'SUBMIT REQUEST'}</span>
                  </button>
                </div>
              </form>
            )}
          </section>

          {/* Feedback & Newsletter */}
          <section className="ds-ws-block ds-grid-2-gap">
            <form className="ds-panel-form" onSubmit={submitFeedback}>
              <span className="ds-eyebrow">SERVICE FEEDBACK</span>
              <h3>Rate Digital Services</h3>
              <div className="ds-stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" onClick={() => setFb({ ...fb, rating: n })} aria-label={`${n} star`}>
                    <Star size={20} fill={n <= fb.rating ? '#D4A024' : 'none'} color={n <= fb.rating ? '#D4A024' : '#64748B'} />
                  </button>
                ))}
                <span>{fb.rating}/5</span>
              </div>
              <div className="ds-field"><div className="ds-range-lbl"><label>NPS (0–10)</label><strong>{fb.nps_score}/10</strong></div><input type="range" min="0" max="10" value={fb.nps_score} onChange={(e) => setFb({ ...fb, nps_score: Number(e.target.value) })} /></div>
              <label className="ds-toggle"><input type="checkbox" checked={fb.is_anonymous} onChange={(e) => setFb({ ...fb, is_anonymous: e.target.checked })} /><span className="ds-track" /><span>Anonymous</span></label>
              {!fb.is_anonymous && (
                <div className="ds-grid-2">
                  <div className="ds-field"><input type="text" placeholder="Name" value={fb.full_name} onChange={(e) => setFb({ ...fb, full_name: e.target.value })} /></div>
                  <div className="ds-field"><input type="email" placeholder="Email" value={fb.email} onChange={(e) => setFb({ ...fb, email: e.target.value })} /></div>
                </div>
              )}
              <div className="ds-field"><textarea rows="2" placeholder="Feedback..." value={fb.message} onChange={(e) => setFb({ ...fb, message: e.target.value })} required /></div>
              <div className="ds-submit-row">
                <label className="ds-file-chip"><input type="file" accept=".pdf,image/*" onChange={(e) => setFbFile(e.target.files?.[0] || null)} /><Upload size={14} /> {fbFile ? fbFile.name : 'Attach File'}</label>
                <button type="submit" className="ds-gold-btn auto" disabled={fbBusy}>{fbBusy ? '...' : 'SUBMIT'}</button>
              </div>
            </form>

            <form className="ds-panel-form" onSubmit={submitNewsletter}>
              <span className="ds-eyebrow">SYSTEM ALERTS</span>
              <h3><Mail size={17} /> Maintenance &amp; Updates</h3>
              <p className="ds-dim">Get scheduled downtime notices and new academic resource rollouts.</p>
              <div className="ds-field"><label>Name</label><input type="text" value={nl.full_name} onChange={(e) => setNl({ ...nl, full_name: e.target.value })} /></div>
              <div className="ds-field"><label>Email *</label><input type="email" value={nl.email} onChange={(e) => setNl({ ...nl, email: e.target.value })} required /></div>
              <div className="ds-chips">
                {['Weekly', 'Instant'].map((f) => (
                  <label key={f} className={`ds-chip ${nl.frequency === f ? 'is-on' : ''}`}>
                    <input type="radio" name="dnl-f" checked={nl.frequency === f} onChange={() => setNl({ ...nl, frequency: f })} />
                    <span>{f}</span>
                  </label>
                ))}
              </div>
              <button type="submit" className="ds-gold-btn" disabled={nlBusy}>{nlBusy ? 'SUBSCRIBING...' : 'SUBSCRIBE'}</button>
            </form>
          </section>
        </div>
      </main>

      {forgotOpen && (
        <div className="ds-backdrop" role="dialog" aria-modal="true" aria-label="Password Reset Info">
          <div className="ds-modal">
            <div className="ds-modal-head">
              <strong>Password Recovery Notice</strong>
              <button type="button" onClick={() => setForgotOpen(false)} aria-label="Close"><X size={17} /></button>
            </div>
            <div className="ds-modal-body">
              <p>For your security, do not request password resets on demo websites. Use the official Aditya University Digital Services portal:</p>
              <a href="https://digitalservices.adityauniversity.in" rel="noopener noreferrer" className="ds-gold-btn">
                OPEN OFFICIAL PORTAL <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      )}

      {toasts.length > 0 && (
        <div className="ds-toasts" role="status" aria-live="polite">
          {toasts.map((t) => (
            <div key={t.id} className={`ds-toast is-${t.type}`}>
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
