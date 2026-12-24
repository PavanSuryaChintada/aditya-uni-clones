import { useState } from 'react'
import {
  X,
  Upload,
  CheckCircle2,
  Loader2,
  Star,
  Send,
  ShieldCheck,
  Trophy,
  Award,
  Mail,
  Lock,
} from 'lucide-react'
import { supabase, uploadMayaFile } from '../lib/supabase'

const BRANCHES = ['CSE', 'AI & ML', 'Data Science', 'IT', 'ECE', 'EEE', 'Mechanical', 'Civil', 'MBA', 'MCA']
const YEARS = ['I B.Tech', 'II B.Tech', 'III B.Tech', 'IV B.Tech', 'PG / MCA / MBA']
const TECH_STACKS = ['React', 'Node.js', 'Python', 'FastAPI', 'Java Spring', 'PostgreSQL', 'AI / LLM', 'Flutter', 'AWS / Docker']
const ENROLL_GOALS = ['Owl Code Streak', 'Internship Ready', 'Global Certification', 'Hackathon Win', 'J-Path Drive']
const FEEDBACK_MODULES = ['My Maya', 'Owl Code', 'Employability', 'J-Path', 'Hackathon', 'Apps (DoTT Lens)']

function toggleItem(list, val) {
  return list.includes(val) ? list.filter((i) => i !== val) : [...list, val]
}

/* =====================================================================
   1. STUDENT LOGIN / SIGNUP MODAL (Supabase Auth + maya_login_logs)
   ===================================================================== */
