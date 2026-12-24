import { useState, useMemo } from 'react'
import {
  X,
  Upload,
  CheckCircle2,
  Star,
  Calendar,
  Clock,
  Send,
  FileText,
  Sparkles,
} from 'lucide-react'
import { supabase, uploadDocument } from '../lib/supabase'

const EXTRACURRICULAR_OPTIONS = [
  'Coding & Robotics',
  'Sports & Athletics',
  'Music & Fine Arts',
  'NSS / Community Service',
  'Entrepreneurship Club',
  'Research & Papers',
]

const DOCUMENTS_READY_OPTIONS = [
  '10th Marks Memo',
  '12th / Inter Memo',
  'Transfer Certificate',
  'Aadhaar / ID Proof',
  'Entrance Scorecard',
]

const CONTACT_CHANNEL_OPTIONS = ['Email', 'Phone Call', 'WhatsApp', 'SMS']

const TOUR_AREAS = [
  'Academic Blocks',
  'Innovation & AI Labs',
  'Central Library',
  'Hostels & Dining',
  'Sports Arena',
  'Admissions Counseling Desk',
]

const NEWSLETTER_TOPICS = [
  'Admissions & ASAT',
  'Academic Events',
  'Research Highlights',
  'Placements',
  'Campus Life',
]

function makeRef(prefix) {
  const rand =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase()
      : Math.random().toString(36).slice(2, 8).toUpperCase()
  return `${prefix}-${rand}`
}

function FileUploadField({ id, label, file, onChange, hint = 'PDF, JPG, PNG, WebP (Max 5 MB)' }) {
  return (
    <div className="form-field form-span-2">
      <label htmlFor={id}>{label}</label>
      <label htmlFor={id} className={`file-drop ${file ? 'has-file' : ''}`}>
        <input
          id={id}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png,.webp"
          onChange={(e) => onChange(e.target.files?.[0] || null)}
          className="sr-only"
        />
        <Upload size={18} />
        <div className="file-drop-text">
          <strong>{file ? file.name : 'Choose a file to upload to Supabase Storage'}</strong>
          <span>{file ? `${(file.size / 1024).toFixed(1)} KB selected` : hint}</span>
        </div>
        {file && <FileText size={16} className="file-ready-icon" />}
      </label>
    </div>
  )
}

function ToggleSwitch({ id, label, description, checked, onChange }) {
  return (
    <label htmlFor={id} className="toggle-row">
      <span className="toggle-copy">
        <strong>{label}</strong>
        {description && <small>{description}</small>}
      </span>
      <span className={`toggle-pill ${checked ? 'is-on' : ''}`}>
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <span className="toggle-knob" />
      </span>
    </label>
  )
}

function SubmissionSuccess({ title, referenceLabel, referenceCode, onReset, onClose }) {
  return (
    <div className="submission-success">
      <CheckCircle2 size={42} className="success-icon" />
      <h3>{title}</h3>
      <p>Your submission has been saved securely to the Aditya University Supabase database.</p>
      {referenceCode && (
        <div className="ref-badge">
          <span>{referenceLabel}</span>
          <strong>{referenceCode}</strong>
        </div>
      )}
      <div className="success-actions">
        {onReset && (
          <button type="button" className="btn-outline" onClick={onReset}>
            Submit Another
          </button>
        )}
        {onClose && (
          <button type="button" className="btn-navy" onClick={onClose}>
            Done
          </button>
        )}
      </div>
    </div>
  )
}

/* =====================================================================
   1. COMPREHENSIVE ADMISSIONS APPLICATION FORM (ALL HTML5 INPUT TYPES)
   ===================================================================== */
