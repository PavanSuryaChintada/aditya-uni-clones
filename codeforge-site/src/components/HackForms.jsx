import { useState } from 'react'
import {
  X,
  Upload,
  Loader2,
  CheckCircle2,
  ArrowRight,
  Star,
  Send,
  ShieldAlert,
  ExternalLink,
  Headphones,
  Mail,
  ShieldCheck,
} from 'lucide-react'
import { supabase, uploadCodeforgeFile } from '../lib/supabase'

const TECH_STACK = ['React / Next.js', 'Python / FastAPI', 'OpenAI API', 'Oracle Cloud / APEX', 'Node.js / Express', 'Flutter / Mobile', 'IoT / ESP32', 'PostgreSQL / Vector DB']
const DIETARY = ['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Jain', 'No Preference']
const LIKED_OPTS = ['Blueprint UI', '08 Problem Themes', 'Oracle & OpenAI Perks', 'Free Accommodation', 'Clear 48H Timeline']

function toggle(arr, val) {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]
}

/* =====================================================================
   1. FREE REGISTRATION MODAL (Every HTML Input Type + Uploads!)
   ===================================================================== */
export function RegisterModal({ isOpen, themes, initialTheme = '', onClose, onNotify }) {
  const [form, setForm] = useState({
    team_name: '',
    leader_name: '',
    leader_email: '',
    leader_mobile: '',
    college_name: 'Aditya University',
    branch: 'CSE',
    year_of_study: 'III B.Tech',
    state: 'Andhra Pradesh',
    theme_title: initialTheme || themes[0]?.title || 'Agentic AI & OpenAI Workflows',
    team_size: 4,
    participation_mode: 'On-Site Residential (48 Hr)',
    tshirt_size: 'L',
    tech_stack: ['React / Next.js', 'OpenAI API'],
    dietary_prefs: ['Vegetarian'],
    experience_level: 6,
    github_url: '',
    demo_video_url: '',
    preferred_check_in_date: '2026-12-18',
    preferred_check_in_time: '09:00',
    team_badge_color: '#EE7428',
    hostel_required: true,
    need_mentor: true,
    need_oracle_credits: true,
    pitch_summary: '',
    rules_accepted: true,
  })
  const [deck, setDeck] = useState(null)
  const [photo, setPhoto] = useState(null)
  const [saving, setSaving] = useState(false)
  const [refId, setRefId] = useState('')

  if (!isOpen) return null

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.team_name.trim() || !form.leader_name.trim() || !form.leader_email.trim() || !form.pitch_summary.trim()) {
      onNotify({ type: 'error', title: 'Missing Fields', message: 'Complete team name, leader info, and pitch summary.' })
      return
    }
    setSaving(true)
    const ref = `HWA-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      let deckMeta = { url: null, name: null, size: null }
      let photoMeta = { url: null, name: null }
      if (deck) deckMeta = await uploadCodeforgeFile(deck, 'pitch-decks')
      if (photo) photoMeta = await uploadCodeforgeFile(photo, 'team-photos')

      const { error } = await supabase.from('codeforge_registrations').insert({
        team_ref: ref,
        ...form,
        theme_title: initialTheme || form.theme_title,
        leader_email: form.leader_email.trim().toLowerCase(),
        team_size: Number(form.team_size),
        github_url: form.github_url.trim() || null,
        demo_video_url: form.demo_video_url.trim() || null,
        pitch_deck_url: deckMeta.url,
        pitch_deck_name: deckMeta.name,
        pitch_deck_size_bytes: deckMeta.size,
        team_photo_url: photoMeta.url,
        team_photo_name: photoMeta.name,
      })
      if (error) throw error
      setRefId(ref)
      onNotify({ type: 'success', title: 'Team Registered Free!', message: `Team ID: ${ref} saved to Supabase.` })
    } catch (err) {
      onNotify({ type: 'error', title: 'Registration Error', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="hwa-backdrop" role="dialog" aria-modal="true" aria-label="Register for HackWithAditya 2026">
      <div className="hwa-modal wide">
        <div className="hwa-modal-head">
          <div>
            <span className="hwa-mono-tag">■ AU · HWA · 2026 · FREE ENTRY</span>
            <h2>TEAM REGISTRATION</h2>
          </div>
          <button type="button" className="hwa-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>

        <div className="hwa-modal-body">
          {refId ? (
            <div className="hwa-success-box">
              <CheckCircle2 size={44} className="ico-orange" />
              <h3>REGISTRATION CONFIRMED</h3>
              <p>Team Reference: <strong>{refId}</strong></p>
              <div className="hwa-badge-preview" style={{ background: form.team_badge_color }}>
                <span>HWA-2026 // 48H</span>
                <strong>{form.team_name}</strong>
                <small>{initialTheme || form.theme_title}</small>
              </div>
              <button type="button" className="btn-hwa-orange" onClick={() => { setRefId(''); onClose() }}>DONE</button>
            </div>
          ) : (
            <form className="hwa-form" onSubmit={handleSubmit}>
              <div className="hwa-grid-3">
                <div className="hwa-field"><label>Team Name *</label><input type="text" placeholder="e.g., NeuralBuilders" value={form.team_name} onChange={(e) => setForm({ ...form, team_name: e.target.value })} required /></div>
                <div className="hwa-field"><label>Leader Name *</label><input type="text" placeholder="Full Name" value={form.leader_name} onChange={(e) => setForm({ ...form, leader_name: e.target.value })} required /></div>
                <div className="hwa-field"><label>Leader Email *</label><input type="email" placeholder="leader@college.edu" value={form.leader_email} onChange={(e) => setForm({ ...form, leader_email: e.target.value })} required /></div>
                <div className="hwa-field"><label>Leader Mobile *</label><input type="tel" placeholder="+91 9876543210" value={form.leader_mobile} onChange={(e) => setForm({ ...form, leader_mobile: e.target.value })} required /></div>
                <div className="hwa-field"><label>Institution *</label><input type="text" value={form.college_name} onChange={(e) => setForm({ ...form, college_name: e.target.value })} required /></div>
                <div className="hwa-field"><label>State</label><input type="text" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} /></div>
                <div className="hwa-field">
                  <label>Branch</label>
                  <select value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })}>
                    {['CSE', 'AI & ML', 'Data Science', 'IT', 'ECE', 'EEE', 'Mechanical', 'Civil', 'MCA', 'Other'].map((b) => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div className="hwa-field">
                  <label>Year of Study</label>
                  <select value={form.year_of_study} onChange={(e) => setForm({ ...form, year_of_study: e.target.value })}>
                    {['I Year', 'II Year', 'III Year', 'IV Year', 'PG / M.Tech / MCA'].map((y) => <option key={y}>{y}</option>)}
                  </select>
                </div>
                <div className="hwa-field"><label>Team Size (2–6)</label><input type="number" min="2" max="6" value={form.team_size} onChange={(e) => setForm({ ...form, team_size: Number(e.target.value) })} /></div>
              </div>

              <div className="hwa-grid-3">
                <div className="hwa-field">
                  <label>Hackathon Theme *</label>
                  <select value={initialTheme || form.theme_title} onChange={(e) => setForm({ ...form, theme_title: e.target.value })}>
                    {themes.map((t) => <option key={t.code} value={t.title}>{t.code} — {t.title}</option>)}
                  </select>
                </div>
                <div className="hwa-field"><label>GitHub Repo URL</label><input type="url" placeholder="https://github.com/..." value={form.github_url} onChange={(e) => setForm({ ...form, github_url: e.target.value })} /></div>
                <div className="hwa-field"><label>Demo Video URL</label><input type="url" placeholder="https://youtu.be/..." value={form.demo_video_url} onChange={(e) => setForm({ ...form, demo_video_url: e.target.value })} /></div>
                <div className="hwa-field"><label>Check-In Date</label><input type="date" value={form.preferred_check_in_date} onChange={(e) => setForm({ ...form, preferred_check_in_date: e.target.value })} /></div>
                <div className="hwa-field"><label>Check-In Time</label><input type="time" value={form.preferred_check_in_time} onChange={(e) => setForm({ ...form, preferred_check_in_time: e.target.value })} /></div>
                <div className="hwa-field">
                  <label>Team Badge Color</label>
                  <div className="hwa-color-row">
                    <input type="color" value={form.team_badge_color} onChange={(e) => setForm({ ...form, team_badge_color: e.target.value })} />
                    <span style={{ background: form.team_badge_color }}>{form.team_badge_color.toUpperCase()}</span>
                  </div>
                </div>
              </div>

              <div className="hwa-grid-2">
                <div className="hwa-field">
                  <label>Leader T-Shirt Size</label>
                  <div className="hwa-chips">
                    {['S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                      <label key={sz} className={`hwa-chip ${form.tshirt_size === sz ? 'is-on' : ''}`}>
                        <input type="radio" name="tshirt" checked={form.tshirt_size === sz} onChange={() => setForm({ ...form, tshirt_size: sz })} />
                        <span>{sz}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="hwa-field">
                  <div className="hwa-range-head"><label>Hackathon Experience</label><strong>{form.experience_level} / 10</strong></div>
                  <input type="range" min="1" max="10" value={form.experience_level} onChange={(e) => setForm({ ...form, experience_level: Number(e.target.value) })} />
                </div>
              </div>

              <div className="hwa-field">
                <label>Planned Tech Stack</label>
                <div className="hwa-chips">
                  {TECH_STACK.map((ts) => (
                    <label key={ts} className={`hwa-chip ${form.tech_stack.includes(ts) ? 'is-on' : ''}`}>
                      <input type="checkbox" checked={form.tech_stack.includes(ts)} onChange={() => setForm({ ...form, tech_stack: toggle(form.tech_stack, ts) })} />
                      <span>{ts}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="hwa-field">
                <label>Food / Dietary Preference</label>
                <div className="hwa-chips">
                  {DIETARY.map((d) => (
                    <label key={d} className={`hwa-chip ${form.dietary_prefs.includes(d) ? 'is-on' : ''}`}>
                      <input type="checkbox" checked={form.dietary_prefs.includes(d)} onChange={() => setForm({ ...form, dietary_prefs: toggle(form.dietary_prefs, d) })} />
                      <span>{d}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="hwa-grid-2">
                <label className="hwa-dropzone">
                  <input type="file" accept=".pdf,.ppt,.pptx,.doc,.docx" onChange={(e) => setDeck(e.target.files?.[0] || null)} />
                  <Upload size={18} />
                  <strong>{deck ? deck.name : 'Upload Pitch Deck (PDF/PPTX, max 5MB)'}</strong>
                  <span>Stored in Supabase codeforge-uploads</span>
                </label>
                <label className="hwa-dropzone">
                  <input type="file" accept="image/*,.pdf" onChange={(e) => setPhoto(e.target.files?.[0] || null)} />
                  <Upload size={18} />
                  <strong>{photo ? photo.name : 'Upload Team Photo / College ID'}</strong>
                  <span>Optional PNG, JPG, PDF</span>
                </label>
              </div>

              <div className="hwa-field">
                <label>Problem Statement &amp; Solution Pitch *</label>
                <textarea rows="3" placeholder="Describe what you'll build during the 48-hour sprint..." value={form.pitch_summary} onChange={(e) => setForm({ ...form, pitch_summary: e.target.value })} required />
              </div>

              <div className="hwa-toggles-row">
                <label className="hwa-toggle"><input type="checkbox" checked={form.hostel_required} onChange={(e) => setForm({ ...form, hostel_required: e.target.checked })} /><span className="hwa-track" /><span>Need free residential hostel</span></label>
                <label className="hwa-toggle"><input type="checkbox" checked={form.need_mentor} onChange={(e) => setForm({ ...form, need_mentor: e.target.checked })} /><span className="hwa-track" /><span>Assign mentor clinic</span></label>
                <label className="hwa-toggle"><input type="checkbox" checked={form.need_oracle_credits} onChange={(e) => setForm({ ...form, need_oracle_credits: e.target.checked })} /><span className="hwa-track" /><span>Request Oracle / OpenAI credits</span></label>
              </div>

              <div className="hwa-modal-foot">
                <span className="hwa-secure"><ShieldCheck size={15} /> Direct Supabase Sync</span>
                <button type="submit" className="btn-hwa-orange" disabled={saving}>
                  {saving ? <Loader2 size={15} className="spin" /> : null}
                  <span>{saving ? 'SUBMITTING...' : 'SUBMIT FREE REGISTRATION'}</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

/* =====================================================================
   2. SAFE ZERO-CREDENTIAL TEAM LOGIN MODAL
   ===================================================================== */
export function TeamLoginModal({ isOpen, onClose }) {
  const [teamId, setTeamId] = useState('')
  const [pass, setPass] = useState('')
  const [warned, setWarned] = useState(false)
  if (!isOpen) return null

  function handleSubmit(e) {
    e.preventDefault()
    setTeamId('')
    setPass('')
    setWarned(true)
  }

  return (
    <div className="hwa-backdrop" role="dialog" aria-modal="true" aria-label="Team Login Demo">
      <div className="hwa-modal narrow">
        <div className="hwa-modal-head">
          <div>
            <span className="hwa-mono-tag">■ TEAM PORTAL</span>
            <h2>TEAM LOGIN</h2>
          </div>
          <button type="button" className="hwa-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <div className="hwa-modal-body">
          {warned ? (
            <div className="hwa-warn-panel">
              <ShieldAlert size={28} className="ico-orange" />
              <h3>SIMULATED DEMO LOGIN ONLY</h3>
              <p>No team ID or password was transmitted or saved. Always verify the official URL <code>https://codeforge.adityauniversity.in</code>.</p>
              <a href="https://codeforge.adityauniversity.in" rel="noopener noreferrer" className="btn-hwa-orange full">
                GO TO OFFICIAL SITE <ExternalLink size={14} />
              </a>
            </div>
          ) : (
            <form className="hwa-form" onSubmit={handleSubmit} autoComplete="off">
              <div className="hwa-field"><label>Team Code</label><input type="text" placeholder="e.g., HWA-001" value={teamId} onChange={(e) => setTeamId(e.target.value)} /></div>
              <div className="hwa-field"><label>Access Code</label><input type="password" placeholder="Do not enter real password" value={pass} onChange={(e) => setPass(e.target.value)} autoComplete="new-password" /></div>
              <button type="submit" className="btn-hwa-orange full">SIGN IN (DEMO)</button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

/* =====================================================================
   3. HELP DESK MODAL (codeforge_help_tickets)
   ===================================================================== */
export function HelpDeskModal({ isOpen, onClose, onNotify }) {
  const [form, setForm] = useState({
    full_name: '', email: '', mobile: '', team_ref: '', category: 'Registration', urgency: 3, subject: '', message: '', whatsapp_updates: true,
  })
  const [saving, setSaving] = useState(false)
  if (!isOpen) return null

  async function submit(e) {
    e.preventDefault()
    setSaving(true)
    const ref = `HLP-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      const { error } = await supabase.from('codeforge_help_tickets').insert({ ticket_ref: ref, ...form, email: form.email.trim().toLowerCase() })
      if (error) throw error
      onNotify({ type: 'success', title: 'Help Desk Ticket Raised', message: `Ref: ${ref}` })
      onClose()
    } catch (err) {
      onNotify({ type: 'error', title: 'Ticket Error', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="hwa-backdrop" role="dialog" aria-modal="true" aria-label="Help Desk">
      <div className="hwa-modal narrow">
        <div className="hwa-modal-head">
          <div>
            <span className="hwa-mono-tag">■ 24/7 VOLUNTEER SUPPORT</span>
            <h2><Headphones size={18} /> HELP DESK</h2>
          </div>
          <button type="button" className="hwa-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <form className="hwa-modal-body hwa-form" onSubmit={submit}>
          <div className="hwa-grid-2">
            <div className="hwa-field"><label>Name *</label><input type="text" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required /></div>
            <div className="hwa-field"><label>Email *</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
            <div className="hwa-field"><label>Mobile</label><input type="tel" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} /></div>
            <div className="hwa-field"><label>Team Ref</label><input type="text" placeholder="HWA-..." value={form.team_ref} onChange={(e) => setForm({ ...form, team_ref: e.target.value })} /></div>
          </div>
          <div className="hwa-field">
            <label>Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option>Registration</option><option>Accommodation &amp; Travel</option><option>Cloud Credits</option><option>Rules &amp; Eligibility</option>
            </select>
          </div>
          <div className="hwa-field"><div className="hwa-range-head"><label>Urgency</label><strong>{form.urgency}/5</strong></div><input type="range" min="1" max="5" value={form.urgency} onChange={(e) => setForm({ ...form, urgency: Number(e.target.value) })} /></div>
          <div className="hwa-field"><label>Subject *</label><input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required /></div>
          <div className="hwa-field"><label>Message *</label><textarea rows="3" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required /></div>
          <button type="submit" className="btn-hwa-orange full" disabled={saving}>{saving ? 'SENDING...' : 'SUBMIT TICKET'}</button>
        </form>
      </div>
    </div>
  )
}