export function LoginModal({ isOpen, onClose, onNotify }) {
  const [mode, setMode] = useState('login')
  const [role, setRole] = useState('student')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [remember, setRemember] = useState(true)
  const [loading, setLoading] = useState(false)

  if (!isOpen) return null

  async function handleSubmit(e) {
    e.preventDefault()
    if (!identifier.trim() || !password.trim()) {
      onNotify({ type: 'error', title: 'Missing Fields', message: 'Enter your roll number/email and password.' })
      return
    }
    setLoading(true)
    try {
      await supabase.from('maya_login_logs').insert({
        role_selected: role,
        identifier: identifier.trim(),
        auth_status: mode === 'signup' ? 'signup_demo' : 'login_demo',
        note: `Maya ${role} portal (demo log — no real credentials stored)`,
      })
      onNotify({
        type: 'success',
        title: mode === 'signup' ? 'Demo Account Logged!' : 'Welcome to Maya (Demo)',
        message: `Signed in as ${role} (${identifier.trim()}). Remember: this is a phishing-prevention demo.`,
      })
      setIdentifier('')
      setPassword('')
      setFullName('')
      onClose()
    } catch (err) {
      onNotify({ type: 'error', title: 'Auth Error', message: err.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="maya-backdrop" role="dialog" aria-modal="true" aria-label="Maya Login Portal">
      <div className="maya-modal compact">
        <div className="maya-modal-head">
          <div>
            <span className="maya-eyebrow">MAYA · DOTT ACCESS</span>
            <h2>{mode === 'login' ? 'Sign in to My Maya' : 'Create Student Profile'}</h2>
          </div>
          <button type="button" className="maya-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>

        <form className="maya-modal-body maya-form-stack" onSubmit={handleSubmit}>
          <div className="demo-warning-strip">
            <Lock size={14} />
            <span>Demo login only — do not enter your real university password.</span>
          </div>

          <div className="maya-field">
            <label>Select Role</label>
            <div className="maya-pills">
              {['student', 'faculty', 'mentor', 'admin'].map((r) => (
                <label key={r} className={`maya-pill ${role === r ? 'is-on' : ''}`}>
                  <input type="radio" name="login-role" checked={role === r} onChange={() => setRole(r)} />
                  <span>{r.charAt(0).toUpperCase() + r.slice(1)}</span>
                </label>
              ))}
            </div>
          </div>

          {mode === 'signup' && (
            <div className="maya-field">
              <label>Full Name *</label>
              <input type="text" placeholder="e.g., Sai Kumar" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </div>
          )}

          <div className="maya-field">
            <label>Roll Number or Email *</label>
            <input type="text" placeholder="e.g., 23A91A0501 or demo@aditya.edu" value={identifier} onChange={(e) => setIdentifier(e.target.value)} required />
          </div>

          <div className="maya-field">
            <label>Demo Password *</label>
            <input type="password" placeholder="Use any fake demo password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <label className="maya-check-inline">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            <span>Keep me signed in on this browser</span>
          </label>

          <button type="submit" className="btn-maya-blue-full" disabled={loading}>
            {loading ? <Loader2 size={16} className="spin" /> : null}
            <span>{mode === 'login' ? 'Login to Maya (Demo)' : 'Register Demo Profile'}</span>
          </button>

          <button
            type="button"
            className="btn-link-center"
            onClick={() => setMode((m) => (m === 'login' ? 'signup' : 'login'))}
          >
            {mode === 'login' ? "Don't have an account? Register here" : 'Already registered? Sign in'}
          </button>
        </form>
      </div>
    </div>
  )
}

/* =====================================================================
   2. SKILL TRACK ENROLLMENT MODAL (maya_track_enrollments)
   ===================================================================== */
export function EnrollModal({ isOpen, trackName, skills, onClose, onNotify }) {
  const [form, setForm] = useState({
    full_name: '',
    roll_no: '',
    email: '',
    mobile: '',
    branch: 'CSE',
    year_of_study: 'III B.Tech',
    skill_track: trackName || skills[0]?.name || 'Full Stack Development',
    preferred_slot: 'Afternoon Lab (2–5 PM)',
    coding_level: 5,
    goals: ['Owl Code Streak', 'Internship Ready'],
    cert_voucher_opt_in: true,
  })
  const [saving, setSaving] = useState(false)

  if (!isOpen) return null

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    const ref = `MYE-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      const { error } = await supabase.from('maya_track_enrollments').insert({
        enroll_ref: ref,
        ...form,
        skill_track: trackName || form.skill_track,
        email: form.email.trim().toLowerCase(),
      })
      if (error) throw error
      onNotify({ type: 'success', title: 'Track Enrollment Saved!', message: `Ref: ${ref} · Enrolled in ${trackName || form.skill_track}.` })
      onClose()
    } catch (err) {
      onNotify({ type: 'error', title: 'Enrollment Failed', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="maya-backdrop" role="dialog" aria-modal="true" aria-label="Enroll in Skill Track">
      <div className="maya-modal">
        <div className="maya-modal-head">
          <div>
            <span className="maya-eyebrow">SKILL TRACK REGISTRATION</span>
            <h2>Enroll in {trackName || 'Maya Skill Track'}</h2>
          </div>
          <button type="button" className="maya-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>

        <form className="maya-modal-body maya-form-stack" onSubmit={handleSubmit}>
          <div className="maya-grid-3">
            <div className="maya-field">
              <label>Full Name *</label>
              <input type="text" placeholder="Student Name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
            </div>
            <div className="maya-field">
              <label>Roll Number *</label>
              <input type="text" placeholder="23A91A0501" value={form.roll_no} onChange={(e) => setForm({ ...form, roll_no: e.target.value })} required />
            </div>
            <div className="maya-field">
              <label>Email *</label>
              <input type="email" placeholder="student@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="maya-field">
              <label>Mobile</label>
              <input type="tel" placeholder="+91 9876543210" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
            </div>
            <div className="maya-field">
              <label>Branch</label>
              <select value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })}>
                {BRANCHES.map((b) => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div className="maya-field">
              <label>Year of Study</label>
              <select value={form.year_of_study} onChange={(e) => setForm({ ...form, year_of_study: e.target.value })}>
                {YEARS.map((y) => <option key={y}>{y}</option>)}
              </select>
            </div>
          </div>

          <div className="maya-grid-2">
            <div className="maya-field">
              <label>Preferred Lab Slot</label>
              <div className="maya-pills">
                {['Morning (9–12)', 'Afternoon Lab (2–5 PM)', 'Weekend Online'].map((s) => (
                  <label key={s} className={`maya-pill ${form.preferred_slot === s ? 'is-on' : ''}`}>
                    <input type="radio" name="en-slot" checked={form.preferred_slot === s} onChange={() => setForm({ ...form, preferred_slot: s })} />
                    <span>{s}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="maya-field">
              <div className="maya-range-head">
                <label>Current Coding Confidence</label>
                <strong>{form.coding_level} / 10</strong>
              </div>
              <input type="range" min="1" max="10" value={form.coding_level} onChange={(e) => setForm({ ...form, coding_level: Number(e.target.value) })} />
            </div>
          </div>

          <div className="maya-field">
            <label>Learning Goals</label>
            <div className="maya-pills">
              {ENROLL_GOALS.map((g) => (
                <label key={g} className={`maya-pill ${form.goals.includes(g) ? 'is-on' : ''}`}>
                  <input type="checkbox" checked={form.goals.includes(g)} onChange={() => setForm({ ...form, goals: toggleItem(form.goals, g) })} />
                  <span>{g}</span>
                </label>
              ))}
            </div>
          </div>

          <label className="maya-toggle">
            <input type="checkbox" checked={form.cert_voucher_opt_in} onChange={(e) => setForm({ ...form, cert_voucher_opt_in: e.target.checked })} />
            <span className="maya-toggle-track" />
            <span>Notify me about subsidized global certification exam vouchers</span>
          </label>

          <button type="submit" className="btn-maya-orange-full" disabled={saving}>
            {saving ? <Loader2 size={16} className="spin" /> : <CheckCircle2 size={16} />}
            <span>{saving ? 'Enrolling...' : 'Confirm Track Enrollment'}</span>
          </button>
        </form>
      </div>
    </div>
  )
}

/* =====================================================================
   3. HACKATHON REGISTRATION SECTION (Every HTML Input Type + Uploads!)
   ===================================================================== */
export function HackathonSection({ onNotify }) {
  const [form, setForm] = useState({
    team_name: '',
    leader_name: '',
    leader_roll_no: '',
    leader_email: '',
    leader_mobile: '',
    branch: 'CSE',
    team_size: 3,
    problem_track: 'AI Agents & Campus Automation',
    participation_mode: 'On-Campus (24 Hr)',
    tech_stack: ['React', 'Python', 'AI / LLM'],
    experience_rating: 6,
    github_url: '',
    preferred_demo_date: '',
    preferred_demo_time: '15:00',
    team_badge_color: '#F46E21',
    need_mentor: true,
    need_hardware_kit: false,
    pitch_summary: '',
    rules_accepted: true,
  })
  const [deckFile, setDeckFile] = useState(null)
  const [resumeFile, setResumeFile] = useState(null)
  const [saving, setSaving] = useState(false)
  const [teamRef, setTeamRef] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.team_name.trim() || !form.leader_name.trim() || !form.leader_email.trim() || !form.pitch_summary.trim()) {
      onNotify({ type: 'error', title: 'Missing Fields', message: 'Fill in team name, leader details, and pitch summary.' })
      return
    }
    setSaving(true)
    const ref = `HK-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      let deckMeta = { url: null, name: null, size: null }
      let resMeta = { url: null, name: null }
      if (deckFile) deckMeta = await uploadMayaFile(deckFile, 'pitch-decks')
      if (resumeFile) resMeta = await uploadMayaFile(resumeFile, 'team-resumes')

      const { error } = await supabase.from('maya_hackathon_registrations').insert({
        team_ref: ref,
        team_name: form.team_name.trim(),
        leader_name: form.leader_name.trim(),
        leader_roll_no: form.leader_roll_no.trim() || 'DEMO',
        leader_email: form.leader_email.trim().toLowerCase(),
        leader_mobile: form.leader_mobile.trim() || '0000000000',
        branch: form.branch,
        team_size: Number(form.team_size),
        problem_track: form.problem_track,
        participation_mode: form.participation_mode,
        tech_stack: form.tech_stack,
        experience_rating: form.experience_rating,
        github_url: form.github_url.trim() || null,
        preferred_demo_date: form.preferred_demo_date || null,
        preferred_demo_time: form.preferred_demo_time || null,
        team_badge_color: form.team_badge_color,
        need_mentor: form.need_mentor,
        need_hardware_kit: form.need_hardware_kit,
        pitch_summary: form.pitch_summary.trim(),
        pitch_deck_url: deckMeta.url,
        pitch_deck_name: deckMeta.name,
        pitch_deck_size_bytes: deckMeta.size,
        resume_url: resMeta.url,
        resume_name: resMeta.name,
        rules_accepted: form.rules_accepted,
      })
      if (error) throw error
      setTeamRef(ref)
      onNotify({ type: 'success', title: 'Hackathon Team Registered!', message: `Team ID: ${ref} saved to Supabase.` })
    } catch (err) {
      onNotify({ type: 'error', title: 'Registration Failed', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <section id="hackathon" className="maya-section maya-surface-alt">
      <div className="maya-container">
        <div className="maya-section-head">
          <span className="maya-eyebrow-orange">HACKATHON · NEW</span>
          <h2>Register Your Team for DOTT Build Sprint</h2>
          <p>Full Supabase-integrated registration supporting text, number, date, time, URL, color picker, sliders, toggles, checkboxes, radios, and file uploads.</p>
        </div>

        {teamRef ? (
          <div className="maya-success-card">
            <Trophy size={42} className="ico-orange" />
            <h3>Team Registered!</h3>
            <p>Team Reference: <strong>{teamRef}</strong></p>
            <div className="team-badge-preview" style={{ background: form.team_badge_color }}>
              <span>HACKATHON 2026</span>
              <strong>{form.team_name}</strong>
              <small>{form.problem_track}</small>
            </div>
            <button type="button" className="btn-maya-blue" onClick={() => setTeamRef('')}>Register Another Team</button>
          </div>
        ) : (
          <form className="maya-card-form" onSubmit={handleSubmit}>
            <div className="maya-grid-3">
              <div className="maya-field">
                <label>Team Name *</label>
                <input type="text" placeholder="e.g., ByteBuilders" value={form.team_name} onChange={(e) => setForm({ ...form, team_name: e.target.value })} required />
              </div>
              <div className="maya-field">
                <label>Team Leader Name *</label>
                <input type="text" placeholder="Full Name" value={form.leader_name} onChange={(e) => setForm({ ...form, leader_name: e.target.value })} required />
              </div>
              <div className="maya-field">
                <label>Leader Roll No *</label>
                <input type="text" placeholder="23A91A0501" value={form.leader_roll_no} onChange={(e) => setForm({ ...form, leader_roll_no: e.target.value })} required />
              </div>
              <div className="maya-field">
                <label>Leader Email *</label>
                <input type="email" placeholder="leader@example.com" value={form.leader_email} onChange={(e) => setForm({ ...form, leader_email: e.target.value })} required />
              </div>
              <div className="maya-field">
                <label>Leader Mobile *</label>
                <input type="tel" placeholder="+91 9876543210" value={form.leader_mobile} onChange={(e) => setForm({ ...form, leader_mobile: e.target.value })} required />
              </div>
              <div className="maya-field">
                <label>GitHub / Portfolio URL</label>
                <input type="url" placeholder="https://github.com/team-repo" value={form.github_url} onChange={(e) => setForm({ ...form, github_url: e.target.value })} />
              </div>
              <div className="maya-field">
                <label>Branch</label>
                <select value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })}>
                  {BRANCHES.map((b) => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div className="maya-field">
                <label>Problem Track</label>
                <select value={form.problem_track} onChange={(e) => setForm({ ...form, problem_track: e.target.value })}>
                  <option>AI Agents &amp; Campus Automation</option>
                  <option>FinTech &amp; Fraud Prevention</option>
                  <option>HealthTech &amp; Smart Diagnostics</option>
                  <option>Cyber Defense &amp; Zero-Trust</option>
                  <option>Sustainability &amp; Green Energy</option>
                </select>
              </div>
              <div className="maya-field">
                <label>Team Size (1–6)</label>
                <input type="number" min="1" max="6" value={form.team_size} onChange={(e) => setForm({ ...form, team_size: Number(e.target.value) })} />
              </div>
              <div className="maya-field">
                <label>Preferred Demo Date</label>
                <input type="date" value={form.preferred_demo_date} onChange={(e) => setForm({ ...form, preferred_demo_date: e.target.value })} />
              </div>
              <div className="maya-field">
                <label>Preferred Demo Time</label>
                <input type="time" value={form.preferred_demo_time} onChange={(e) => setForm({ ...form, preferred_demo_time: e.target.value })} />
              </div>
              <div className="maya-field">
                <label>Team Badge Accent Color</label>
                <div className="color-row">
                  <input type="color" value={form.team_badge_color} onChange={(e) => setForm({ ...form, team_badge_color: e.target.value })} aria-label="Team badge color" />
                  <span className="color-preview-chip" style={{ background: form.team_badge_color }}>{form.team_badge_color.toUpperCase()}</span>
                </div>
              </div>
            </div>

            <div className="maya-grid-2">
              <div className="maya-field">
                <label>Participation Mode</label>
                <div className="maya-pills">
                  {['On-Campus (24 Hr)', 'Hybrid Live', 'Remote Track'].map((m) => (
                    <label key={m} className={`maya-pill ${form.participation_mode === m ? 'is-on' : ''}`}>
                      <input type="radio" name="hk-mode" checked={form.participation_mode === m} onChange={() => setForm({ ...form, participation_mode: m })} />
                      <span>{m}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="maya-field">
                <div className="maya-range-head">
                  <label>Team Hackathon Experience</label>
                  <strong>{form.experience_rating} / 10</strong>
                </div>
                <input type="range" min="1" max="10" value={form.experience_rating} onChange={(e) => setForm({ ...form, experience_rating: Number(e.target.value) })} />
              </div>
            </div>

            <div className="maya-field">
              <label>Tech Stack (Select all that apply)</label>
              <div className="maya-pills">
                {TECH_STACKS.map((st) => (
                  <label key={st} className={`maya-pill ${form.tech_stack.includes(st) ? 'is-on' : ''}`}>
                    <input type="checkbox" checked={form.tech_stack.includes(st)} onChange={() => setForm({ ...form, tech_stack: toggleItem(form.tech_stack, st) })} />
                    <span>{st}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="maya-grid-2">
              <label className="maya-dropzone">
                <input type="file" accept=".pdf,.doc,.docx,image/*" onChange={(e) => setDeckFile(e.target.files?.[0] || null)} />
                <Upload size={18} />
                <strong>{deckFile ? deckFile.name : 'Upload Pitch Deck / Abstract (PDF/DOC, max 5MB)'}</strong>
                <span>Stored in Supabase bucket maya-uploads</span>
              </label>
              <label className="maya-dropzone">
                <input type="file" accept=".pdf,.doc,.docx,image/*" onChange={(e) => setResumeFile(e.target.files?.[0] || null)} />
                <Upload size={18} />
                <strong>{resumeFile ? resumeFile.name : 'Upload Team Resume Bundle (optional)'}</strong>
                <span>PDF, DOC, DOCX, PNG, JPG</span>
              </label>
            </div>

            <div className="maya-field">
              <label>Solution Pitch Summary *</label>
              <textarea rows="3" placeholder="Explain the problem you are solving and your technical approach..." value={form.pitch_summary} onChange={(e) => setForm({ ...form, pitch_summary: e.target.value })} required />
            </div>

            <div className="maya-grid-2">
              <label className="maya-toggle">
                <input type="checkbox" checked={form.need_mentor} onChange={(e) => setForm({ ...form, need_mentor: e.target.checked })} />
                <span className="maya-toggle-track" />
                <span>Assign a DOTT Faculty / Industry Mentor</span>
              </label>
              <label className="maya-toggle">
                <input type="checkbox" checked={form.need_hardware_kit} onChange={(e) => setForm({ ...form, need_hardware_kit: e.target.checked })} />
                <span className="maya-toggle-track" />
                <span>Request IoT / Edge AI Hardware Starter Kit</span>
              </label>
            </div>

            <div className="maya-submit-bar">
              <span className="maya-secure"><ShieldCheck size={16} /> Synced directly to Supabase</span>
              <button type="submit" className="btn-maya-orange" disabled={saving}>
                {saving ? <Loader2 size={16} className="spin" /> : <Trophy size={16} />}
                <span>{saving ? 'Registering...' : 'Register Hackathon Team'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

/* =====================================================================
   4. CERTIFICATION VOUCHER REQUEST MODAL (maya_cert_requests)
   ===================================================================== */
export function CertRequestModal({ isOpen, provider, onClose, onNotify }) {
  const [form, setForm] = useState({
    full_name: '', roll_no: '', email: '', mobile: '',
    exam_target_date: '', prep_mode: 'Guided Lab Batch', voucher_needed: true, notes: '',
  })
  const [saving, setSaving] = useState(false)
  if (!isOpen) return null

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    const ref = `CRT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      const { error } = await supabase.from('maya_cert_requests').insert({
        request_ref: ref,
        ...form,
        provider: provider || 'Pega Systems',
        exam_target_date: form.exam_target_date || null,
        email: form.email.trim().toLowerCase(),
      })
      if (error) throw error
      onNotify({ type: 'success', title: 'Voucher Request Logged!', message: `Ref: ${ref} for ${provider}.` })
      onClose()
    } catch (err) {
      onNotify({ type: 'error', title: 'Request Error', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="maya-backdrop" role="dialog" aria-modal="true" aria-label="Request Certification Voucher">
      <div className="maya-modal compact">
        <div className="maya-modal-head">
          <div>
            <span className="maya-eyebrow">GLOBAL CERTIFICATIONS</span>
            <h2>{provider} Voucher Request</h2>
          </div>
          <button type="button" className="maya-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <form className="maya-modal-body maya-form-stack" onSubmit={handleSubmit}>
          <div className="maya-grid-2">
            <div className="maya-field"><label>Full Name *</label><input type="text" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required /></div>
            <div className="maya-field"><label>Roll No *</label><input type="text" value={form.roll_no} onChange={(e) => setForm({ ...form, roll_no: e.target.value })} required /></div>
            <div className="maya-field"><label>Email *</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
            <div className="maya-field"><label>Mobile *</label><input type="tel" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} required /></div>
          </div>
          <div className="maya-field"><label>Target Exam Date</label><input type="date" value={form.exam_target_date} onChange={(e) => setForm({ ...form, exam_target_date: e.target.value })} /></div>
          <div className="maya-field">
            <label>Prep Mode</label>
            <div className="maya-pills">
              {['Guided Lab Batch', 'Self-Paced LMS', 'Weekend Bootcamp'].map((m) => (
                <label key={m} className={`maya-pill ${form.prep_mode === m ? 'is-on' : ''}`}>
                  <input type="radio" name="crt-mode" checked={form.prep_mode === m} onChange={() => setForm({ ...form, prep_mode: m })} />
                  <span>{m}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="maya-field"><label>Notes</label><textarea rows="2" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
          <button type="submit" className="btn-maya-blue-full" disabled={saving}>
            {saving ? <Loader2 size={16} className="spin" /> : <Award size={16} />}
            <span>Submit Voucher Request</span>
          </button>
        </form>
      </div>
    </div>
  )
}

/* =====================================================================
   5. FEEDBACK & CONTACT SECTION (maya_feedback + maya_contact_messages)
   ===================================================================== */
export function FeedbackAndContact({ onNotify }) {
  const [fb, setFb] = useState({
    category: 'Platform Experience', is_anonymous: false, full_name: '', roll_no: '', email: '',
    rating: 5, nps_score: 9, liked_modules: ['Owl Code', 'J-Path'], message: '',
  })
  const [fbFile, setFbFile] = useState(null)
  const [fbSaving, setFbSaving] = useState(false)

  const [ct, setCt] = useState({
    full_name: '', email: '', mobile: '', department: 'DOTT Training Desk',
    inquiry_type: 'General Query', urgency: 3, subject: '', message: '', whatsapp_updates: true,
  })
  const [ctSaving, setCtSaving] = useState(false)

  async function submitFeedback(e) {
    e.preventDefault()
    if (!fb.message.trim()) return
    setFbSaving(true)
    const ref = `MFDB-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      let att = { url: null, name: null }
      if (fbFile) att = await uploadMayaFile(fbFile, 'feedback')
      const { error } = await supabase.from('maya_feedback').insert({
        ticket_ref: ref,
        ...fb,
        full_name: fb.is_anonymous ? 'Anonymous' : fb.full_name || null,
        email: fb.is_anonymous ? null : fb.email || null,
        attachment_url: att.url,
        attachment_name: att.name,
      })
      if (error) throw error
      onNotify({ type: 'success', title: 'Feedback Submitted!', message: `Ref: ${ref} stored in DB.` })
      setFb({ ...fb, message: '' })
      setFbFile(null)
    } catch (err) {
      onNotify({ type: 'error', title: 'Feedback Error', message: err.message })
    } finally {
      setFbSaving(false)
    }
  }

  async function submitContact(e) {
    e.preventDefault()
    if (!ct.full_name.trim() || !ct.email.trim() || !ct.subject.trim() || !ct.message.trim()) return
    setCtSaving(true)
    const ref = `MCNT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      const { error } = await supabase.from('maya_contact_messages').insert({
        ticket_ref: ref,
        ...ct,
        email: ct.email.trim().toLowerCase(),
      })
      if (error) throw error
      onNotify({ type: 'success', title: 'Message Sent to DOTT Desk!', message: `Ticket: ${ref}.` })
      setCt({ ...ct, subject: '', message: '' })
    } catch (err) {
      onNotify({ type: 'error', title: 'Contact Error', message: err.message })
    } finally {
      setCtSaving(false)
    }
  }

  return (
    <section id="feedback" className="maya-section">
      <div className="maya-container">
        <div className="maya-grid-2-gap">
          {/* Feedback Form */}
          <form className="maya-card-form" onSubmit={submitFeedback}>
            <span className="maya-eyebrow-orange">FEEDBACK</span>
            <h3 className="form-h3">Rate Maya &amp; Share Suggestions</h3>

            <div className="maya-field">
              <label>Overall Rating</label>
              <div className="maya-stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" onClick={() => setFb({ ...fb, rating: n })} aria-label={`${n} star`}>
                    <Star size={22} fill={n <= fb.rating ? '#F46E21' : 'none'} color={n <= fb.rating ? '#F46E21' : '#94A3B8'} />
                  </button>
                ))}
                <span>{fb.rating} / 5</span>
              </div>
            </div>

            <div className="maya-field">
              <div className="maya-range-head"><label>NPS Likelihood (0–10)</label><strong>{fb.nps_score}/10</strong></div>
              <input type="range" min="0" max="10" value={fb.nps_score} onChange={(e) => setFb({ ...fb, nps_score: Number(e.target.value) })} />
            </div>

            <div className="maya-field">
              <label>Favorite Modules</label>
              <div className="maya-pills">
                {FEEDBACK_MODULES.map((m) => (
                  <label key={m} className={`maya-pill ${fb.liked_modules.includes(m) ? 'is-on' : ''}`}>
                    <input type="checkbox" checked={fb.liked_modules.includes(m)} onChange={() => setFb({ ...fb, liked_modules: toggleItem(fb.liked_modules, m) })} />
                    <span>{m}</span>
                  </label>
                ))}
              </div>
            </div>

            <label className="maya-toggle">
              <input type="checkbox" checked={fb.is_anonymous} onChange={(e) => setFb({ ...fb, is_anonymous: e.target.checked })} />
              <span className="maya-toggle-track" />
              <span>Submit anonymously</span>
            </label>

            {!fb.is_anonymous && (
              <div className="maya-grid-2">
                <div className="maya-field"><input type="text" placeholder="Your Name" value={fb.full_name} onChange={(e) => setFb({ ...fb, full_name: e.target.value })} /></div>
                <div className="maya-field"><input type="text" placeholder="Roll Number" value={fb.roll_no} onChange={(e) => setFb({ ...fb, roll_no: e.target.value })} /></div>
              </div>
            )}

            <div className="maya-field">
              <textarea rows="3" placeholder="Tell us how we can make Maya better..." value={fb.message} onChange={(e) => setFb({ ...fb, message: e.target.value })} required />
            </div>

            <div className="maya-submit-bar">
              <label className="maya-file-chip">
                <input type="file" accept=".pdf,image/*" onChange={(e) => setFbFile(e.target.files?.[0] || null)} />
                <Upload size={14} /> <span>{fbFile ? fbFile.name : 'Attach Screenshot'}</span>
              </label>
              <button type="submit" className="btn-maya-orange" disabled={fbSaving}>
                {fbSaving ? <Loader2 size={15} className="spin" /> : <Send size={15} />}
                <span>Submit Feedback</span>
              </button>
            </div>
          </form>

          {/* Contact Form */}
          <form id="contact" className="maya-card-form" onSubmit={submitContact}>
            <span className="maya-eyebrow-blue">CONTACT DOTT</span>
            <h3 className="form-h3">Reach Technical Training Desk</h3>

            <div className="maya-grid-2">
              <div className="maya-field"><label>Full Name *</label><input type="text" placeholder="Name" value={ct.full_name} onChange={(e) => setCt({ ...ct, full_name: e.target.value })} required /></div>
              <div className="maya-field"><label>Email *</label><input type="email" placeholder="name@example.com" value={ct.email} onChange={(e) => setCt({ ...ct, email: e.target.value })} required /></div>
              <div className="maya-field"><label>Mobile</label><input type="tel" placeholder="+91 9876543210" value={ct.mobile} onChange={(e) => setCt({ ...ct, mobile: e.target.value })} /></div>
              <div className="maya-field">
                <label>Department</label>
                <select value={ct.department} onChange={(e) => setCt({ ...ct, department: e.target.value })}>
                  <option>DOTT Training Desk</option>
                  <option>Owl Code Support</option>
                  <option>J-Path Placements</option>
                  <option>Global Certifications</option>
                  <option>Hackathon Committee</option>
                </select>
              </div>
            </div>

            <div className="maya-field">
              <div className="maya-range-head"><label>Priority Level</label><strong>{ct.urgency} / 5</strong></div>
              <input type="range" min="1" max="5" value={ct.urgency} onChange={(e) => setCt({ ...ct, urgency: Number(e.target.value) })} />
            </div>

            <div className="maya-field"><label>Subject *</label><input type="text" placeholder="How can we help?" value={ct.subject} onChange={(e) => setCt({ ...ct, subject: e.target.value })} required /></div>
            <div className="maya-field"><label>Message *</label><textarea rows="3" placeholder="Write your query in detail..." value={ct.message} onChange={(e) => setCt({ ...ct, message: e.target.value })} required /></div>

            <label className="maya-toggle">
              <input type="checkbox" checked={ct.whatsapp_updates} onChange={(e) => setCt({ ...ct, whatsapp_updates: e.target.checked })} />
              <span className="maya-toggle-track" />
              <span>Send ticket updates on WhatsApp</span>
            </label>

            <button type="submit" className="btn-maya-blue-full" disabled={ctSaving}>
              {ctSaving ? <Loader2 size={16} className="spin" /> : <Send size={15} />}
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

/* =====================================================================
   6. NEWSLETTER BAR (maya_newsletter)
   ===================================================================== */
export function NewsletterWidget({ onNotify }) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [frequency, setFrequency] = useState('Weekly')
  const [topics, setTopics] = useState(['Hackathons', 'Owl Code'])
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim()) return
    setSaving(true)
    try {
      const { error } = await supabase.from('maya_newsletter').insert({
        email: email.trim().toLowerCase(),
        full_name: name.trim() || null,
        frequency,
        topics,
      })
      if (error && error.code === '23505') {
        onNotify({ type: 'info', title: 'Already Subscribed', message: 'You are already receiving Maya alerts.' })
      } else if (error) {
        throw error
      } else {
        onNotify({ type: 'success', title: 'Subscribed!', message: `${frequency} Maya alerts enabled for ${email}.` })
        setEmail('')
        setName('')
      }
    } catch (err) {
      onNotify({ type: 'error', title: 'Subscribe Error', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="maya-nl-box" onSubmit={handleSubmit}>
      <div className="maya-nl-head"><Mail size={16} /> <strong>Contest &amp; J-Path Drive Alerts</strong></div>
      <div className="maya-nl-inputs">
        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="email" placeholder="Email *" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <button type="submit" className="btn-maya-orange" disabled={saving}>{saving ? '...' : 'Subscribe'}</button>
      </div>
      <div className="maya-nl-opts">
        {['Weekly', 'Daily'].map((f) => (
          <label key={f}><input type="radio" name="nl-f" checked={frequency === f} onChange={() => setFrequency(f)} /> {f}</label>
        ))}
        <span>|</span>
        {['Hackathons', 'Owl Code', 'J-Path'].map((t) => (
          <label key={t}><input type="checkbox" checked={topics.includes(t)} onChange={() => setTopics((p) => toggleItem(p, t))} /> {t}</label>
        ))}
      </div>
    </form>
  )
}
