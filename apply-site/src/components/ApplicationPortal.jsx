import { useState } from 'react'
import {
  CheckCircle2,
  Save,
  LogOut,
  Upload,
  FileText,
  Printer,
  ArrowLeft,
  ArrowRight,
  Loader2,
  ExternalLink,
  AlertCircle,
} from 'lucide-react'
import { supabase, uploadApplicationDocument } from '../lib/supabase'

const STEPS = [
  { num: 1, title: 'Personal & Family' },
  { num: 2, title: 'Address & Academics' },
  { num: 3, title: 'Preferences & Docs' },
  { num: 4, title: 'Review & Submit' },
]

function buildInitialState(registration, existingApp) {
  const parts = (registration?.full_name || '').split(/\s+/)
  return {
    first_name: existingApp?.first_name ?? parts[0] ?? '',
    middle_name: existingApp?.middle_name ?? (parts.length > 2 ? parts.slice(1, -1).join(' ') : ''),
    last_name: existingApp?.last_name ?? (parts.length > 1 ? parts[parts.length - 1] : ''),
    date_of_birth: existingApp?.date_of_birth ?? '',
    gender: existingApp?.gender ?? '',
    blood_group: existingApp?.blood_group ?? '',
    nationality: existingApp?.nationality ?? 'Indian',
    religion: existingApp?.religion ?? '',
    social_category: existingApp?.social_category ?? '',
    differently_abled: existingApp?.differently_abled ?? false,
    aadhaar_number: existingApp?.aadhaar_number ?? '',
    alternate_mobile: existingApp?.alternate_mobile ?? '',
    father_name: existingApp?.father_name ?? '',
    father_occupation: existingApp?.father_occupation ?? '',
    father_mobile: existingApp?.father_mobile ?? '',
    father_email: existingApp?.father_email ?? '',
    mother_name: existingApp?.mother_name ?? '',
    mother_occupation: existingApp?.mother_occupation ?? '',
    mother_mobile: existingApp?.mother_mobile ?? '',
    annual_family_income: existingApp?.annual_family_income ?? '',
    correspondence_address: existingApp?.correspondence_address ?? '',
    correspondence_city: existingApp?.correspondence_city ?? registration?.city_name ?? '',
    correspondence_state: existingApp?.correspondence_state ?? registration?.state_name ?? '',
    correspondence_pincode: existingApp?.correspondence_pincode ?? '',
    same_as_correspondence: existingApp?.same_as_correspondence ?? true,
    permanent_address: existingApp?.permanent_address ?? '',
    permanent_city: existingApp?.permanent_city ?? '',
    permanent_state: existingApp?.permanent_state ?? '',
    permanent_pincode: existingApp?.permanent_pincode ?? '',
    ssc_board: existingApp?.ssc_board ?? '',
    ssc_school: existingApp?.ssc_school ?? '',
    ssc_passing_year: existingApp?.ssc_passing_year ?? '',
    ssc_hall_ticket: existingApp?.ssc_hall_ticket ?? '',
    ssc_percentage: existingApp?.ssc_percentage ?? '',
    inter_board: existingApp?.inter_board ?? '',
    inter_college: existingApp?.inter_college ?? '',
    inter_stream: existingApp?.inter_stream ?? '',
    inter_passing_year: existingApp?.inter_passing_year ?? '',
    inter_hall_ticket: existingApp?.inter_hall_ticket ?? '',
    inter_percentage: existingApp?.inter_percentage ?? '',
    ug_university: existingApp?.ug_university ?? '',
    ug_college: existingApp?.ug_college ?? '',
    ug_degree: existingApp?.ug_degree ?? '',
    ug_passing_year: existingApp?.ug_passing_year ?? '',
    ug_percentage: existingApp?.ug_percentage ?? '',
    entrance_exam_name: existingApp?.entrance_exam_name ?? '',
    entrance_hall_ticket: existingApp?.entrance_hall_ticket ?? '',
    entrance_rank: existingApp?.entrance_rank ?? '',
    entrance_score: existingApp?.entrance_score ?? '',
    campus_preference: existingApp?.campus_preference ?? 'Surampalem Main Campus',
    study_mode: existingApp?.study_mode ?? 'Full-Time',
    hostel_required: existingApp?.hostel_required ?? false,
    transport_required: existingApp?.transport_required ?? false,
    scholarship_applied: existingApp?.scholarship_applied ?? false,
    how_heard_about_us: existingApp?.how_heard_about_us ?? '',
    statement_of_purpose: existingApp?.statement_of_purpose ?? '',
    portfolio_url: existingApp?.portfolio_url ?? '',
    photo_url: existingApp?.photo_url ?? '',
    signature_url: existingApp?.signature_url ?? '',
    ssc_marksheet_url: existingApp?.ssc_marksheet_url ?? '',
    inter_marksheet_url: existingApp?.inter_marksheet_url ?? '',
    id_proof_url: existingApp?.id_proof_url ?? '',
    declaration_accepted: existingApp?.declaration_accepted ?? false,
    declaration_place: existingApp?.declaration_place ?? registration?.city_name ?? '',
    declaration_date: existingApp?.declaration_date ?? new Date().toISOString().split('T')[0],
    status: existingApp?.status ?? 'Draft',
  }
}