export function AdmissionApplicationForm({
  programs = [],
  user = null,
  initialProgramName = '',
  onNotify,
  onClose,
}) {
  const [step, setStep] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [successRef, setSuccessRef] = useState('')
  const [docFile, setDocFile] = useState(null)

  const defaultProg = useMemo(() => {
    if (initialProgramName) {
      return programs.find((p) => p.title === initialProgramName) || programs[0]
    }
    return programs[0]
  }, [initialProgramName, programs])

  const [form, setForm] = useState({
    full_name: user?.user_metadata?.full_name || '',
    guardian_name: '',
    email: user?.email || '',
    phone: user?.user_metadata?.phone || '',
    alt_phone: '',
    date_of_birth: '',
    gender: 'Male',
    address: '',
    city: '',
    state: 'Andhra Pradesh',
    program_level: defaultProg?.level || 'UG',
    program_id: defaultProg?.id || '',
    program_name: initialProgramName || defaultProg?.title || 'B.Tech in Computer Science & Engineering',
    campus_preference: 'Surampalem Main Campus',
    study_mode: 'On-Campus',
    board_name: 'CBSE',
    admission_category: 'General',
    tenth_percentage: '88',
    twelfth_percentage: '86',
    entrance_score: '75',
    self_readiness_rating: 8,
    hostel_required: true,
    transport_required: false,
    scholarship_applied: true,
    whatsapp_updates: true,
    extracurriculars: ['Coding & Robotics'],
    documents_ready: ['10th Marks Memo', 'Aadhaar / ID Proof'],
    preferred_contact_channels: ['Email', 'Phone Call'],
    portfolio_url: '',
    statement_of_purpose: '',
    terms_accepted: true,
  })

  const filteredPrograms = useMemo(() => {
    const matches = programs.filter((p) => p.level === form.program_level)
    return matches.length ? matches : programs
  }, [programs, form.program_level])

  const update = (k, v) => setForm((prev) => ({ ...prev, [k]: v }))

  const toggleArrayValue = (key, val) => {
    setForm((prev) => {
      const list = prev[key] || []
      return {
        ...prev,
        [key]: list.includes(val) ? list.filter((x) => x !== val) : [...list, val],
      }
    })
  }

  const handleProgramLevelChange = (level) => {
    const first = programs.find((p) => p.level === level)
    setForm((prev) => ({
      ...prev,
      program_level: level,
      program_id: first?.id || '',
      program_name: first?.title || prev.program_name,
    }))
  }

  const handleProgramSelect = (val) => {
    const match = programs.find((p) => p.id === val || p.title === val)
    setForm((prev) => ({
      ...prev,
      program_id: match?.id || '',
      program_name: match?.title || val,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.full_name.trim() || !form.email.trim() || !form.phone.trim() || !form.city.trim()) {
      onNotify?.({
        type: 'error',
        title: 'Missing Required Fields',
        message: 'Please fill Name, Email, Phone, and City before submitting.',
      })
      setStep(0)
      return
    }
    if (!form.terms_accepted) {
      onNotify?.({
        type: 'error',
        title: 'Declaration Required',
        message: 'Please accept the applicant declaration to submit.',
      })
      return
    }

    setSubmitting(true)
    try {
      let uploaded = { url: null, name: null, size: null }
      if (docFile) {
        uploaded = await uploadDocument(docFile, 'admissions')
      }

      const applicationNo = makeRef(`AU-${new Date().getFullYear()}`)
      const payload = {
        application_no: applicationNo,
        user_id: user?.id || null,
        full_name: form.full_name.trim(),
        guardian_name: form.guardian_name.trim() || null,
        email: form.email.trim(),
        phone: form.phone.trim(),
        alt_phone: form.alt_phone.trim() || null,
        date_of_birth: form.date_of_birth || null,
        gender: form.gender,
        address: form.address.trim() || null,
        city: form.city.trim(),
        state: form.state.trim(),
        program_level: form.program_level,
        program_id: form.program_id || null,
        program_name: form.program_name,
        campus_preference: form.campus_preference,
        study_mode: form.study_mode,
        board_name: form.board_name,
        admission_category: form.admission_category,
        tenth_percentage: form.tenth_percentage === '' ? null : Number(form.tenth_percentage),
        twelfth_percentage: form.twelfth_percentage === '' ? null : Number(form.twelfth_percentage),
        entrance_score: form.entrance_score === '' ? null : Number(form.entrance_score),
        self_readiness_rating: Number(form.self_readiness_rating),
        hostel_required: Boolean(form.hostel_required),
        transport_required: Boolean(form.transport_required),
        scholarship_applied: Boolean(form.scholarship_applied),
        whatsapp_updates: Boolean(form.whatsapp_updates),
        extracurriculars: form.extracurriculars,
        documents_ready: form.documents_ready,
        preferred_contact_channels: form.preferred_contact_channels,
        portfolio_url: form.portfolio_url.trim() || null,
        document_url: uploaded.url,
        document_name: uploaded.name,
        document_size_bytes: uploaded.size,
        statement_of_purpose: form.statement_of_purpose.trim() || null,
        terms_accepted: true,
      }

      const { error } = await supabase
        .from('admission_applications')
        .insert(payload)

      if (error) throw error

      setSuccessRef(applicationNo)
      onNotify?.({
        type: 'success',
        title: 'Application Submitted',
        message: `Reference ${applicationNo} saved to Supabase.`,
      })
    } catch (err) {
      onNotify?.({
        type: 'error',
        title: 'Submission Failed',
        message: err.message || 'Could not submit application.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  if (successRef) {
    return (
      <SubmissionSuccess
        title="Admission Application Received"
        referenceLabel="Application Number"
        referenceCode={successRef}
        onReset={() => {
          setSuccessRef('')
          setStep(0)
          setDocFile(null)
        }}
        onClose={onClose}
      />
    )
  }

  const steps = ['Personal Info', 'Academic Profile', 'Preferences & Toggles', 'Documents & Submit']

  return (
    <form className="au-form" onSubmit={handleSubmit}>
      <div className="stepper-bar" role="tablist" aria-label="Application Steps">
        {steps.map((label, idx) => (
          <button
            key={label}
            type="button"
            className={`step-pill ${step === idx ? 'is-active' : step > idx ? 'is-done' : ''}`}
            onClick={() => setStep(idx)}
          >
            <span className="step-num">{idx + 1}</span>
            <span className="step-label">{label}</span>
          </button>
        ))}
      </div>

      {step === 0 && (
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="app-name">Full Name *</label>
            <input
              id="app-name"
              type="text"
              required
              placeholder="e.g., Sai Charan Reddy"
              value={form.full_name}
              onChange={(e) => update('full_name', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="app-guardian">Parent / Guardian Name</label>
            <input
              id="app-guardian"
              type="text"
              placeholder="Guardian full name"
              value={form.guardian_name}
              onChange={(e) => update('guardian_name', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="app-email">Email Address *</label>
            <input
              id="app-email"
              type="email"
              required
              placeholder="student@example.com"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="app-phone">Mobile Number *</label>
            <input
              id="app-phone"
              type="tel"
              required
              placeholder="+91 98765 43210"
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="app-alt-phone">Alternate Phone</label>
            <input
              id="app-alt-phone"
              type="tel"
              placeholder="Optional backup contact"
              value={form.alt_phone}
              onChange={(e) => update('alt_phone', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="app-dob">Date of Birth</label>
            <input
              id="app-dob"
              type="date"
              value={form.date_of_birth}
              onChange={(e) => update('date_of_birth', e.target.value)}
            />
          </div>
          <div className="form-field form-span-2">
            <span className="field-label">Gender (Radio)</span>
            <div className="radio-group">
              {['Male', 'Female', 'Other', 'Prefer not to say'].map((g) => (
                <label key={g} className={`choice-chip ${form.gender === g ? 'is-selected' : ''}`}>
                  <input
                    type="radio"
                    name="app-gender"
                    value={g}
                    checked={form.gender === g}
                    onChange={() => update('gender', g)}
                  />
                  <span>{g}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="form-field form-span-2">
            <label htmlFor="app-address">Street Address</label>
            <input
              id="app-address"
              type="text"
              placeholder="House / Street / Landmark"
              value={form.address}
              onChange={(e) => update('address', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="app-city">City / Town *</label>
            <input
              id="app-city"
              type="text"
              required
              placeholder="Kakinada"
              value={form.city}
              onChange={(e) => update('city', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="app-state">State *</label>
            <select
              id="app-state"
              value={form.state}
              onChange={(e) => update('state', e.target.value)}
            >
              {[
                'Andhra Pradesh',
                'Telangana',
                'Tamil Nadu',
                'Karnataka',
                'Kerala',
                'Maharashtra',
                'Odisha',
                'West Bengal',
                'Delhi NCR',
                'Other / International',
              ].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="app-level">Program Level</label>
            <select
              id="app-level"
              value={form.program_level}
              onChange={(e) => handleProgramLevelChange(e.target.value)}
            >
              {['UG', 'PG', 'Ph.D.', 'Executive'].map((lv) => (
                <option key={lv} value={lv}>
                  {lv}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="app-program">Preferred Program</label>
            <select
              id="app-program"
              value={form.program_id || form.program_name}
              onChange={(e) => handleProgramSelect(e.target.value)}
            >
              {filteredPrograms.length ? (
                filteredPrograms.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))
              ) : (
                <option value={form.program_name}>{form.program_name}</option>
              )}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="app-board">Qualifying Board / University</label>
            <select
              id="app-board"
              value={form.board_name}
              onChange={(e) => update('board_name', e.target.value)}
            >
              {['CBSE', 'AP Board (BIEAP)', 'TS Board (TSBIE)', 'ICSE / ISC', 'State University', 'Other'].map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="app-cat">Admission Category</label>
            <select
              id="app-cat"
              value={form.admission_category}
              onChange={(e) => update('admission_category', e.target.value)}
            >
              {['General', 'OBC', 'SC', 'ST', 'EWS', 'NRI / International', 'Sports Quota'].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="app-10th">10th Percentage (%)</label>
            <input
              id="app-10th"
              type="number"
              min="35"
              max="100"
              step="0.1"
              value={form.tenth_percentage}
              onChange={(e) => update('tenth_percentage', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="app-12th">12th / Graduation Percentage (%)</label>
            <input
              id="app-12th"
              type="number"
              min="35"
              max="100"
              step="0.1"
              value={form.twelfth_percentage}
              onChange={(e) => update('twelfth_percentage', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="app-score">ASAT / JEE / GATE Percentile</label>
            <input
              id="app-score"
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={form.entrance_score}
              onChange={(e) => update('entrance_score', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="app-portfolio">LinkedIn / Portfolio URL</label>
            <input
              id="app-portfolio"
              type="url"
              placeholder="https://github.com/username"
              value={form.portfolio_url}
              onChange={(e) => update('portfolio_url', e.target.value)}
            />
          </div>
          <div className="form-field form-span-2">
            <label htmlFor="app-range">
              Self-Assessed Readiness Rating (Range Slider): <strong>{form.self_readiness_rating} / 10</strong>
            </label>
            <input
              id="app-range"
              type="range"
              min="1"
              max="10"
              value={form.self_readiness_rating}
              onChange={(e) => update('self_readiness_rating', Number(e.target.value))}
              className="au-range"
            />
            <div className="range-labels">
              <span>Exploring (1)</span>
              <span>Ready to Enroll (10)</span>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="form-grid">
          <div className="form-field form-span-2">
            <span className="field-label">Study Mode</span>
            <div className="radio-group">
              {['On-Campus', 'Hybrid', 'Executive Weekend'].map((m) => (
                <label key={m} className={`choice-chip ${form.study_mode === m ? 'is-selected' : ''}`}>
                  <input
                    type="radio"
                    name="app-mode"
                    value={m}
                    checked={form.study_mode === m}
                    onChange={() => update('study_mode', m)}
                  />
                  <span>{m}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-field form-span-2">
            <span className="field-label">Extracurricular Interests (Multi-select Checkboxes)</span>
            <div className="checkbox-grid">
              {EXTRACURRICULAR_OPTIONS.map((item) => (
                <label
                  key={item}
                  className={`check-tile ${form.extracurriculars.includes(item) ? 'is-checked' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={form.extracurriculars.includes(item)}
                    onChange={() => toggleArrayValue('extracurriculars', item)}
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-field form-span-2">
            <span className="field-label">Preferred Contact Channels</span>
            <div className="checkbox-grid">
              {CONTACT_CHANNEL_OPTIONS.map((ch) => (
                <label
                  key={ch}
                  className={`check-tile ${form.preferred_contact_channels.includes(ch) ? 'is-checked' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={form.preferred_contact_channels.includes(ch)}
                    onChange={() => toggleArrayValue('preferred_contact_channels', ch)}
                  />
                  <span>{ch}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-span-2 toggle-stack">
            <ToggleSwitch
              id="tg-hostel"
              label="Hostel Accommodation Required"
              description="Modern AC / Non-AC campus residences with Wi-Fi & dining"
              checked={form.hostel_required}
              onChange={(v) => update('hostel_required', v)}
            />
            <ToggleSwitch
              id="tg-transport"
              label="University Bus Transport"
              description="110+ GPS-tracked routes across Kakinada & Rajahmundry"
              checked={form.transport_required}
              onChange={(v) => update('transport_required', v)}
            />
            <ToggleSwitch
              id="tg-scholar"
              label="Apply for Merit Scholarship"
              description="Automatic evaluation for tuition waivers up to 100%"
              checked={form.scholarship_applied}
              onChange={(v) => update('scholarship_applied', v)}
            />
            <ToggleSwitch
              id="tg-wa"
              label="Receive WhatsApp & Application Alerts"
              description="Instant updates on ASAT schedule, counseling & results"
              checked={form.whatsapp_updates}
              onChange={(v) => update('whatsapp_updates', v)}
            />
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="form-grid">
          <div className="form-field form-span-2">
            <span className="field-label">Documents Ready Checklist</span>
            <div className="checkbox-grid">
              {DOCUMENTS_READY_OPTIONS.map((doc) => (
                <label
                  key={doc}
                  className={`check-tile ${form.documents_ready.includes(doc) ? 'is-checked' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={form.documents_ready.includes(doc)}
                    onChange={() => toggleArrayValue('documents_ready', doc)}
                  />
                  <span>{doc}</span>
                </label>
              ))}
            </div>
          </div>

          <FileUploadField
            id="app-file"
            label="Upload Marksheet / ID Document (Supabase Storage)"
            file={docFile}
            onChange={setDocFile}
          />

          <div className="form-field form-span-2">
            <label htmlFor="app-sop">Statement of Purpose / Career Goals</label>
            <textarea
              id="app-sop"
              rows={4}
              placeholder="Briefly describe your academic interests and why you chose Aditya University..."
              value={form.statement_of_purpose}
              onChange={(e) => update('statement_of_purpose', e.target.value)}
            />
          </div>

          <label className="consent-row form-span-2">
            <input
              type="checkbox"
              checked={form.terms_accepted}
              onChange={(e) => update('terms_accepted', e.target.checked)}
            />
            <span>
              I declare that all details submitted above are accurate and consent to Aditya University
              contacting me regarding my application.
            </span>
          </label>
        </div>
      )}

      <div className="form-actions">
        {step > 0 ? (
          <button type="button" className="btn-outline" onClick={() => setStep((s) => s - 1)}>
            Back
          </button>
        ) : (
          <span />
        )}
        {step < steps.length - 1 ? (
          <button type="button" className="btn-navy" onClick={() => setStep((s) => s + 1)}>
            Continue
          </button>
        ) : (
          <button type="submit" className="btn-gold" disabled={submitting}>
            {submitting ? 'Submitting to Database…' : 'Submit Application'}
          </button>
        )}
      </div>
    </form>
  )
}

/* =====================================================================
   2. MODAL WRAPPER
   ===================================================================== */
export function ModalDialog({ isOpen, title, subtitle, wide = false, onClose, children }) {
  if (!isOpen) return null
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div
        className={`modal-card ${wide ? 'modal-wide' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close dialog">
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  )
}

/* =====================================================================
   3. CONTACT & GENERAL ENQUIRY FORM
   ===================================================================== */
export function ContactInquiryForm({ user = null, onNotify }) {
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [file, setFile] = useState(null)
  const [form, setForm] = useState({
    full_name: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: '',
    inquiry_type: 'Admissions',
    department: 'Admissions & Outreach Cell',
    subject: '',
    preferred_contact: 'Email',
    urgency_level: 3,
    message: '',
    consent_accepted: true,
  })
  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const uploaded = file ? await uploadDocument(file, 'inquiries') : { url: null, name: null }
      const { error } = await supabase.from('contact_inquiries').insert({
        ...form,
        user_id: user?.id || null,
        urgency_level: Number(form.urgency_level),
        attachment_url: uploaded.url,
        attachment_name: uploaded.name,
      })
      if (error) throw error
      setDone(true)
      onNotify?.({
        type: 'success',
        title: 'Enquiry Saved',
        message: 'Our team will reach back shortly.',
      })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Error', message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <SubmissionSuccess
        title="Enquiry Submitted Successfully"
        onReset={() => {
          setDone(false)
          setFile(null)
          setForm((p) => ({ ...p, subject: '', message: '' }))
        }}
      />
    )
  }

  return (
    <form className="au-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="cnt-name">Full Name *</label>
          <input id="cnt-name" type="text" required value={form.full_name} onChange={(e) => update('full_name', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="cnt-email">Email *</label>
          <input id="cnt-email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="cnt-phone">Phone</label>
          <input id="cnt-phone" type="tel" placeholder="+91 ..." value={form.phone} onChange={(e) => update('phone', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="cnt-type">Inquiry Type</label>
          <select id="cnt-type" value={form.inquiry_type} onChange={(e) => update('inquiry_type', e.target.value)}>
            {['Admissions', 'Academics', 'Hostel & Transport', 'Placements', 'International', 'General'].map((x) => (
              <option key={x} value={x}>{x}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="cnt-dept">Target Office</label>
          <select id="cnt-dept" value={form.department} onChange={(e) => update('department', e.target.value)}>
            {[
              'Admissions & Outreach Cell',
              'Office of the Registrar',
              'Controller of Examinations',
              'Training & Placement Office',
              'International Relations Office',
              'IQAC',
            ].map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="cnt-subj">Subject *</label>
          <input id="cnt-subj" type="text" required value={form.subject} onChange={(e) => update('subject', e.target.value)} />
        </div>
        <div className="form-field form-span-2">
          <span className="field-label">Preferred Contact Method</span>
          <div className="radio-group">
            {['Email', 'Phone Call', 'WhatsApp'].map((m) => (
              <label key={m} className={`choice-chip ${form.preferred_contact === m ? 'is-selected' : ''}`}>
                <input type="radio" name="cnt-pref" checked={form.preferred_contact === m} onChange={() => update('preferred_contact', m)} />
                <span>{m}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="cnt-urgency">Urgency Level: <strong>{form.urgency_level} / 5</strong></label>
          <input id="cnt-urgency" type="range" min="1" max="5" value={form.urgency_level} onChange={(e) => update('urgency_level', Number(e.target.value))} className="au-range" />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="cnt-msg">Message *</label>
          <textarea id="cnt-msg" rows={4} required value={form.message} onChange={(e) => update('message', e.target.value)} />
        </div>
        <FileUploadField id="cnt-file" label="Optional Attachment" file={file} onChange={setFile} />
        <label className="consent-row form-span-2">
          <input type="checkbox" checked={form.consent_accepted} onChange={(e) => update('consent_accepted', e.target.checked)} required />
          <span>I agree to receive a response from Aditya University regarding this inquiry.</span>
        </label>
      </div>
      <div className="form-actions">
        <span />
        <button type="submit" className="btn-navy" disabled={submitting}>
          <Send size={15} /> {submitting ? 'Sending…' : 'Send Enquiry'}
        </button>
      </div>
    </form>
  )
}

/* =====================================================================
   4. CAMPUS VISIT BOOKING FORM (DATE + TIME + NUMBER + CHECKBOXES)
   ===================================================================== */
export function CampusVisitForm({ user = null, onNotify }) {
  const [submitting, setSubmitting] = useState(false)
  const [refCode, setRefCode] = useState('')
  const [form, setForm] = useState({
    visitor_name: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: '',
    visitor_type: 'Prospective Student',
    visit_date: '',
    visit_time: '10:30',
    group_size: 2,
    areas_to_tour: ['Academic Blocks', 'Innovation & AI Labs'],
    pickup_required: false,
    pickup_location: '',
    accessibility_notes: '',
  })
  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const toggleArea = (area) => {
    setForm((p) => ({
      ...p,
      areas_to_tour: p.areas_to_tour.includes(area)
        ? p.areas_to_tour.filter((a) => a !== area)
        : [...p.areas_to_tour, area],
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const bookingRef = makeRef('VIS')
      const { error } = await supabase
        .from('campus_visit_bookings')
        .insert({
          booking_ref: bookingRef,
          ...form,
          user_id: user?.id || null,
          group_size: Number(form.group_size),
        })
      if (error) throw error
      setRefCode(bookingRef)
      onNotify?.({
        type: 'success',
        title: 'Campus Tour Booked',
        message: `Booking Ref: ${bookingRef}`,
      })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Booking Failed', message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  if (refCode) {
    return (
      <SubmissionSuccess
        title="Campus Visit Confirmed"
        referenceLabel="Visit Reference"
        referenceCode={refCode}
        onReset={() => setRefCode('')}
      />
    )
  }

  return (
    <form className="au-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="vis-name">Visitor Name *</label>
          <input id="vis-name" type="text" required value={form.visitor_name} onChange={(e) => update('visitor_name', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="vis-email">Email *</label>
          <input id="vis-email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="vis-phone">Phone *</label>
          <input id="vis-phone" type="tel" required value={form.phone} onChange={(e) => update('phone', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="vis-size">Group Size (1 - 25)</label>
          <input id="vis-size" type="number" min="1" max="25" value={form.group_size} onChange={(e) => update('group_size', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="vis-date"><Calendar size={14} /> Preferred Date *</label>
          <input id="vis-date" type="date" required value={form.visit_date} onChange={(e) => update('visit_date', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="vis-time"><Clock size={14} /> Preferred Time *</label>
          <input id="vis-time" type="time" required value={form.visit_time} onChange={(e) => update('visit_time', e.target.value)} />
        </div>
        <div className="form-field form-span-2">
          <span className="field-label">Visitor Type</span>
          <div className="radio-group">
            {['Prospective Student', 'Parent / Family', 'School Counselor', 'Industry Guest'].map((t) => (
              <label key={t} className={`choice-chip ${form.visitor_type === t ? 'is-selected' : ''}`}>
                <input type="radio" name="vis-type" checked={form.visitor_type === t} onChange={() => update('visitor_type', t)} />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="form-field form-span-2">
          <span className="field-label">Campus Areas to Tour</span>
          <div className="checkbox-grid">
            {TOUR_AREAS.map((area) => (
              <label key={area} className={`check-tile ${form.areas_to_tour.includes(area) ? 'is-checked' : ''}`}>
                <input type="checkbox" checked={form.areas_to_tour.includes(area)} onChange={() => toggleArea(area)} />
                <span>{area}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="form-span-2">
          <ToggleSwitch
            id="vis-pickup"
            label="Request Shuttle Pickup"
            description="Available from Kakinada / Samalkot railway stations"
            checked={form.pickup_required}
            onChange={(v) => update('pickup_required', v)}
          />
        </div>
        {form.pickup_required && (
          <div className="form-field form-span-2">
            <label htmlFor="vis-pickup-loc">Pickup Location</label>
            <input id="vis-pickup-loc" type="text" placeholder="Station / Landmark" value={form.pickup_location} onChange={(e) => update('pickup_location', e.target.value)} />
          </div>
        )}
        <div className="form-field form-span-2">
          <label htmlFor="vis-notes">Accessibility / Special Notes</label>
          <textarea id="vis-notes" rows={3} value={form.accessibility_notes} onChange={(e) => update('accessibility_notes', e.target.value)} />
        </div>
      </div>
      <div className="form-actions">
        <span />
        <button type="submit" className="btn-navy" disabled={submitting}>
          {submitting ? 'Booking…' : 'Confirm Campus Visit'}
        </button>
      </div>
    </form>
  )
}

/* =====================================================================
   5. CALLBACK REQUEST FORM
   ===================================================================== */
export function CallbackRequestForm({ programs = [], user = null, onNotify }) {
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({
    full_name: user?.user_metadata?.full_name || '',
    phone: '',
    email: user?.email || '',
    program_interest: programs[0]?.title || 'B.Tech in Computer Science & Engineering',
    callback_date: '',
    preferred_time: '11:00',
    preferred_language: 'English',
    notes: '',
  })
  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const { error } = await supabase.from('callback_requests').insert({
        ...form,
        callback_date: form.callback_date || null,
        preferred_time: form.preferred_time || null,
        user_id: user?.id || null,
      })
      if (error) throw error
      setDone(true)
      onNotify?.({ type: 'success', title: 'Callback Requested', message: 'A counselor will call you soon.' })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Error', message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return <SubmissionSuccess title="Callback Scheduled" onReset={() => setDone(false)} />
  }

  return (
    <form className="au-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="cb-name">Full Name *</label>
          <input id="cb-name" type="text" required value={form.full_name} onChange={(e) => update('full_name', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="cb-phone">Phone Number *</label>
          <input id="cb-phone" type="tel" required placeholder="+91 ..." value={form.phone} onChange={(e) => update('phone', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="cb-email">Email</label>
          <input id="cb-email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="cb-lang">Preferred Language</label>
          <select id="cb-lang" value={form.preferred_language} onChange={(e) => update('preferred_language', e.target.value)}>
            {['English', 'Telugu', 'Hindi', 'Tamil'].map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="cb-prog">Program of Interest</label>
          <select id="cb-prog" value={form.program_interest} onChange={(e) => update('program_interest', e.target.value)}>
            {programs.length
              ? programs.map((p) => <option key={p.id} value={p.title}>{p.title}</option>)
              : <option value={form.program_interest}>{form.program_interest}</option>}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="cb-date">Callback Date</label>
          <input id="cb-date" type="date" value={form.callback_date} onChange={(e) => update('callback_date', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="cb-time">Preferred Time</label>
          <input id="cb-time" type="time" value={form.preferred_time} onChange={(e) => update('preferred_time', e.target.value)} />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="cb-notes">Questions / Notes</label>
          <textarea id="cb-notes" rows={3} value={form.notes} onChange={(e) => update('notes', e.target.value)} />
        </div>
      </div>
      <div className="form-actions">
        <span />
        <button type="submit" className="btn-gold" disabled={submitting}>
          {submitting ? 'Scheduling…' : 'Request Callback'}
        </button>
      </div>
    </form>
  )
}

/* =====================================================================
   6. GRIEVANCE & 360 FEEDBACK FORM (STARS + NPS + COLOR PICKER + ANON)
   ===================================================================== */
export function GrievanceFeedbackForm({ user = null, initialCategory = 'Academics & Teaching', onNotify }) {
  const [submitting, setSubmitting] = useState(false)
  const [ticket, setTicket] = useState('')
  const [file, setFile] = useState(null)
  const [form, setForm] = useState({
    submission_type: initialCategory.includes('Grievance') ? 'Grievance' : 'Feedback',
    category: initialCategory,
    is_anonymous: false,
    full_name: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: '',
    roll_or_id: '',
    incident_date: '',
    rating: 5,
    nps_score: 9,
    priority_color: '#CF6C38',
    description: '',
    consent_accepted: true,
  })
  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const uploaded = file ? await uploadDocument(file, 'feedback') : { url: null, name: null }
      const ticketNo = makeRef('GRV')
      const { error } = await supabase
        .from('grievances_feedback')
        .insert({
          ticket_no: ticketNo,
          user_id: user?.id || null,
          submission_type: form.submission_type,
          category: form.category,
          is_anonymous: form.is_anonymous,
          full_name: form.is_anonymous ? null : form.full_name || null,
          email: form.is_anonymous ? null : form.email || null,
          phone: form.is_anonymous ? null : form.phone || null,
          roll_or_id: form.is_anonymous ? null : form.roll_or_id || null,
          incident_date: form.incident_date || null,
          rating: Number(form.rating),
          nps_score: Number(form.nps_score),
          priority_color: form.priority_color,
          description: form.description,
          attachment_url: uploaded.url,
          attachment_name: uploaded.name,
          consent_accepted: form.consent_accepted,
        })
      if (error) throw error
      setTicket(ticketNo)
      onNotify?.({
        type: 'success',
        title: `${form.submission_type} Recorded`,
        message: `Ticket ${ticketNo} saved.`,
      })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Error', message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  if (ticket) {
    return (
      <SubmissionSuccess
        title={`${form.submission_type} Submitted`}
        referenceLabel="Ticket Number"
        referenceCode={ticket}
        onReset={() => {
          setTicket('')
          setFile(null)
          setForm((p) => ({ ...p, description: '' }))
        }}
      />
    )
  }

  return (
    <form className="au-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field form-span-2">
          <span className="field-label">Submission Type</span>
          <div className="radio-group">
            {['Feedback', 'Suggestion', 'Grievance', 'Appreciation'].map((t) => (
              <label key={t} className={`choice-chip ${form.submission_type === t ? 'is-selected' : ''}`}>
                <input type="radio" name="fb-type" checked={form.submission_type === t} onChange={() => update('submission_type', t)} />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="fb-cat">Category</label>
          <select id="fb-cat" value={form.category} onChange={(e) => update('category', e.target.value)}>
            {[
              'Academics & Teaching',
              'Student Grievance',
              'Faculty Grievance',
              'Gender Grievance',
              'Ombudsman Grievance',
              'Campus Facilities',
              'Hostel & Dining',
              'Admissions',
              'Examinations',
              'Anti-Ragging / Safety',
              'Other',
            ].map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="fb-date">Date (Optional)</label>
          <input id="fb-date" type="date" value={form.incident_date} onChange={(e) => update('incident_date', e.target.value)} />
        </div>
        <div className="form-span-2">
          <ToggleSwitch
            id="fb-anon"
            label="Submit Anonymously"
            description="Hide your name, email, and roll number from this submission"
            checked={form.is_anonymous}
            onChange={(v) => update('is_anonymous', v)}
          />
        </div>
        {!form.is_anonymous && (
          <>
            <div className="form-field">
              <label htmlFor="fb-name">Full Name</label>
              <input id="fb-name" type="text" value={form.full_name} onChange={(e) => update('full_name', e.target.value)} />
            </div>
            <div className="form-field">
              <label htmlFor="fb-roll">Roll / Application ID</label>
              <input id="fb-roll" type="text" placeholder="Optional" value={form.roll_or_id} onChange={(e) => update('roll_or_id', e.target.value)} />
            </div>
            <div className="form-field">
              <label htmlFor="fb-email">Email</label>
              <input id="fb-email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} />
            </div>
            <div className="form-field">
              <label htmlFor="fb-phone">Phone</label>
              <input id="fb-phone" type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
            </div>
          </>
        )}
        <div className="form-field">
          <span className="field-label">Overall Experience (Star Rating)</span>
          <div className="star-row">
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                className={`star-btn ${s <= form.rating ? 'is-lit' : ''}`}
                onClick={() => update('rating', s)}
                aria-label={`Rate ${s} out of 5`}
              >
                <Star size={20} fill={s <= form.rating ? '#BE9337' : 'none'} />
              </button>
            ))}
            <span className="star-caption">{form.rating} / 5</span>
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="fb-color">Priority / Tag Color Picker</label>
          <div className="color-picker-wrap">
            <input
              id="fb-color"
              type="color"
              value={form.priority_color}
              onChange={(e) => update('priority_color', e.target.value)}
            />
            <span className="color-hex">{form.priority_color}</span>
          </div>
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="fb-nps">Recommendation Score (NPS Range): <strong>{form.nps_score} / 10</strong></label>
          <input id="fb-nps" type="range" min="0" max="10" value={form.nps_score} onChange={(e) => update('nps_score', Number(e.target.value))} className="au-range" />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="fb-desc">Detailed Description *</label>
          <textarea id="fb-desc" rows={4} required placeholder="Share your experience, suggestion, or issue..." value={form.description} onChange={(e) => update('description', e.target.value)} />
        </div>
        <FileUploadField id="fb-file" label="Supporting Document / Screenshot" file={file} onChange={setFile} />
        <label className="consent-row form-span-2">
          <input type="checkbox" checked={form.consent_accepted} onChange={(e) => update('consent_accepted', e.target.checked)} required />
          <span>I confirm this feedback is genuine and respectful.</span>
        </label>
      </div>
      <div className="form-actions">
        <span />
        <button type="submit" className="btn-navy" disabled={submitting}>
          {submitting ? 'Submitting…' : `Submit ${form.submission_type}`}
        </button>
      </div>
    </form>
  )
}

/* =====================================================================
   7. SCHOLARSHIP ELIGIBILITY CALCULATOR + DB LEAD SAVE
   ===================================================================== */
export function ScholarshipCalculatorForm({ user = null, onNotify }) {
  const [submitting, setSubmitting] = useState(false)
  const [savedResult, setSavedResult] = useState(null)
  const [form, setForm] = useState({
    full_name: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: '',
    program_level: 'UG',
    board_percentage: 90,
    entrance_percentile: 85,
    category: 'General',
    sports_achievement: false,
  })
  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const estimate = useMemo(() => {
    const score =
      Number(form.board_percentage) * 0.55 +
      Number(form.entrance_percentile) * 0.45 +
      (form.sports_achievement ? 8 : 0)
    if (score >= 93) return { tier: 'Chancellor Gold Fellowship', waiver: 100 }
    if (score >= 85) return { tier: 'Aditya Merit Tier I', waiver: 50 }
    if (score >= 76) return { tier: 'Aditya Merit Tier II', waiver: 25 }
    if (score >= 65) return { tier: 'Encouragement Grant', waiver: 10 }
    return { tier: 'Standard Tuition Track', waiver: 0 }
  }, [form.board_percentage, form.entrance_percentile, form.sports_achievement])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const { error } = await supabase.from('scholarship_checks').insert({
        user_id: user?.id || null,
        full_name: form.full_name,
        email: form.email,
        phone: form.phone,
        program_level: form.program_level,
        board_percentage: Number(form.board_percentage),
        entrance_percentile: Number(form.entrance_percentile),
        category: form.category,
        sports_achievement: form.sports_achievement,
        estimated_tier: estimate.tier,
        estimated_waiver_pct: estimate.waiver,
      })
      if (error) throw error
      setSavedResult(estimate)
      onNotify?.({
        type: 'success',
        title: 'Scholarship Estimate Saved',
        message: `${estimate.tier} (${estimate.waiver}% tuition waiver).`,
      })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Error', message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="au-form" onSubmit={handleSubmit}>
      <div className="scholar-preview">
        <div>
          <span className="scholar-kicker"><Sparkles size={14} /> Instant Estimate</span>
          <h3>{estimate.tier}</h3>
        </div>
        <div className="scholar-pct">
          <strong>{estimate.waiver}%</strong>
          <span>Est. Tuition Waiver</span>
        </div>
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="sc-name">Full Name *</label>
          <input id="sc-name" type="text" required value={form.full_name} onChange={(e) => update('full_name', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="sc-email">Email *</label>
          <input id="sc-email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="sc-phone">Phone *</label>
          <input id="sc-phone" type="tel" required value={form.phone} onChange={(e) => update('phone', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="sc-level">Program Level</label>
          <select id="sc-level" value={form.program_level} onChange={(e) => update('program_level', e.target.value)}>
            {['UG', 'PG', 'Ph.D.'].map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="sc-board">Qualifying Board / Degree %: <strong>{form.board_percentage}%</strong></label>
          <input id="sc-board" type="range" min="45" max="100" value={form.board_percentage} onChange={(e) => update('board_percentage', Number(e.target.value))} className="au-range" />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="sc-ent">Entrance Percentile (ASAT / JEE / GATE): <strong>{form.entrance_percentile}</strong></label>
          <input id="sc-ent" type="range" min="0" max="100" value={form.entrance_percentile} onChange={(e) => update('entrance_percentile', Number(e.target.value))} className="au-range" />
        </div>
        <div className="form-span-2">
          <ToggleSwitch
            id="sc-sports"
            label="State / National Sports or Cultural Achievement"
            description="Adds bonus merit consideration to your estimate"
            checked={form.sports_achievement}
            onChange={(v) => update('sports_achievement', v)}
          />
        </div>
      </div>

      {savedResult && (
        <div className="inline-saved-note">
          <CheckCircle2 size={16} /> Saved to database: <strong>{savedResult.tier}</strong> ({savedResult.waiver}% waiver).
        </div>
      )}

      <div className="form-actions">
        <span />
        <button type="submit" className="btn-gold" disabled={submitting}>
          {submitting ? 'Saving…' : 'Save Eligibility Result'}
        </button>
      </div>
    </form>
  )
}

/* =====================================================================
   8. RESEARCH COLLABORATION FORM
   ===================================================================== */
export function ResearchCollabForm({ user = null, onNotify }) {
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [file, setFile] = useState(null)
  const [form, setForm] = useState({
    organization_name: '',
    contact_name: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: '',
    website_url: '',
    collaboration_type: 'Joint R&D Project',
    focus_area: 'Artificial Intelligence & Data Science',
    estimated_duration_months: 12,
    proposal_summary: '',
  })
  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const uploaded = file ? await uploadDocument(file, 'research') : { url: null, name: null }
      const { error } = await supabase.from('research_collaborations').insert({
        ...form,
        user_id: user?.id || null,
        estimated_duration_months: Number(form.estimated_duration_months),
        document_url: uploaded.url,
        document_name: uploaded.name,
      })
      if (error) throw error
      setDone(true)
      onNotify?.({ type: 'success', title: 'Proposal Submitted', message: 'Sent to Research & Development Cell.' })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Error', message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return <SubmissionSuccess title="Collaboration Proposal Submitted" onReset={() => { setDone(false); setFile(null) }} />
  }

  return (
    <form className="au-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="rc-org">Organization / Institution *</label>
          <input id="rc-org" type="text" required value={form.organization_name} onChange={(e) => update('organization_name', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="rc-name">Primary Contact Name *</label>
          <input id="rc-name" type="text" required value={form.contact_name} onChange={(e) => update('contact_name', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="rc-email">Work Email *</label>
          <input id="rc-email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="rc-phone">Phone</label>
          <input id="rc-phone" type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="rc-url">Organization Website URL</label>
          <input id="rc-url" type="url" placeholder="https://..." value={form.website_url} onChange={(e) => update('website_url', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="rc-type">Collaboration Type</label>
          <select id="rc-type" value={form.collaboration_type} onChange={(e) => update('collaboration_type', e.target.value)}>
            {['Joint R&D Project', 'Center of Excellence Lab', 'Sponsored Consultancy', 'Faculty / Student Exchange', 'Patent Co-Development'].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="rc-area">Focus Area</label>
          <select id="rc-area" value={form.focus_area} onChange={(e) => update('focus_area', e.target.value)}>
            {['Artificial Intelligence & Data Science', 'VLSI & Embedded Systems', 'Renewable Energy & EV', 'Biotech & Drug Discovery', 'Smart Infrastructure', 'Forensic Science'].map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="rc-dur">Estimated Duration (Months)</label>
          <input id="rc-dur" type="number" min="1" max="60" value={form.estimated_duration_months} onChange={(e) => update('estimated_duration_months', e.target.value)} />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="rc-sum">Proposal Summary *</label>
          <textarea id="rc-sum" rows={4} required value={form.proposal_summary} onChange={(e) => update('proposal_summary', e.target.value)} />
        </div>
        <FileUploadField id="rc-file" label="Concept Note / MoU Draft (PDF)" file={file} onChange={setFile} />
      </div>
      <div className="form-actions">
        <span />
        <button type="submit" className="btn-navy" disabled={submitting}>
          {submitting ? 'Submitting…' : 'Submit Proposal'}
        </button>
      </div>
    </form>
  )
}

/* =====================================================================
   9. PROGRAM INQUIRY & EVENT REGISTRATION (MODAL FORMS)
   ===================================================================== */
export function ProgramInquiryForm({ program, user = null, onNotify, onClose }) {
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({
    full_name: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: '',
    qualification: '10+2 / Intermediate',
    city: '',
    expected_intake: '2027-28',
    scholarship_interest: true,
    message: '',
  })
  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const { error } = await supabase.from('program_inquiries').insert({
        user_id: user?.id || null,
        program_id: program?.id || null,
        program_name: program?.title || 'General Program',
        ...form,
      })
      if (error) throw error
      setDone(true)
      onNotify?.({ type: 'success', title: 'Inquiry Sent', message: `Saved for ${program?.title}.` })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Error', message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  if (done) return <SubmissionSuccess title="Program Inquiry Saved" onClose={onClose} />

  return (
    <form className="au-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="pi-name">Full Name *</label>
          <input id="pi-name" type="text" required value={form.full_name} onChange={(e) => update('full_name', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="pi-email">Email *</label>
          <input id="pi-email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="pi-phone">Phone *</label>
          <input id="pi-phone" type="tel" required value={form.phone} onChange={(e) => update('phone', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="pi-city">City</label>
          <input id="pi-city" type="text" value={form.city} onChange={(e) => update('city', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="pi-qual">Current Qualification</label>
          <input id="pi-qual" type="text" value={form.qualification} onChange={(e) => update('qualification', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="pi-intake">Expected Intake</label>
          <select id="pi-intake" value={form.expected_intake} onChange={(e) => update('expected_intake', e.target.value)}>
            <option value="2027-28">2027-28</option>
            <option value="2028-29">2028-29</option>
          </select>
        </div>
        <div className="form-span-2">
          <ToggleSwitch id="pi-sch" label="Interested in Scholarship Details" checked={form.scholarship_interest} onChange={(v) => update('scholarship_interest', v)} />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="pi-msg">Message</label>
          <textarea id="pi-msg" rows={3} value={form.message} onChange={(e) => update('message', e.target.value)} />
        </div>
      </div>
      <div className="form-actions">
        <span />
        <button type="submit" className="btn-navy" disabled={submitting}>
          {submitting ? 'Sending…' : 'Request Brochure & Details'}
        </button>
      </div>
    </form>
  )
}

export function EventRegistrationForm({ event, user = null, onNotify, onClose }) {
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({
    full_name: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: '',
    organization: '',
    participant_role: 'Student',
    attendees_count: 1,
    notes: '',
  })
  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const { error } = await supabase.from('event_registrations').insert({
        user_id: user?.id || null,
        event_id: event?.id || null,
        event_title: event?.title || 'University Event',
        ...form,
        attendees_count: Number(form.attendees_count),
      })
      if (error) throw error
      setDone(true)
      onNotify?.({ type: 'success', title: 'Registered', message: `Confirmed for ${event?.title}.` })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Error', message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  if (done) return <SubmissionSuccess title="Event Registration Confirmed" onClose={onClose} />

  return (
    <form className="au-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="ev-name">Full Name *</label>
          <input id="ev-name" type="text" required value={form.full_name} onChange={(e) => update('full_name', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="ev-email">Email *</label>
          <input id="ev-email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="ev-phone">Phone *</label>
          <input id="ev-phone" type="tel" required value={form.phone} onChange={(e) => update('phone', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="ev-count">Attendees (1 - 10)</label>
          <input id="ev-count" type="number" min="1" max="10" value={form.attendees_count} onChange={(e) => update('attendees_count', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="ev-org">School / Organization</label>
          <input id="ev-org" type="text" value={form.organization} onChange={(e) => update('organization', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="ev-role">Participant Role</label>
          <select id="ev-role" value={form.participant_role} onChange={(e) => update('participant_role', e.target.value)}>
            {['Student', 'Parent', 'Faculty', 'Alumni', 'Industry Guest'].map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="ev-notes">Notes</label>
          <textarea id="ev-notes" rows={2} value={form.notes} onChange={(e) => update('notes', e.target.value)} />
        </div>
      </div>
      <div className="form-actions">
        <span />
        <button type="submit" className="btn-gold" disabled={submitting}>
          {submitting ? 'Registering…' : 'Confirm Registration'}
        </button>
      </div>
    </form>
  )
}

/* =====================================================================
   10. NEWSLETTER SUBSCRIPTION FORM (FOOTER)
   ===================================================================== */
export function NewsletterForm({ onNotify }) {
  const [submitting, setSubmitting] = useState(false)
  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('')
  const [frequency, setFrequency] = useState('Monthly')
  const [topics, setTopics] = useState(['Admissions & ASAT', 'Academic Events'])
  const [showPrefs, setShowPrefs] = useState(false)
  const [saved, setSaved] = useState(false)

  const toggleTopic = (t) =>
    setTopics((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const { error } = await supabase.from('newsletter_subscriptions').insert({
        email: email.trim().toLowerCase(),
        full_name: fullName.trim() || null,
        frequency,
        topics,
        is_active: true,
      })
      if (error && error.code !== '23505') throw error
      setSaved(true)
      setEmail('')
      onNotify?.({
        type: 'success',
        title: error?.code === '23505' ? 'Already Subscribed' : 'Subscribed',
        message:
          error?.code === '23505'
            ? 'This email is already on our updates list.'
            : 'Added to Aditya University updates.',
      })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Subscription Error', message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <div className="nl-inline-box">
        <input
          type="email"
          required
          placeholder="Enter Email to Subscribe"
          aria-label="Enter Email to Subscribe"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          type="submit"
          className="nl-send-btn"
          disabled={submitting}
          aria-label="Subscribe to newsletter"
          title="Subscribe"
        >
          <Send size={16} />
        </button>
      </div>
      <button
        type="button"
        className="nl-pref-toggle"
        onClick={() => setShowPrefs((s) => !s)}
      >
        {showPrefs ? 'Hide preferences' : 'Customize name & topics'}
      </button>
      {showPrefs && (
        <div className="nl-prefs">
          <input
            type="text"
            className="nl-name-input"
            placeholder="Your Name (optional)"
            aria-label="Your Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <div className="nl-topics">
            {NEWSLETTER_TOPICS.map((t) => (
              <label key={t} className="nl-check">
                <input type="checkbox" checked={topics.includes(t)} onChange={() => toggleTopic(t)} />
                <span>{t}</span>
              </label>
            ))}
          </div>
          <div className="nl-freq">
            {['Weekly', 'Monthly', 'Key Notices'].map((f) => (
              <label key={f} className="nl-check">
                <input type="radio" name="nl-freq" checked={frequency === f} onChange={() => setFrequency(f)} />
                <span>{f}</span>
              </label>
            ))}
          </div>
        </div>
      )}
      {saved && <p className="nl-success">Thank you for subscribing to university updates.</p>}
    </form>
  )
}
