import { useState } from 'react'
import {
  Check,
  Loader2,
  Upload,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  X,
  Download,
  HelpCircle,
  ShieldCheck,
} from 'lucide-react'
import { supabase, uploadIgniteFile } from './lib/supabase'

const DEPARTMENTS = ['CSE', 'AI & ML', 'Data Science', 'IT', 'ECE', 'EEE', 'Mechanical', 'Civil', 'MCA', 'Other']
const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'PG / MCA']
const LANG_OPTIONS = ['C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'Go']
const TRACK_OPTIONS = ['DSA & CP', 'Web Full Stack', 'AI / GenAI', 'Cloud & DevOps', 'Cyber Security', 'Mobile (Flutter)']
const BATCH_SLOTS = ['Morning Lab (9:00 – 11:30 AM)', 'Afternoon Lab (2:00 – 4:30 PM)', 'Evening Online (6:00 – 8:00 PM)']

function toggle(arr, val) {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]
}

function AdityaTopLogo() {
  const rays = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <div className="ig-logo" aria-label="Aditya University">
      <svg width="46" height="46" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <circle cx="50" cy="50" r="46" stroke="#184C82" strokeWidth="2.6" fill="#FFFFFF" />
        <circle cx="50" cy="50" r="39" stroke="#184C82" strokeWidth="1.2" strokeDasharray="3 2" />
        <circle cx="50" cy="50" r="31" stroke="#184C82" strokeWidth="1.6" />
        <circle cx="50" cy="50" r="20" stroke="#EC6B22" strokeWidth="1.6" fill="#FFF4EC" />
        {rays.map((deg) => (
          <line
            key={deg}
            x1="50" y1="26" x2="50" y2="33"
            stroke="#EC6B22" strokeWidth="2.5" strokeLinecap="round"
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="10" fill="#EC6B22" />
        <path d="M50 41L53 47L59 50L53 53L50 59L47 53L41 50L47 47Z" fill="#FFFFFF" />
      </svg>
      <div className="ig-logo-text">
        <span className="ig-logo-top">ADITYA</span>
        <span className="ig-logo-sub">UNIVERSITY</span>
      </div>
    </div>
  )
}

function downloadPass(reg) {
  const txt = [
    '================================================',
    '   ADITYA UNIVERSITY — IGNITE CODER PASS',
    '================================================',
    `  Registration ID : ${reg.reg_ref}`,
    `  Roll Number     : ${reg.roll_number}`,
    `  Student Name    : ${reg.full_name}`,
    `  Department      : ${reg.department} (Sec ${reg.section}) · ${reg.year_of_study}`,
    `  Primary Lang    : ${reg.primary_language} (${reg.skill_level})`,
    `  Batch Slot      : ${reg.batch_slot}`,
    `  Tracks          : ${(reg.tracks_selected || []).join(', ')}`,
    '  Status          : Verified & Registered',
    '================================================',
  ].join('\n')
  const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `IgniteCoder-${reg.reg_ref}.txt`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function App() {
  const [step, setStep] = useState(1) // 1 Student | 2 Verify | 3 Complete
  const [rollNumber, setRollNumber] = useState('')
  const [lookupBusy, setLookupBusy] = useState(false)
  const [lookupHit, setLookupHit] = useState(false)

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    mobile: '',
    date_of_birth: '',
    department: 'CSE',
    section: 'A',
    year_of_study: '1st Year',
    cgpa: '',
    primary_language: 'Python',
    skill_level: 'Beginner',
    batch_slot: BATCH_SLOTS[1],
    preferred_date: '',
    preferred_time: '14:00',
    tracks_selected: ['DSA & CP', 'Web Full Stack'],
    languages_known: ['Python', 'C'],
    confidence_rating: 6,
    github_url: '',
    leetcode_url: '',
    badge_color: '#0052A3',
    has_laptop: true,
    need_mentorship: true,
    whatsapp_updates: true,
    goals: '',
    consent_accepted: true,
  })
  const [idFile, setIdFile] = useState(null)
  const [resumeFile, setResumeFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [completedReg, setCompletedReg] = useState(null)

  const [helpOpen, setHelpOpen] = useState(false)
  const [helpForm, setHelpForm] = useState({
    roll_number: '', full_name: '', email: '', issue_type: 'Roll Number Not Found', urgency: 3, message: '',
  })
  const [helpBusy, setHelpBusy] = useState(false)
  const [toast, setToast] = useState(null)

  function showToast(type, title, message) {
    setToast({ type, title, message })
    setTimeout(() => setToast(null), 4500)
  }

  async function handleStep1(e) {
    e.preventDefault()
    const clean = rollNumber.trim().toUpperCase()
    if (clean.length < 6) {
      showToast('error', 'Invalid Roll Number', 'Please enter a valid roll number (e.g., 26BAUCQCS999).')
      return
    }
    setLookupBusy(true)
    setRollNumber(clean)
    try {
      const { data } = await supabase
        .from('ignitecoder_students')
        .select('*')
        .eq('roll_number', clean)
        .maybeSingle()

      if (data) {
        setLookupHit(true)
        setForm((prev) => ({
          ...prev,
          full_name: data.full_name || prev.full_name,
          email: data.email || prev.email,
          mobile: data.mobile || prev.mobile,
          department: data.department || prev.department,
          section: data.section || prev.section,
          year_of_study: data.year_of_study || prev.year_of_study,
          cgpa: data.cgpa ?? prev.cgpa,
        }))
        showToast('success', 'Student Record Found', `Verified ${data.full_name} (${data.department}).`)
      } else {
        setLookupHit(false)
        showToast('info', 'New Roll Number', 'Record not pre-seeded — please complete your details below.')
      }
      setStep(2)
    } catch {
      setStep(2)
    } finally {
      setLookupBusy(false)
    }
  }

  async function handleStep2Submit(e) {
    e.preventDefault()
    if (!form.full_name.trim() || !form.email.trim() || !form.mobile.trim()) {
      showToast('error', 'Missing Required Fields', 'Please fill in Full Name, Email, and Mobile Number.')
      return
    }
    if (!form.consent_accepted) {
      showToast('error', 'Confirmation Required', 'Please confirm your details are accurate.')
      return
    }

    setSubmitting(true)
    const ref = `IGC-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      let idMeta = { url: null, name: null, size: null }
      let resMeta = { url: null, name: null }
      if (idFile) idMeta = await uploadIgniteFile(idFile, 'ids')
      if (resumeFile) resMeta = await uploadIgniteFile(resumeFile, 'resumes')

      const payload = {
        reg_ref: ref,
        roll_number: rollNumber,
        full_name: form.full_name.trim(),
        email: form.email.trim().toLowerCase(),
        mobile: form.mobile.trim(),
        date_of_birth: form.date_of_birth || null,
        department: form.department,
        section: form.section,
        year_of_study: form.year_of_study,
        cgpa: form.cgpa ? Number(form.cgpa) : null,
        primary_language: form.primary_language,
        skill_level: form.skill_level,
        batch_slot: form.batch_slot,
        preferred_date: form.preferred_date || null,
        preferred_time: form.preferred_time || null,
        tracks_selected: form.tracks_selected,
        languages_known: form.languages_known,
        confidence_rating: form.confidence_rating,
        github_url: form.github_url.trim() || null,
        leetcode_url: form.leetcode_url.trim() || null,
        badge_color: form.badge_color,
        has_laptop: form.has_laptop,
        need_mentorship: form.need_mentorship,
        whatsapp_updates: form.whatsapp_updates,
        goals: form.goals.trim() || null,
        id_card_url: idMeta.url,
        id_card_name: idMeta.name,
        id_card_size_bytes: idMeta.size,
        resume_url: resMeta.url,
        resume_name: resMeta.name,
        consent_accepted: form.consent_accepted,
      }

      const { error } = await supabase.from('ignitecoder_registrations').insert(payload)
      if (error) throw error

      setCompletedReg(payload)
      setStep(3)
      showToast('success', 'Registration Complete!', `Saved to Supabase. Pass ID: ${ref}`)
    } catch (err) {
      showToast('error', 'Submission Failed', err.message)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleHelpSubmit(e) {
    e.preventDefault()
    if (!helpForm.full_name.trim() || !helpForm.email.trim() || !helpForm.message.trim()) return
    setHelpBusy(true)
    const ref = `IGH-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      const { error } = await supabase.from('ignitecoder_help_requests').insert({
        ticket_ref: ref,
        roll_number: (helpForm.roll_number || rollNumber || 'UNKNOWN').toUpperCase(),
        full_name: helpForm.full_name.trim(),
        email: helpForm.email.trim().toLowerCase(),
        issue_type: helpForm.issue_type,
        urgency: helpForm.urgency,
        message: helpForm.message.trim(),
      })
      if (error) throw error
      showToast('success', 'Help Ticket Submitted', `Ref: ${ref}. Department desk will contact you.`)
      setHelpOpen(false)
      setHelpForm({ roll_number: '', full_name: '', email: '', issue_type: 'Roll Number Not Found', urgency: 3, message: '' })
    } catch (err) {
      showToast('error', 'Error', err.message)
    } finally {
      setHelpBusy(false)
    }
  }

  function resetFlow() {
    setStep(1)
    setRollNumber('')
    setLookupHit(false)
    setCompletedReg(null)
    setIdFile(null)
    setResumeFile(null)
  }

  return (
    <div className="ig-page">
      <main className="ig-shell">
        {/* Top Brand Logo (exact position aligned to registration container) */}
        <div className="ig-brand-row">
          <AdityaTopLogo />
        </div>

        {/* Orange Heading */}
        <h1 className="ig-page-title">Ignite Coder Registration Form</h1>

        {/* 3-Step Progress Indicator */}
        <ol className="ig-stepper" aria-label="Registration steps">
          <li className={`ig-step ${step === 1 ? 'is-current' : step > 1 ? 'is-done' : ''}`}>
            <span className="ig-step-num">{step > 1 ? <Check size={13} strokeWidth={3} /> : '1'}</span>
            <span className="ig-step-lbl">Student</span>
          </li>
          <span className={`ig-step-line ${step > 1 ? 'is-done' : ''}`} aria-hidden="true" />
          <li className={`ig-step ${step === 2 ? 'is-current' : step > 2 ? 'is-done' : ''}`}>
            <span className="ig-step-num">{step > 2 ? <Check size={13} strokeWidth={3} /> : '2'}</span>
            <span className="ig-step-lbl">Verify</span>
          </li>
          <span className={`ig-step-line ${step > 2 ? 'is-done' : ''}`} aria-hidden="true" />
          <li className={`ig-step ${step === 3 ? 'is-current' : ''}`}>
            <span className="ig-step-num">3</span>
            <span className="ig-step-lbl">Complete</span>
          </li>
        </ol>

        {/* STEP 1 — EXACT SCREENSHOT CARD */}
        {step === 1 && (
          <section className="ig-card" aria-label="Student Roll Number Lookup">
            <h2 className="ig-card-title">Student Registration</h2>
            <p className="ig-card-sub">
              Enter your roll number to confirm your registration details.
            </p>

            <form className="ig-form-step1" onSubmit={handleStep1}>
              <label htmlFor="ig-roll" className="ig-label">Roll Number</label>
              <input
                id="ig-roll"
                type="text"
                className="ig-input-hero"
                placeholder="e.g. 26BAUCQCS999"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                autoFocus
                required
              />

              <button type="submit" className="ig-btn-blue" disabled={lookupBusy}>
                {lookupBusy ? (
                  <>
                    <Loader2 size={16} className="spin" />
                    <span>Checking...</span>
                  </>
                ) : (
                  'Continue'
                )}
              </button>
            </form>
          </section>
        )}

        {/* STEP 2 — VERIFY & COMPLETE ALL DB-INTEGRATED INPUT TYPES */}
        {step === 2 && (
          <section className="ig-card is-wide" aria-label="Verify Student Details">
            <div className="ig-verify-head">
              <div>
                <h2 className="ig-card-title">Verify &amp; Complete Details</h2>
                <p className="ig-card-sub">
                  Roll Number: <strong>{rollNumber}</strong>{' '}
                  {lookupHit ? (
                    <span className="ig-found-pill">Record Matched</span>
                  ) : (
                    <span className="ig-new-pill">New Entry</span>
                  )}
                </p>
              </div>
              <button type="button" className="ig-back-link" onClick={() => setStep(1)}>
                <ArrowLeft size={14} /> Change Roll No
              </button>
            </div>

            <form className="ig-form-full" onSubmit={handleStep2Submit}>
              <div className="ig-grid-3">
                <div className="ig-field"><label>Full Name *</label><input type="text" placeholder="Student Name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required /></div>
                <div className="ig-field"><label>College Email *</label><input type="email" placeholder="student@adityauniversity.in" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
                <div className="ig-field"><label>Mobile Number *</label><input type="tel" placeholder="+91 9876543210" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} required /></div>
                <div className="ig-field"><label>Date of Birth</label><input type="date" value={form.date_of_birth} onChange={(e) => setForm({ ...form, date_of_birth: e.target.value })} /></div>
                <div className="ig-field">
                  <label>Department</label>
                  <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
                    {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div className="ig-field">
                  <label>Year of Study</label>
                  <select value={form.year_of_study} onChange={(e) => setForm({ ...form, year_of_study: e.target.value })}>
                    {YEARS.map((y) => <option key={y}>{y}</option>)}
                  </select>
                </div>
                <div className="ig-field"><label>Section</label><input type="text" maxLength={3} placeholder="A" value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value.toUpperCase() })} /></div>
                <div className="ig-field"><label>Current CGPA</label><input type="number" step="0.01" min="0" max="10" placeholder="8.75" value={form.cgpa} onChange={(e) => setForm({ ...form, cgpa: e.target.value })} /></div>
                <div className="ig-field">
                  <label>Primary Language</label>
                  <select value={form.primary_language} onChange={(e) => setForm({ ...form, primary_language: e.target.value })}>
                    {LANG_OPTIONS.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </div>
              </div>

              <div className="ig-grid-3">
                <div className="ig-field"><label>GitHub Profile URL</label><input type="url" placeholder="https://github.com/..." value={form.github_url} onChange={(e) => setForm({ ...form, github_url: e.target.value })} /></div>
                <div className="ig-field"><label>LeetCode / CodeChef URL</label><input type="url" placeholder="https://leetcode.com/..." value={form.leetcode_url} onChange={(e) => setForm({ ...form, leetcode_url: e.target.value })} /></div>
                <div className="ig-field">
                  <label>Coder Pass Accent</label>
                  <div className="ig-color-row">
                    <input type="color" value={form.badge_color} onChange={(e) => setForm({ ...form, badge_color: e.target.value })} aria-label="Badge accent color" />
                    <span style={{ background: form.badge_color }}>{form.badge_color.toUpperCase()}</span>
                  </div>
                </div>
                <div className="ig-field"><label>Preferred Onboarding Date</label><input type="date" value={form.preferred_date} onChange={(e) => setForm({ ...form, preferred_date: e.target.value })} /></div>
                <div className="ig-field"><label>Preferred Onboarding Time</label><input type="time" value={form.preferred_time} onChange={(e) => setForm({ ...form, preferred_time: e.target.value })} /></div>
                <div className="ig-field">
                  <div className="ig-range-head"><label>Coding Confidence</label><strong>{form.confidence_rating}/10</strong></div>
                  <input type="range" min="1" max="10" value={form.confidence_rating} onChange={(e) => setForm({ ...form, confidence_rating: Number(e.target.value) })} />
                </div>
              </div>

              <div className="ig-grid-2">
                <div className="ig-field">
                  <label>Current Skill Level</label>
                  <div className="ig-pills">
                    {['Beginner', 'Intermediate', 'Advanced'].map((lv) => (
                      <label key={lv} className={`ig-pill ${form.skill_level === lv ? 'is-on' : ''}`}>
                        <input type="radio" name="skill-lv" checked={form.skill_level === lv} onChange={() => setForm({ ...form, skill_level: lv })} />
                        <span>{lv}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="ig-field">
                  <label>Preferred Lab Slot</label>
                  <select value={form.batch_slot} onChange={(e) => setForm({ ...form, batch_slot: e.target.value })}>
                    {BATCH_SLOTS.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="ig-field">
                <label>Learning Tracks Interested In</label>
                <div className="ig-pills">
                  {TRACK_OPTIONS.map((tr) => (
                    <label key={tr} className={`ig-pill ${form.tracks_selected.includes(tr) ? 'is-on' : ''}`}>
                      <input type="checkbox" checked={form.tracks_selected.includes(tr)} onChange={() => setForm({ ...form, tracks_selected: toggle(form.tracks_selected, tr) })} />
                      <span>{tr}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="ig-field">
                <label>Languages Known</label>
                <div className="ig-pills">
                  {LANG_OPTIONS.map((ln) => (
                    <label key={ln} className={`ig-pill ${form.languages_known.includes(ln) ? 'is-on' : ''}`}>
                      <input type="checkbox" checked={form.languages_known.includes(ln)} onChange={() => setForm({ ...form, languages_known: toggle(form.languages_known, ln) })} />
                      <span>{ln}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="ig-grid-2">
                <label className="ig-dropzone">
                  <input type="file" accept=".pdf,image/*" onChange={(e) => setIdFile(e.target.files?.[0] || null)} />
                  <Upload size={18} />
                  <strong>{idFile ? idFile.name : 'Upload College ID Card (optional)'}</strong>
                  <span>PDF, JPG, PNG · max 5MB → ignitecoder-uploads</span>
                </label>
                <label className="ig-dropzone">
                  <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setResumeFile(e.target.files?.[0] || null)} />
                  <Upload size={18} />
                  <strong>{resumeFile ? resumeFile.name : 'Upload Resume (optional)'}</strong>
                  <span>PDF, DOC, DOCX · max 5MB</span>
                </label>
              </div>

              <div className="ig-field">
                <label>Coding Goals / Expectations</label>
                <textarea rows="2" placeholder="What do you want to achieve with Ignite Coder this semester?" value={form.goals} onChange={(e) => setForm({ ...form, goals: e.target.value })} />
              </div>

              <div className="ig-toggles-row">
                <label className="ig-toggle"><input type="checkbox" checked={form.has_laptop} onChange={(e) => setForm({ ...form, has_laptop: e.target.checked })} /><span className="ig-track" /><span>Bringing personal laptop</span></label>
                <label className="ig-toggle"><input type="checkbox" checked={form.need_mentorship} onChange={(e) => setForm({ ...form, need_mentorship: e.target.checked })} /><span className="ig-track" /><span>Assign senior peer mentor</span></label>
                <label className="ig-toggle"><input type="checkbox" checked={form.whatsapp_updates} onChange={(e) => setForm({ ...form, whatsapp_updates: e.target.checked })} /><span className="ig-track" /><span>Receive lab alerts on WhatsApp</span></label>
              </div>

              <label className="ig-consent">
                <input type="checkbox" checked={form.consent_accepted} onChange={(e) => setForm({ ...form, consent_accepted: e.target.checked })} required />
                <span>I confirm that my roll number and registration details above are accurate.</span>
              </label>

              <div className="ig-submit-row">
                <span className="ig-secure"><ShieldCheck size={15} /> Stored in Supabase</span>
                <div className="ig-btn-group">
                  <button type="button" className="ig-btn-ghost" onClick={() => setStep(1)}>Back</button>
                  <button type="submit" className="ig-btn-blue auto" disabled={submitting}>
                    {submitting ? <Loader2 size={16} className="spin" /> : null}
                    <span>{submitting ? 'Submitting...' : 'Confirm & Complete Registration'}</span>
                  </button>
                </div>
              </div>
            </form>
          </section>
        )}

        {/* STEP 3 — COMPLETE */}
        {step === 3 && completedReg && (
          <section className="ig-card is-complete" aria-label="Registration Completed">
            <div className="ig-success-circle">
              <Check size={30} strokeWidth={3} />
            </div>
            <h2 className="ig-card-title">Registration Complete!</h2>
            <p className="ig-card-sub">
              Your Ignite Coder enrollment has been saved to the database.
            </p>

            <div className="ig-pass-card" style={{ background: completedReg.badge_color || '#0052A3' }}>
              <span className="pass-eyebrow">IGNITE CODER PASS · ADITYA UNIVERSITY</span>
              <strong>{completedReg.full_name}</strong>
              <span className="pass-roll">{completedReg.roll_number} · {completedReg.department} ({completedReg.year_of_study})</span>
              <div className="pass-foot">
                <span>ID: <strong>{completedReg.reg_ref}</strong></span>
                <span>{completedReg.primary_language}</span>
              </div>
            </div>

            <div className="ig-complete-actions">
              <button type="button" className="ig-btn-blue" onClick={() => downloadPass(completedReg)}>
                <Download size={15} /> Download Coder Pass
              </button>
              <button type="button" className="ig-btn-ghost full" onClick={resetFlow}>
                Register Another Student
              </button>
            </div>
          </section>
        )}

        {/* Bottom Help Link (Matches Screenshot) */}
        <p className="ig-help-line">
          Need help?{' '}
          <button type="button" className="ig-help-trigger" onClick={() => setHelpOpen(true)}>
            Contact your department office
          </button>{' '}
          with your roll number.
        </p>
      </main>

      {/* Help Modal */}
      {helpOpen && (
        <div className="ig-backdrop" role="dialog" aria-modal="true" aria-label="Department Help Request">
          <div className="ig-modal">
            <div className="ig-modal-head">
              <h3><HelpCircle size={18} /> Department Help Desk</h3>
              <button type="button" onClick={() => setHelpOpen(false)} aria-label="Close"><X size={18} /></button>
            </div>
            <form className="ig-modal-body" onSubmit={handleHelpSubmit}>
              <div className="ig-field"><label>Roll Number</label><input type="text" placeholder="e.g. 26BAUCQCS999" value={helpForm.roll_number || rollNumber} onChange={(e) => setHelpForm({ ...helpForm, roll_number: e.target.value })} /></div>
              <div className="ig-field"><label>Full Name *</label><input type="text" value={helpForm.full_name} onChange={(e) => setHelpForm({ ...helpForm, full_name: e.target.value })} required /></div>
              <div className="ig-field"><label>Email *</label><input type="email" value={helpForm.email} onChange={(e) => setHelpForm({ ...helpForm, email: e.target.value })} required /></div>
              <div className="ig-field">
                <label>Issue Type</label>
                <select value={helpForm.issue_type} onChange={(e) => setHelpForm({ ...helpForm, issue_type: e.target.value })}>
                  <option>Roll Number Not Found</option>
                  <option>Incorrect Department / Year</option>
                  <option>Lab Slot Change Request</option>
                  <option>Other Registration Query</option>
                </select>
              </div>
              <div className="ig-field"><div className="ig-range-head"><label>Urgency</label><strong>{helpForm.urgency}/5</strong></div><input type="range" min="1" max="5" value={helpForm.urgency} onChange={(e) => setHelpForm({ ...helpForm, urgency: Number(e.target.value) })} /></div>
              <div className="ig-field"><label>Message *</label><textarea rows="3" value={helpForm.message} onChange={(e) => setHelpForm({ ...helpForm, message: e.target.value })} required /></div>
              <button type="submit" className="ig-btn-blue" disabled={helpBusy}>{helpBusy ? 'Sending...' : 'Submit Help Request'}</button>
            </form>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className={`ig-toast is-${toast.type}`} role="status" aria-live="polite">
          {toast.type === 'error' ? <AlertCircle size={17} /> : <CheckCircle2 size={17} />}
          <div><strong>{toast.title}</strong><span>{toast.message}</span></div>
          <button type="button" onClick={() => setToast(null)} aria-label="Dismiss"><X size={14} /></button>
        </div>
      )}
    </div>
  )
}