export function ApplicationPortal({ registration, application, onBackHome, onLogout, onApplicationUpdated }) {
  const [step, setStep] = useState(application?.current_step || 1)
  const [form, setForm] = useState(() => buildInitialState(registration, application))
  const [saving, setSaving] = useState(false)
  const [uploadingField, setUploadingField] = useState('')
  const [statusMsg, setStatusMsg] = useState(null)

  const updateField = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }))
  }

  const calcCompletion = () => {
    const tracked = [
      form.first_name, form.date_of_birth, form.gender, form.social_category,
      form.father_name, form.father_mobile, form.mother_name,
      form.correspondence_address, form.correspondence_pincode,
      form.ssc_board, form.ssc_school, form.ssc_percentage,
      form.inter_board, form.inter_college, form.inter_percentage,
      form.entrance_exam_name, form.campus_preference,
      form.photo_url || form.ssc_marksheet_url,
      form.declaration_accepted ? 'yes' : '',
    ]
    const filled = tracked.filter((v) => String(v || '').trim() !== '').length
    return Math.min(100, Math.max(15, Math.round((filled / tracked.length) * 100)))
  }

  const persistApplication = async (nextStep = step, finalSubmit = false) => {
    setSaving(true)
    setStatusMsg(null)
    try {
      const completion = finalSubmit ? 100 : calcCompletion()
      const payload = {
        ...form,
        date_of_birth: form.date_of_birth || null,
        declaration_date: form.declaration_date || null,
        permanent_address: form.same_as_correspondence ? form.correspondence_address : form.permanent_address,
        permanent_city: form.same_as_correspondence ? form.correspondence_city : form.permanent_city,
        permanent_state: form.same_as_correspondence ? form.correspondence_state : form.permanent_state,
        permanent_pincode: form.same_as_correspondence ? form.correspondence_pincode : form.permanent_pincode,
        current_step: nextStep,
        completion_percent: completion,
        status: finalSubmit ? 'Submitted' : form.status === 'Submitted' ? 'Submitted' : 'Draft',
        submitted_at: finalSubmit ? new Date().toISOString() : application?.submitted_at || null,
      }

      const { data: savedApp, error } = await supabase
        .from('apply_applications')
        .upsert(
          {
            registration_id: registration.id,
            application_no: registration.application_no,
            ...payload,
          },
          { onConflict: 'registration_id' }
        )
        .select()
        .single()

      if (error) throw error

      await supabase
        .from('apply_registrations')
        .update({ status: finalSubmit ? 'Submitted' : 'In Progress' })
        .eq('id', registration.id)

      setForm((prev) => ({ ...prev, status: savedApp.status }))
      onApplicationUpdated(savedApp)
      setStatusMsg({
        type: 'success',
        text: finalSubmit
          ? `Application ${registration.application_no} submitted successfully!`
          : 'Progress saved to database.',
      })
      return true
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message || 'Could not save application.' })
      return false
    } finally {
      setSaving(false)
    }
  }

  const handleFileUpload = async (fieldKey, docLabel, file) => {
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      setStatusMsg({ type: 'error', text: `${docLabel} must be smaller than 5 MB.` })
      return
    }
    setUploadingField(fieldKey)
    setStatusMsg(null)
    try {
      const publicUrl = await uploadApplicationDocument(registration.application_no, fieldKey, file)
      updateField(fieldKey, publicUrl)
      setStatusMsg({ type: 'success', text: `${docLabel} uploaded securely to Supabase Storage.` })
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message || `Failed to upload ${docLabel}.` })
    } finally {
      setUploadingField('')
    }
  }

  const handleNext = async () => {
    const next = Math.min(4, step + 1)
    await persistApplication(next, false)
    setStep(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleFinalSubmit = async (e) => {
    e.preventDefault()
    if (!form.declaration_accepted) {
      setStatusMsg({ type: 'error', text: 'Please accept the declaration checkbox before submitting.' })
      return
    }
    await persistApplication(4, true)
  }

  const completionPct = form.status === 'Submitted' ? 100 : calcCompletion()

  return (
    <div className="portal-page">
      <div className="portal-topbar">
        <div className="container portal-topbar-inner">
          <div className="portal-meta">
            <button type="button" className="portal-link-btn" onClick={onBackHome}>
              <ArrowLeft size={16} /> Back to Home
            </button>
            <div className="portal-id-group">
              <span className="portal-app-no">{registration.application_no}</span>
              <span className={`portal-status-badge ${form.status.toLowerCase()}`}>
                {form.status}
              </span>
            </div>
          </div>

          <div className="portal-actions">
            <button type="button" className="portal-outline-btn" onClick={() => window.print()}>
              <Printer size={15} /> Print
            </button>
            <button type="button" className="portal-outline-btn" onClick={() => persistApplication(step, false)} disabled={saving}>
              <Save size={15} /> {saving ? 'Saving...' : 'Save Draft'}
            </button>
            <button type="button" className="portal-logout-btn" onClick={onLogout}>
              <LogOut size={15} /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="container portal-content">
        {/* Applicant Summary Banner */}
        <div className="portal-summary-card">
          <div>
            <h1>{registration.full_name}</h1>
            <p>
              <strong>{registration.program_name}</strong> — {registration.specialization_name}
              {' · '}
              {registration.city_name}, {registration.state_name}
              {' · '}
              {registration.email}
            </p>
          </div>
          <div className="portal-progress-box">
            <div className="portal-progress-label">
              <span>Completion</span>
              <strong>{completionPct}%</strong>
            </div>
            <div className="portal-progress-track">
              <div className="portal-progress-fill" style={{ width: `${completionPct}%` }} />
            </div>
          </div>
        </div>

        {/* Stepper */}
        <div className="portal-stepper">
          {STEPS.map((s) => (
            <button
              key={s.num}
              type="button"
              className={`portal-step-btn ${step === s.num ? 'active' : ''} ${step > s.num ? 'done' : ''}`}
              onClick={() => setStep(s.num)}
            >
              <span className="portal-step-num">
                {step > s.num ? <CheckCircle2 size={15} /> : s.num}
              </span>
              <span className="portal-step-title">{s.title}</span>
            </button>
          ))}
        </div>

        {statusMsg && (
          <div className={`portal-alert ${statusMsg.type}`}>
            {statusMsg.type === 'success' ? <CheckCircle2 size={17} /> : <AlertCircle size={17} />}
            <span>{statusMsg.text}</span>
          </div>
        )}

        <form className="portal-form-card" onSubmit={handleFinalSubmit}>
          {step === 1 && (
            <div className="portal-section">
              <h2>Personal Information</h2>
              <div className="portal-grid-3">
                <label className="portal-field">
                  <span>First Name *</span>
                  <input type="text" className="au-input" value={form.first_name} onChange={(e) => updateField('first_name', e.target.value.toUpperCase())} required />
                </label>
                <label className="portal-field">
                  <span>Middle Name</span>
                  <input type="text" className="au-input" value={form.middle_name} onChange={(e) => updateField('middle_name', e.target.value.toUpperCase())} />
                </label>
                <label className="portal-field">
                  <span>Last Name</span>
                  <input type="text" className="au-input" value={form.last_name} onChange={(e) => updateField('last_name', e.target.value.toUpperCase())} />
                </label>
                <label className="portal-field">
                  <span>Date of Birth *</span>
                  <input type="date" className="au-input" value={form.date_of_birth} onChange={(e) => updateField('date_of_birth', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Gender *</span>
                  <select className="au-input au-select" value={form.gender} onChange={(e) => updateField('gender', e.target.value)}>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
                <label className="portal-field">
                  <span>Blood Group</span>
                  <select className="au-input au-select" value={form.blood_group} onChange={(e) => updateField('blood_group', e.target.value)}>
                    <option value="">Select Blood Group</option>
                    {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((bg) => (
                      <option key={bg} value={bg}>{bg}</option>
                    ))}
                  </select>
                </label>
                <label className="portal-field">
                  <span>Nationality</span>
                  <input type="text" className="au-input" value={form.nationality} onChange={(e) => updateField('nationality', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Religion</span>
                  <select className="au-input au-select" value={form.religion} onChange={(e) => updateField('religion', e.target.value)}>
                    <option value="">Select Religion</option>
                    <option value="Hindu">Hindu</option>
                    <option value="Muslim">Muslim</option>
                    <option value="Christian">Christian</option>
                    <option value="Sikh">Sikh</option>
                    <option value="Buddhist">Buddhist</option>
                    <option value="Jain">Jain</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
                <label className="portal-field">
                  <span>Social Category</span>
                  <select className="au-input au-select" value={form.social_category} onChange={(e) => updateField('social_category', e.target.value)}>
                    <option value="">Select Category</option>
                    <option value="General / OC">General / OC</option>
                    <option value="BC-A / BC-B / BC-C / BC-D / BC-E">OBC / BC</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="EWS">EWS</option>
                  </select>
                </label>
                <label className="portal-field">
                  <span>Aadhaar Number</span>
                  <input type="text" className="au-input" maxLength={12} placeholder="12-digit Aadhaar" value={form.aadhaar_number} onChange={(e) => updateField('aadhaar_number', e.target.value.replace(/\D/g, '').slice(0, 12))} />
                </label>
                <label className="portal-field">
                  <span>Alternate Mobile</span>
                  <input type="tel" className="au-input" maxLength={12} value={form.alternate_mobile} onChange={(e) => updateField('alternate_mobile', e.target.value.replace(/\D/g, '').slice(0, 12))} />
                </label>
                <label className="portal-checkbox-card">
                  <input type="checkbox" checked={form.differently_abled} onChange={(e) => updateField('differently_abled', e.target.checked)} />
                  <span>Differently Abled (PwD)</span>
                </label>
              </div>

              <h2 className="portal-sub-heading">Parent / Guardian Details</h2>
              <div className="portal-grid-3">
                <label className="portal-field">
                  <span>Father&apos;s Name</span>
                  <input type="text" className="au-input" value={form.father_name} onChange={(e) => updateField('father_name', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Father&apos;s Occupation</span>
                  <input type="text" className="au-input" value={form.father_occupation} onChange={(e) => updateField('father_occupation', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Father&apos;s Mobile</span>
                  <input type="tel" className="au-input" maxLength={12} value={form.father_mobile} onChange={(e) => updateField('father_mobile', e.target.value.replace(/\D/g, '').slice(0, 12))} />
                </label>
                <label className="portal-field">
                  <span>Father&apos;s Email</span>
                  <input type="email" className="au-input" value={form.father_email} onChange={(e) => updateField('father_email', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Mother&apos;s Name</span>
                  <input type="text" className="au-input" value={form.mother_name} onChange={(e) => updateField('mother_name', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Mother&apos;s Occupation</span>
                  <input type="text" className="au-input" value={form.mother_occupation} onChange={(e) => updateField('mother_occupation', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Mother&apos;s Mobile</span>
                  <input type="tel" className="au-input" maxLength={12} value={form.mother_mobile} onChange={(e) => updateField('mother_mobile', e.target.value.replace(/\D/g, '').slice(0, 12))} />
                </label>
                <label className="portal-field">
                  <span>Annual Family Income</span>
                  <select className="au-input au-select" value={form.annual_family_income} onChange={(e) => updateField('annual_family_income', e.target.value)}>
                    <option value="">Select Income Range</option>
                    <option value="Below ₹2 Lakhs">Below ₹2 Lakhs</option>
                    <option value="₹2 – ₹5 Lakhs">₹2 – ₹5 Lakhs</option>
                    <option value="₹5 – ₹10 Lakhs">₹5 – ₹10 Lakhs</option>
                    <option value="₹10 – ₹20 Lakhs">₹10 – ₹20 Lakhs</option>
                    <option value="Above ₹20 Lakhs">Above ₹20 Lakhs</option>
                  </select>
                </label>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="portal-section">
              <h2>Correspondence Address</h2>
              <div className="portal-grid-3">
                <label className="portal-field span-2">
                  <span>Street Address / House No.</span>
                  <input type="text" className="au-input" value={form.correspondence_address} onChange={(e) => updateField('correspondence_address', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Pincode</span>
                  <input type="text" className="au-input" maxLength={6} value={form.correspondence_pincode} onChange={(e) => updateField('correspondence_pincode', e.target.value.replace(/\D/g, '').slice(0, 6))} />
                </label>
                <label className="portal-field">
                  <span>City</span>
                  <input type="text" className="au-input" value={form.correspondence_city} onChange={(e) => updateField('correspondence_city', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>State</span>
                  <input type="text" className="au-input" value={form.correspondence_state} onChange={(e) => updateField('correspondence_state', e.target.value)} />
                </label>
              </div>

              <label className="au-checkbox-row portal-inline-check">
                <input type="checkbox" checked={form.same_as_correspondence} onChange={(e) => updateField('same_as_correspondence', e.target.checked)} />
                <span>Permanent address is the same as correspondence address</span>
              </label>

              {!form.same_as_correspondence && (
                <div className="portal-grid-3">
                  <label className="portal-field span-2">
                    <span>Permanent Street Address</span>
                    <input type="text" className="au-input" value={form.permanent_address} onChange={(e) => updateField('permanent_address', e.target.value)} />
                  </label>
                  <label className="portal-field">
                    <span>Pincode</span>
                    <input type="text" className="au-input" maxLength={6} value={form.permanent_pincode} onChange={(e) => updateField('permanent_pincode', e.target.value.replace(/\D/g, '').slice(0, 6))} />
                  </label>
                  <label className="portal-field">
                    <span>City</span>
                    <input type="text" className="au-input" value={form.permanent_city} onChange={(e) => updateField('permanent_city', e.target.value)} />
                  </label>
                  <label className="portal-field">
                    <span>State</span>
                    <input type="text" className="au-input" value={form.permanent_state} onChange={(e) => updateField('permanent_state', e.target.value)} />
                  </label>
                </div>
              )}

              <h2 className="portal-sub-heading">10th / SSC Academic Details</h2>
              <div className="portal-grid-3">
                <label className="portal-field">
                  <span>Board</span>
                  <select className="au-input au-select" value={form.ssc_board} onChange={(e) => updateField('ssc_board', e.target.value)}>
                    <option value="">Select Board</option>
                    <option value="SSC (State Board)">SSC (State Board)</option>
                    <option value="CBSE">CBSE</option>
                    <option value="ICSE">ICSE</option>
                    <option value="NIOS">NIOS</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
                <label className="portal-field span-2">
                  <span>School Name</span>
                  <input type="text" className="au-input" value={form.ssc_school} onChange={(e) => updateField('ssc_school', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Passing Year</span>
                  <input type="number" min="2000" max="2027" className="au-input" value={form.ssc_passing_year} onChange={(e) => updateField('ssc_passing_year', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Hall Ticket No.</span>
                  <input type="text" className="au-input" value={form.ssc_hall_ticket} onChange={(e) => updateField('ssc_hall_ticket', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Percentage / CGPA</span>
                  <input type="text" className="au-input" placeholder="e.g. 92.4% or 9.6" value={form.ssc_percentage} onChange={(e) => updateField('ssc_percentage', e.target.value)} />
                </label>
              </div>

              <h2 className="portal-sub-heading">12th / Intermediate / Diploma</h2>
              <div className="portal-grid-3">
                <label className="portal-field">
                  <span>Board</span>
                  <input type="text" className="au-input" placeholder="BIEAP / CBSE / ISC" value={form.inter_board} onChange={(e) => updateField('inter_board', e.target.value)} />
                </label>
                <label className="portal-field span-2">
                  <span>College / Institute Name</span>
                  <input type="text" className="au-input" value={form.inter_college} onChange={(e) => updateField('inter_college', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Stream / Group</span>
                  <select className="au-input au-select" value={form.inter_stream} onChange={(e) => updateField('inter_stream', e.target.value)}>
                    <option value="">Select Stream</option>
                    <option value="MPC">MPC (Maths, Physics, Chemistry)</option>
                    <option value="BiPC">BiPC (Biology, Physics, Chemistry)</option>
                    <option value="MEC / CEC">MEC / CEC (Commerce)</option>
                    <option value="Diploma">Polytechnic / Diploma</option>
                    <option value="Arts / Humanities">Arts / Humanities</option>
                  </select>
                </label>
                <label className="portal-field">
                  <span>Passing Year</span>
                  <input type="number" min="2005" max="2027" className="au-input" value={form.inter_passing_year} onChange={(e) => updateField('inter_passing_year', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Percentage / CGPA</span>
                  <input type="text" className="au-input" value={form.inter_percentage} onChange={(e) => updateField('inter_percentage', e.target.value)} />
                </label>
              </div>

              <h2 className="portal-sub-heading">Graduation Details (For PG / Ph.D)</h2>
              <div className="portal-grid-3">
                <label className="portal-field">
                  <span>University</span>
                  <input type="text" className="au-input" value={form.ug_university} onChange={(e) => updateField('ug_university', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Degree</span>
                  <input type="text" className="au-input" placeholder="B.Tech / B.Sc / BBA / B.Pharm" value={form.ug_degree} onChange={(e) => updateField('ug_degree', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Percentage / CGPA</span>
                  <input type="text" className="au-input" value={form.ug_percentage} onChange={(e) => updateField('ug_percentage', e.target.value)} />
                </label>
              </div>

              <h2 className="portal-sub-heading">Entrance Exam Scores</h2>
              <div className="portal-grid-3">
                <label className="portal-field">
                  <span>Entrance Exam</span>
                  <select className="au-input au-select" value={form.entrance_exam_name} onChange={(e) => updateField('entrance_exam_name', e.target.value)}>
                    <option value="">Select Exam</option>
                    <option value="AP EAPCET">AP EAPCET</option>
                    <option value="TS EAPCET">TS EAPCET</option>
                    <option value="JEE Main">JEE Main</option>
                    <option value="GATE">GATE</option>
                    <option value="CAT / MAT / ICET">CAT / MAT / ICET</option>
                    <option value="GPAT">GPAT</option>
                    <option value="ASAT (Aditya Entrance)">ASAT (Aditya Entrance)</option>
                    <option value="Not Appeared Yet">Not Appeared Yet</option>
                  </select>
                </label>
                <label className="portal-field">
                  <span>Hall Ticket Number</span>
                  <input type="text" className="au-input" value={form.entrance_hall_ticket} onChange={(e) => updateField('entrance_hall_ticket', e.target.value)} />
                </label>
                <label className="portal-field">
                  <span>Rank / Percentile</span>
                  <input type="text" className="au-input" value={form.entrance_rank} onChange={(e) => updateField('entrance_rank', e.target.value)} />
                </label>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="portal-section">
              <h2>Campus Preferences & Additional Details</h2>
              <div className="portal-grid-3">
                <label className="portal-field">
                  <span>Campus Preference</span>
                  <select className="au-input au-select" value={form.campus_preference} onChange={(e) => updateField('campus_preference', e.target.value)}>
                    <option value="Surampalem Main Campus">Surampalem Main Campus</option>
                    <option value="Kakinada City Center">Kakinada City Center</option>
                  </select>
                </label>
                <label className="portal-field">
                  <span>Study Mode</span>
                  <select className="au-input au-select" value={form.study_mode} onChange={(e) => updateField('study_mode', e.target.value)}>
                    <option value="Full-Time">Full-Time</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </label>
                <label className="portal-field">
                  <span>How did you hear about us?</span>
                  <select className="au-input au-select" value={form.how_heard_about_us} onChange={(e) => updateField('how_heard_about_us', e.target.value)}>
                    <option value="">Select Source</option>
                    <option value="Google Search">Google Search</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Friends / Alumni">Friends / Alumni</option>
                    <option value="School / College Counselor">School / College Counselor</option>
                    <option value="Education Fair">Education Fair</option>
                    <option value="Newspaper / TV">Newspaper / TV</option>
                  </select>
                </label>
                <label className="portal-checkbox-card">
                  <input type="checkbox" checked={form.hostel_required} onChange={(e) => updateField('hostel_required', e.target.checked)} />
                  <span>Require Hostel Accommodation</span>
                </label>
                <label className="portal-checkbox-card">
                  <input type="checkbox" checked={form.transport_required} onChange={(e) => updateField('transport_required', e.target.checked)} />
                  <span>Require University Bus Transport</span>
                </label>
                <label className="portal-checkbox-card">
                  <input type="checkbox" checked={form.scholarship_applied} onChange={(e) => updateField('scholarship_applied', e.target.checked)} />
                  <span>Apply for Merit Scholarship</span>
                </label>
                <label className="portal-field span-3">
                  <span>Portfolio / LinkedIn / GitHub URL (optional)</span>
                  <input type="url" className="au-input" placeholder="https://..." value={form.portfolio_url} onChange={(e) => updateField('portfolio_url', e.target.value)} />
                </label>
                <label className="portal-field span-3">
                  <span>Statement of Purpose (optional)</span>
                  <textarea className="au-input au-textarea" rows={3} placeholder="Tell us briefly about your academic interests and career goals..." value={form.statement_of_purpose} onChange={(e) => updateField('statement_of_purpose', e.target.value)} />
                </label>
              </div>

              <h2 className="portal-sub-heading">Upload Supporting Documents (Supabase Storage)</h2>
              <p className="portal-hint">Accepted formats: JPG, PNG, WebP, or PDF (max 5 MB each).</p>
              <div className="portal-docs-grid">
                {[
                  { key: 'photo_url', label: 'Passport Size Photo' },
                  { key: 'signature_url', label: 'Applicant Signature' },
                  { key: 'ssc_marksheet_url', label: '10th / SSC Marksheet' },
                  { key: 'inter_marksheet_url', label: '12th / Inter Marksheet' },
                  { key: 'id_proof_url', label: 'Aadhaar / ID Proof' },
                ].map((doc) => {
                  const uploadedUrl = form[doc.key]
                  const isUploading = uploadingField === doc.key
                  return (
                    <div key={doc.key} className={`doc-upload-card ${uploadedUrl ? 'uploaded' : ''}`}>
                      <div className="doc-upload-info">
                        <FileText size={18} />
                        <div>
                          <strong>{doc.label}</strong>
                          <span>{uploadedUrl ? 'Uploaded to cloud storage' : 'Not uploaded yet'}</span>
                        </div>
                      </div>
                      <div className="doc-upload-actions">
                        {uploadedUrl && (
                          <a href={uploadedUrl} target="_blank" rel="noreferrer" className="doc-view-link">
                            <ExternalLink size={14} /> View
                          </a>
                        )}
                        <label className="doc-upload-btn">
                          {isUploading ? <Loader2 size={14} className="spin" /> : <Upload size={14} />}
                          <span>{isUploading ? 'Uploading...' : uploadedUrl ? 'Replace' : 'Upload'}</span>
                          <input
                            type="file"
                            hidden
                            accept=".jpg,.jpeg,.png,.webp,.pdf"
                            onChange={(e) => handleFileUpload(doc.key, doc.label, e.target.files?.[0])}
                          />
                        </label>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="portal-section">
              <h2>Review & Final Declaration</h2>
              <div className="review-grid">
                <div className="review-box">
                  <h4>Registration</h4>
                  <p><span>App No:</span> <strong>{registration.application_no}</strong></p>
                  <p><span>Name:</span> <strong>{registration.full_name}</strong></p>
                  <p><span>Email:</span> <strong>{registration.email}</strong></p>
                  <p><span>Mobile:</span> <strong>{registration.country_code} {registration.mobile_number}</strong></p>
                  <p><span>OTP Verified:</span> <strong>{registration.otp_verified ? 'Yes' : 'Pending'}</strong></p>
                </div>
                <div className="review-box">
                  <h4>Program Choice</h4>
                  <p><span>Program:</span> <strong>{registration.program_name}</strong></p>
                  <p><span>Specialization:</span> <strong>{registration.specialization_name}</strong></p>
                  <p><span>Campus:</span> <strong>{form.campus_preference}</strong></p>
                  <p><span>Mode:</span> <strong>{form.study_mode}</strong></p>
                  <p><span>Hostel / Bus:</span> <strong>{form.hostel_required ? 'Hostel' : 'No Hostel'} · {form.transport_required ? 'Bus' : 'No Bus'}</strong></p>
                </div>
                <div className="review-box">
                  <h4>Academics</h4>
                  <p><span>10th Board:</span> <strong>{form.ssc_board || '—'} ({form.ssc_percentage || '—'})</strong></p>
                  <p><span>12th Board:</span> <strong>{form.inter_board || '—'} ({form.inter_percentage || '—'})</strong></p>
                  <p><span>Entrance Exam:</span> <strong>{form.entrance_exam_name || '—'}</strong></p>
                  <p><span>Rank:</span> <strong>{form.entrance_rank || '—'}</strong></p>
                </div>
                <div className="review-box">
                  <h4>Family & Address</h4>
                  <p><span>Father:</span> <strong>{form.father_name || '—'}</strong></p>
                  <p><span>Mother:</span> <strong>{form.mother_name || '—'}</strong></p>
                  <p><span>City / State:</span> <strong>{form.correspondence_city}, {form.correspondence_state}</strong></p>
                  <p><span>Category:</span> <strong>{form.social_category || '—'}</strong></p>
                </div>
              </div>

              <div className="declaration-box">
                <label className="au-checkbox-row">
                  <input
                    type="checkbox"
                    checked={form.declaration_accepted}
                    onChange={(e) => updateField('declaration_accepted', e.target.checked)}
                    required
                  />
                  <span>
                    I hereby declare that all particulars stated in this application are true, complete, and correct to the best of my knowledge and belief.
                  </span>
                </label>
                <div className="au-grid-2 declaration-meta">
                  <label className="portal-field">
                    <span>Place</span>
                    <input type="text" className="au-input" value={form.declaration_place} onChange={(e) => updateField('declaration_place', e.target.value)} />
                  </label>
                  <label className="portal-field">
                    <span>Date</span>
                    <input type="date" className="au-input" value={form.declaration_date} onChange={(e) => updateField('declaration_date', e.target.value)} />
                  </label>
                </div>
              </div>
            </div>
          )}

          <div className="portal-nav-row">
            {step > 1 ? (
              <button type="button" className="portal-outline-btn lg" onClick={() => setStep(step - 1)}>
                <ArrowLeft size={16} /> Previous Step
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button type="button" className="au-submit-btn portal-next-btn" onClick={handleNext} disabled={saving}>
                {saving ? 'SAVING...' : 'SAVE & CONTINUE'} <ArrowRight size={16} />
              </button>
            ) : (
              <button type="submit" className="au-submit-btn portal-next-btn" disabled={saving}>
                {saving ? (
                  <>
                    <Loader2 size={16} className="spin" /> SUBMITTING...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={16} /> {form.status === 'Submitted' ? 'UPDATE SUBMITTED APPLICATION' : 'SUBMIT FINAL APPLICATION'}
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