/* =====================================================================
   4. FEEDBACK & NEWSLETTER SECTION
   ===================================================================== */
export function HackFeedbackSection({ onNotify }) {
  const [fb, setFb] = useState({ is_anonymous: false, full_name: '', email: '', rating: 5, nps_score: 9, liked_aspects: ['Blueprint UI', 'Oracle & OpenAI Perks'], message: '' })
  const [file, setFile] = useState(null)
  const [fbBusy, setFbBusy] = useState(false)

  const [nl, setNl] = useState({ full_name: '', email: '', frequency: 'Instant Alerts', topics: ['HackWithAditya', 'Workshops'] })
  const [nlBusy, setNlBusy] = useState(false)

  async function sendFeedback(e) {
    e.preventDefault()
    if (!fb.message.trim()) return
    setFbBusy(true)
    const ref = `HFDB-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      let att = { url: null, name: null }
      if (file) att = await uploadCodeforgeFile(file, 'feedback')
      const { error } = await supabase.from('codeforge_feedback').insert({
        ticket_ref: ref, ...fb,
        full_name: fb.is_anonymous ? 'Anonymous' : fb.full_name || null,
        email: fb.is_anonymous ? null : fb.email || null,
        attachment_url: att.url, attachment_name: att.name,
      })
      if (error) throw error
      onNotify({ type: 'success', title: 'Feedback Logged', message: `Ref: ${ref}` })
      setFb({ ...fb, message: '' }); setFile(null)
    } catch (err) {
      onNotify({ type: 'error', title: 'Error', message: err.message })
    } finally { setFbBusy(false) }
  }

  async function sendNl(e) {
    e.preventDefault()
    if (!nl.email.trim()) return
    setNlBusy(true)
    try {
      const { error } = await supabase.from('codeforge_newsletter').insert({ ...nl, email: nl.email.trim().toLowerCase() })
      if (error && error.code === '23505') onNotify({ type: 'info', title: 'Already Subscribed', message: 'You are on the HWA-2026 alert list.' })
      else if (error) throw error
      else { onNotify({ type: 'success', title: 'Subscribed!', message: `Updates set for ${nl.email}.` }); setNl({ ...nl, full_name: '', email: '' }) }
    } catch (err) {
      onNotify({ type: 'error', title: 'Error', message: err.message })
    } finally { setNlBusy(false) }
  }

  return (
    <section className="hwa-section alt">
      <div className="hwa-container hwa-grid-2">
        <form className="hwa-card hwa-form" onSubmit={sendFeedback}>
          <span className="hwa-mono-tag">■ FEEDBACK // DB SYNC</span>
          <h3>Rate HackWithAditya Portal</h3>
          <div className="hwa-stars">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" onClick={() => setFb({ ...fb, rating: n })} aria-label={`${n} star`}>
                <Star size={21} fill={n <= fb.rating ? '#EE7428' : 'none'} color={n <= fb.rating ? '#EE7428' : '#94A3B8'} />
              </button>
            ))}
            <span>{fb.rating}/5</span>
          </div>
          <div className="hwa-field"><div className="hwa-range-head"><label>NPS (0–10)</label><strong>{fb.nps_score}/10</strong></div><input type="range" min="0" max="10" value={fb.nps_score} onChange={(e) => setFb({ ...fb, nps_score: Number(e.target.value) })} /></div>
          <div className="hwa-chips">
            {LIKED_OPTS.map((a) => (
              <label key={a} className={`hwa-chip ${fb.liked_aspects.includes(a) ? 'is-on' : ''}`}>
                <input type="checkbox" checked={fb.liked_aspects.includes(a)} onChange={() => setFb({ ...fb, liked_aspects: toggle(fb.liked_aspects, a) })} />
                <span>{a}</span>
              </label>
            ))}
          </div>
          <label className="hwa-toggle"><input type="checkbox" checked={fb.is_anonymous} onChange={(e) => setFb({ ...fb, is_anonymous: e.target.checked })} /><span className="hwa-track" /><span>Anonymous</span></label>
          {!fb.is_anonymous && (
            <div className="hwa-grid-2">
              <div className="hwa-field"><input type="text" placeholder="Name" value={fb.full_name} onChange={(e) => setFb({ ...fb, full_name: e.target.value })} /></div>
              <div className="hwa-field"><input type="email" placeholder="Email" value={fb.email} onChange={(e) => setFb({ ...fb, email: e.target.value })} /></div>
            </div>
          )}
          <div className="hwa-field"><textarea rows="2" placeholder="Your feedback..." value={fb.message} onChange={(e) => setFb({ ...fb, message: e.target.value })} required /></div>
          <div className="hwa-modal-foot">
            <label className="hwa-file-chip"><input type="file" accept=".pdf,image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} /><Upload size={14} /> {file ? file.name : 'Attach File'}</label>
            <button type="submit" className="btn-hwa-dark" disabled={fbBusy}><Send size={14} /> {fbBusy ? 'SENDING' : 'SUBMIT'}</button>
          </div>
        </form>

        <form className="hwa-card hwa-form dark" onSubmit={sendNl}>
          <span className="hwa-mono-tag">■ LIVE DISPATCH</span>
          <h3><Mail size={18} /> Hackathon Alerts &amp; Workshops</h3>
          <p className="hwa-dim">Get instant shortlist releases, mentor clinic links, and Oracle/OpenAI workshop invites.</p>
          <div className="hwa-field"><label>Name</label><input type="text" placeholder="Optional" value={nl.full_name} onChange={(e) => setNl({ ...nl, full_name: e.target.value })} /></div>
          <div className="hwa-field"><label>Email *</label><input type="email" placeholder="dev@college.edu" value={nl.email} onChange={(e) => setNl({ ...nl, email: e.target.value })} required /></div>
          <div className="hwa-chips">
            {['Instant Alerts', 'Daily Digest'].map((f) => (
              <label key={f} className={`hwa-chip dark ${nl.frequency === f ? 'is-on' : ''}`}>
                <input type="radio" name="nl-f" checked={nl.frequency === f} onChange={() => setNl({ ...nl, frequency: f })} />
                <span>{f}</span>
              </label>
            ))}
          </div>
          <button type="submit" className="btn-hwa-orange full" disabled={nlBusy}>{nlBusy ? 'SUBSCRIBING...' : 'SUBSCRIBE TO UPDATES'}</button>
        </form>
      </div>
    </section>
  )
}
