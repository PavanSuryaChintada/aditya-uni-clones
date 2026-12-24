import { useState, useMemo } from 'react'
import {
  X,
  Upload,
  CheckCircle2,
  Loader2,
  Calculator,
  Calendar,
  Clock,
  Star,
  Send,
  FileText,
  ShieldCheck,
  Sparkles,
  Mail,
} from 'lucide-react'
import { supabase, uploadOnlineFile } from '../lib/supabase'
import { INDIAN_STATES } from '../data/fallbackData'

const SKILL_OPTIONS = [
  'Generative AI & Prompting',
  'Financial Modeling',
  'Business Analytics (Python/BI)',
  'Digital Growth & MarTech',
  'Strategic Leadership',
  'Supply Chain Optimization',
]

const GOAL_OPTIONS = [
  'Promotion to Leadership / CXO',
  'Career Switch / Consulting',
  'Start or Scale a Business',
  'Global Degree Credential',
]

const CONTACT_CHANNELS = ['Phone Call', 'WhatsApp', 'Email', 'Video Zoom']

const CALLBACK_TOPICS = [
  'Fee Structure & EMI',
  'AI Certification / SUNY Pathway',
  'Specialization Advice',
  'Eligibility Check',
  'Scholarship Waiver',
  'Corporate Sponsorship',
]

const FEEDBACK_TAGS = [
  'Clear Curriculum Info',
  'Helpful Counseling',
  'Flexible Weekend Format',
  'Fast Website',
  'Easy Brochure Access',
]

function toggleInArray(arr, val) {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]
}

/* =====================================================================
   1. INTERACTIVE EMI & SCHOLARSHIP CALCULATOR (Saves to online_emi_checks)
   ===================================================================== */
export function EmiCalculatorSection({ programs, onNotify }) {
  const [spec, setSpec] = useState(programs[0]?.specialization_name || 'Business Analytics & AI')
  const [downPayment, setDownPayment] = useState(35000)
  const [tenureMonths, setTenureMonths] = useState(24)
  const [workExp, setWorkExp] = useState(4)
  const [gradPct, setGradPct] = useState(74)
  const [corporateSponsored, setCorporateSponsored] = useState(false)

  const [lead, setLead] = useState({ full_name: '', email: '', mobile: '' })
  const [saving, setSaving] = useState(false)
  const [savedRef, setSavedRef] = useState('')

  const totalFee = 350000
  const calc = useMemo(() => {
    let pct = 0
    if (gradPct >= 85) pct += 15
    else if (gradPct >= 75) pct += 10
    else if (gradPct >= 65) pct += 5
    if (workExp >= 6) pct += 5
    else if (workExp >= 3) pct += 3
    if (corporateSponsored) pct += 5
    pct = Math.min(25, pct)
    const scholarshipAmount = Math.round((totalFee * pct) / 100)
    const netFee = Math.max(0, totalFee - scholarshipAmount - downPayment)
    const monthlyEmi = Math.round(netFee / tenureMonths)
    return { pct, scholarshipAmount, netFee, monthlyEmi }
  }, [downPayment, tenureMonths, workExp, gradPct, corporateSponsored])

  async function handleSaveCalc(e) {
    e.preventDefault()
    if (!lead.full_name.trim() || !lead.email.trim() || !lead.mobile.trim()) {
      onNotify({ type: 'error', title: 'Details Needed', message: 'Enter your name, email, and mobile to lock this scholarship quote.' })
      return
    }
    setSaving(true)
    const ref = `EMI-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      const { error } = await supabase.from('online_emi_checks').insert({
        calc_ref: ref,
        full_name: lead.full_name.trim(),
        email: lead.email.trim().toLowerCase(),
        mobile: lead.mobile.trim(),
        specialization: spec,
        total_fee: totalFee,
        scholarship_pct: calc.pct,
        scholarship_amount: calc.scholarshipAmount,
        down_payment: downPayment,
        tenure_months: tenureMonths,
        monthly_emi: calc.monthlyEmi,
        work_experience_years: workExp,
        graduation_percentage: gradPct,
        corporate_sponsored: corporateSponsored,
      })
      if (error) throw error
      setSavedRef(ref)
      onNotify({
        type: 'success',
        title: `Scholarship Quote Locked (${calc.pct}% Off)`,
        message: `Ref: ${ref} · Est. EMI ₹${calc.monthlyEmi.toLocaleString('en-IN')}/mo saved to DB.`,
      })
      setLead({ full_name: '', email: '', mobile: '' })
    } catch (err) {
      onNotify({ type: 'error', title: 'Could Not Save Quote', message: err.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <section id="emi-calculator" className="section-block section-light">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">TRANSPARENT FEES &amp; SCHOLARSHIPS</span>
          <h2>Interactive Fee, Scholarship &amp; No-Cost EMI Calculator</h2>
          <p>Slide your profile metrics to preview your merit waiver and lock your personalized EMI quote directly into our admissions database.</p>
        </div>

        <div className="emi-grid">
          <div className="emi-controls-card">
            <div className="field-group">
              <label htmlFor="emi-spec">Target Specialization</label>
              <select id="emi-spec" value={spec} onChange={(e) => setSpec(e.target.value)}>
                {programs.map((p) => (
                  <option key={p.slug} value={p.specialization_name}>{p.specialization_name}</option>
                ))}
              </select>
            </div>

            <div className="range-group">
              <div className="range-head">
                <label htmlFor="emi-grad">Graduation Score (%)</label>
                <strong>{gradPct}%</strong>
              </div>
              <input id="emi-grad" type="range" min="50" max="98" value={gradPct} onChange={(e) => setGradPct(Number(e.target.value))} />
            </div>

            <div className="range-group">
              <div className="range-head">
                <label htmlFor="emi-exp">Full-Time Work Experience</label>
                <strong>{workExp} {workExp === 1 ? 'Year' : 'Years'}</strong>
              </div>
              <input id="emi-exp" type="range" min="0" max="20" value={workExp} onChange={(e) => setWorkExp(Number(e.target.value))} />
            </div>

            <div className="range-group">
              <div className="range-head">
                <label htmlFor="emi-down">Initial Down Payment</label>
                <strong>₹{downPayment.toLocaleString('en-IN')}</strong>
              </div>
              <input id="emi-down" type="range" min="15000" max="150000" step="5000" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))} />
            </div>

            <div className="range-group">
              <div className="range-head">
                <label htmlFor="emi-tenure">No-Cost EMI Tenure</label>
                <strong>{tenureMonths} Months</strong>
              </div>
              <input id="emi-tenure" type="range" min="6" max="36" step="3" value={tenureMonths} onChange={(e) => setTenureMonths(Number(e.target.value))} />
            </div>

            <label className="toggle-row">
              <input
                type="checkbox"
                checked={corporateSponsored}
                onChange={(e) => setCorporateSponsored(e.target.checked)}
              />
              <span className="toggle-switch" aria-hidden="true" />
              <span>Corporate Sponsorship / Cohort Group (+5% Waiver)</span>
            </label>
          </div>

          <div className="emi-summary-card">
            <div className="emi-summary-top">
              <Calculator size={20} className="gold-ico" />
              <span>Your Personalized Quote</span>
            </div>

            <div className="emi-big-number">
              ₹{calc.monthlyEmi.toLocaleString('en-IN')}
              <span>/month (0% interest)</span>
            </div>

            <div className="emi-breakdown">
              <div><span>Total Program Fee</span><strong>₹{totalFee.toLocaleString('en-IN')}</strong></div>
              <div className="is-highlight"><span>Estimated Waiver ({calc.pct}%)</span><strong>- ₹{calc.scholarshipAmount.toLocaleString('en-IN')}</strong></div>
              <div><span>Down Payment</span><strong>- ₹{downPayment.toLocaleString('en-IN')}</strong></div>
              <div className="is-total"><span>Remaining Payable ({tenureMonths} mo)</span><strong>₹{calc.netFee.toLocaleString('en-IN')}</strong></div>
            </div>

            {savedRef ? (
              <div className="inline-success-pill">
                <CheckCircle2 size={18} />
                <span>Quote saved! Ref: <strong>{savedRef}</strong></span>
              </div>
            ) : (
              <form className="emi-save-form" onSubmit={handleSaveCalc}>
                <input type="text" placeholder="Full Name *" value={lead.full_name} onChange={(e) => setLead({ ...lead, full_name: e.target.value })} required />
                <div className="two-col-mini">
                  <input type="tel" placeholder="Mobile *" value={lead.mobile} onChange={(e) => setLead({ ...lead, mobile: e.target.value })} required />
                  <input type="email" placeholder="Email *" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} required />
                </div>
                <button type="submit" className="btn-gold-full" disabled={saving}>
                  {saving ? <Loader2 size={16} className="spin" /> : <Sparkles size={15} />}
                  <span>{saving ? 'Saving Quote...' : 'Lock Scholarship & EMI Quote'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

const TOMORROW_STR = new Date(Date.now() + 86400000).toISOString().split('T')[0]

/* =====================================================================
   2. SCHEDULE 1-ON-1 CALLBACK (date, time, radio, checkbox[], range, textarea)
   ===================================================================== */
export function CallbackSection({ programs, onNotify }) {
  const tomorrow = TOMORROW_STR

  const [form, setForm] = useState({
    full_name: '',
    mobile: '',
    email: '',
    specialization: programs[0]?.specialization_name || 'Business Analytics & AI',
    preferred_date: tomorrow,
    preferred_time: '18:30',
    timezone: 'IST (UTC+5:30)',
    call_language: 'English',
    experience_level: '2 - 5 Years',
    topics_to_discuss: ['Fee Structure & EMI', 'AI Certification / SUNY Pathway'],
    urgency_rating: 3,
    whatsapp_confirm: true,
    notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [refId, setRefId] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.full_name.trim() || !form.mobile.trim() || !form.email.trim()) {
      onNotify({ type: 'error', title: 'Missing Details', message: 'Please enter your name, mobile number, and email.' })
      return
    }
    setSubmitting(true)
    const ref = `CB-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      const { error } = await supabase.from('online_callback_requests').insert({
        callback_ref: ref,
        full_name: form.full_name.trim(),
        mobile: form.mobile.trim(),
        email: form.email.trim().toLowerCase(),
        specialization: form.specialization,
        preferred_date: form.preferred_date,
        preferred_time: form.preferred_time,
        timezone: form.timezone,
        call_language: form.call_language,
        experience_level: form.experience_level,
        topics_to_discuss: form.topics_to_discuss,
        urgency_rating: form.urgency_rating,
        whatsapp_confirm: form.whatsapp_confirm,
        notes: form.notes.trim(),
      })
      if (error) throw error
      setRefId(ref)
      onNotify({
        type: 'success',
        title: '1-on-1 Callback Scheduled!',
        message: `Ref: ${ref} · ${form.preferred_date} at ${form.preferred_time} (${form.call_language}).`,
      })
    } catch (err) {
      onNotify({ type: 'error', title: 'Scheduling Failed', message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="callback-scheduler" className="section-block section-navy">
      <div className="container">
        <div className="section-head is-dark">
          <span className="section-eyebrow">PERSONALIZED ACADEMIC GUIDANCE</span>
          <h2>Schedule a 1-on-1 Executive Counseling Call</h2>
          <p>Pick your preferred date, time slot, language, and discussion topics — stored live in our counselor queue.</p>
        </div>

        {refId ? (
          <div className="big-success-panel">
            <CheckCircle2 size={42} className="gold-ico" />
            <h3>Your Counseling Call is Confirmed!</h3>
            <p>
              Reference ID: <strong>{refId}</strong> · Scheduled for{' '}
              <strong>{form.preferred_date}</strong> at <strong>{form.preferred_time}</strong> ({form.call_language})
            </p>
            <button type="button" className="btn-gold-full" style={{ maxWidth: 260 }} onClick={() => setRefId('')}>
              Book Another Slot
            </button>
          </div>
        ) : (
          <form className="callback-card" onSubmit={handleSubmit}>
            <div className="form-grid-3">
              <div className="field-group">
                <label htmlFor="cb-name">Full Name *</label>
                <input id="cb-name" type="text" placeholder="e.g., Rohan Verma" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
              </div>
              <div className="field-group">
                <label htmlFor="cb-mobile">Mobile Number *</label>
                <input id="cb-mobile" type="tel" placeholder="+91 98765 43210" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} required />
              </div>
              <div className="field-group">
                <label htmlFor="cb-email">Work / Personal Email *</label>
                <input id="cb-email" type="email" placeholder="rohan@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
            </div>

            <div className="form-grid-4">
              <div className="field-group">
                <label htmlFor="cb-spec">Specialization</label>
                <select id="cb-spec" value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })}>
                  {programs.map((p) => (
                    <option key={p.slug} value={p.specialization_name}>{p.specialization_name}</option>
                  ))}
                </select>
              </div>
              <div className="field-group">
                <label htmlFor="cb-exp">Experience Level</label>
                <select id="cb-exp" value={form.experience_level} onChange={(e) => setForm({ ...form, experience_level: e.target.value })}>
                  <option>0 - 2 Years</option>
                  <option>2 - 5 Years</option>
                  <option>5 - 10 Years</option>
                  <option>10+ Years (Senior / CXO)</option>
                </select>
              </div>
              <div className="field-group">
                <label htmlFor="cb-date"><Calendar size={13} /> Preferred Date</label>
                <input id="cb-date" type="date" min={tomorrow} value={form.preferred_date} onChange={(e) => setForm({ ...form, preferred_date: e.target.value })} required />
              </div>
              <div className="field-group">
                <label htmlFor="cb-time"><Clock size={13} /> Preferred Time</label>
                <input id="cb-time" type="time" value={form.preferred_time} onChange={(e) => setForm({ ...form, preferred_time: e.target.value })} required />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="field-group">
                <label>Preferred Call Language</label>
                <div className="radio-pill-group">
                  {['English', 'Telugu', 'Hindi', 'Tamil'].map((lang) => (
                    <label key={lang} className={`radio-pill ${form.call_language === lang ? 'is-selected' : ''}`}>
                      <input type="radio" name="cb-lang" value={lang} checked={form.call_language === lang} onChange={() => setForm({ ...form, call_language: lang })} />
                      <span>{lang}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <div className="range-head">
                  <label htmlFor="cb-urgency">Callback Priority / Urgency</label>
                  <strong>{form.urgency_rating} / 5</strong>
                </div>
                <input id="cb-urgency" type="range" min="1" max="5" value={form.urgency_rating} onChange={(e) => setForm({ ...form, urgency_rating: Number(e.target.value) })} />
                <div className="range-labels">
                  <span>Exploring</span>
                  <span>Ready to Apply Soon</span>
                </div>
              </div>
            </div>

            <div className="field-group">
              <label>Topics You Want to Discuss (Select all that apply)</label>
              <div className="chip-check-grid">
                {CALLBACK_TOPICS.map((topic) => (
                  <label key={topic} className={`chip-check ${form.topics_to_discuss.includes(topic) ? 'is-checked' : ''}`}>
                    <input
                      type="checkbox"
                      checked={form.topics_to_discuss.includes(topic)}
                      onChange={() => setForm({ ...form, topics_to_discuss: toggleInArray(form.topics_to_discuss, topic) })}
                    />
                    <span>{topic}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="cb-notes">Additional Notes / Questions</label>
              <textarea id="cb-notes" rows="2" placeholder="Share your career goal, current role, or specific question..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </div>

            <div className="callback-footer-row">
              <label className="toggle-row">
                <input type="checkbox" checked={form.whatsapp_confirm} onChange={(e) => setForm({ ...form, whatsapp_confirm: e.target.checked })} />
                <span className="toggle-switch" aria-hidden="true" />
                <span>Send call confirmation &amp; Zoom link on WhatsApp</span>
              </label>

              <button type="submit" className="btn-gold-lg" disabled={submitting}>
                {submitting ? <Loader2 size={17} className="spin" /> : <Calendar size={16} />}
                <span>{submitting ? 'Booking...' : 'Confirm Counseling Slot'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

/* =====================================================================
   3. FULL EXECUTIVE MBA APPLICATION MODAL (Every HTML Input Type + Uploads!)
   ===================================================================== */
export function FullApplicationModal({ isOpen, onClose, programs, initialSpec = '', onNotify }) {
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    mobile: '',
    alt_mobile: '',
    date_of_birth: '',
    gender: 'Prefer not to say',
    city: '',
    state: 'Andhra Pradesh',
    linkedin_url: '',
    current_company: '',
    current_designation: '',
    industry_sector: 'IT & Software',
    work_experience_years: 3,
    current_ctc_lpa: '',
    highest_qualification: 'B.Tech / B.E.',
    graduation_percentage: '',
    specialization: initialSpec || programs[0]?.specialization_name || 'Business Analytics & AI',
    preferred_batch: 'Weekend Live (Sat & Sun)',
    study_mode: '100% Online + AI Lab',
    skills_focus: ['Generative AI & Prompting', 'Strategic Leadership'],
    learning_goals: ['Promotion to Leadership / CXO'],
    preferred_contact_channels: ['Phone Call', 'WhatsApp', 'Email'],
    career_readiness_score: 8,
    scholarship_needed: true,
    emi_option_interest: true,
    ai_certification_addon: true,
    whatsapp_updates: true,
    preferred_interview_date: '',
    preferred_interview_time: '19:00',
    cohort_badge_color: '#13294B',
    statement_of_purpose: '',
    terms_accepted: true,
  })
  const [resumeFile, setResumeFile] = useState(null)
  const [idFile, setIdFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [appRef, setAppRef] = useState('')

  if (!isOpen) return null

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.full_name.trim() || !form.email.trim() || !form.mobile.trim() || !form.city.trim()) {
      onNotify({ type: 'error', title: 'Incomplete Form', message: 'Please fill in Name, Email, Mobile, and City.' })
      return
    }
    if (!form.terms_accepted) {
      onNotify({ type: 'error', title: 'Declaration Required', message: 'Please accept the applicant declaration checkbox.' })
      return
    }
    setSubmitting(true)
    const ref = `EMBA-2026-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      let resumeMeta = { url: null, name: null, size: null }
      let idMeta = { url: null, name: null }

      if (resumeFile) resumeMeta = await uploadOnlineFile(resumeFile, 'resumes')
      if (idFile) idMeta = await uploadOnlineFile(idFile, 'id-proofs')

      const { error } = await supabase.from('online_applications').insert({
        application_ref: ref,
        full_name: form.full_name.trim(),
        email: form.email.trim().toLowerCase(),
        mobile: form.mobile.trim(),
        alt_mobile: form.alt_mobile.trim() || null,
        date_of_birth: form.date_of_birth || null,
        gender: form.gender,
        city: form.city.trim(),
        state: form.state,
        linkedin_url: form.linkedin_url.trim() || null,
        current_company: form.current_company.trim() || null,
        current_designation: form.current_designation.trim() || null,
        industry_sector: form.industry_sector,
        work_experience_years: Number(form.work_experience_years) || 0,
        current_ctc_lpa: form.current_ctc_lpa ? Number(form.current_ctc_lpa) : null,
        highest_qualification: form.highest_qualification,
        graduation_percentage: form.graduation_percentage ? Number(form.graduation_percentage) : null,
        specialization: form.specialization,
        preferred_batch: form.preferred_batch,
        study_mode: form.study_mode,
        skills_focus: form.skills_focus,
        learning_goals: form.learning_goals,
        preferred_contact_channels: form.preferred_contact_channels,
        career_readiness_score: form.career_readiness_score,
        scholarship_needed: form.scholarship_needed,
        emi_option_interest: form.emi_option_interest,
        ai_certification_addon: form.ai_certification_addon,
        whatsapp_updates: form.whatsapp_updates,
        preferred_interview_date: form.preferred_interview_date || null,
        preferred_interview_time: form.preferred_interview_time || null,
        cohort_badge_color: form.cohort_badge_color,
        statement_of_purpose: form.statement_of_purpose.trim() || null,
        resume_url: resumeMeta.url,
        resume_name: resumeMeta.name,
        resume_size_bytes: resumeMeta.size,
        id_proof_url: idMeta.url,
        id_proof_name: idMeta.name,
        terms_accepted: form.terms_accepted,
      })
      if (error) throw error
      setAppRef(ref)
      onNotify({
        type: 'success',
        title: 'Executive MBA Application Submitted!',
        message: `Application Ref: ${ref}. Saved with all documents in Supabase.`,
      })
    } catch (err) {
      onNotify({ type: 'error', title: 'Application Error', message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Full Executive MBA Application Form">
      <div className="modal-sheet">
        <div className="modal-head">
          <div>
            <span className="modal-eyebrow">ADMISSIONS 2026–28 COHORT</span>
            <h2>Complete Executive MBA Application</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close application modal">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {appRef ? (
            <div className="big-success-panel is-light">
              <CheckCircle2 size={48} className="success-check" />
              <h3>Application Successfully Submitted!</h3>
              <p>Your application ID is <strong>{appRef}</strong>. Our Admissions Committee will review your profile and reach out within 24 hours.</p>
              <div className="badge-preview" style={{ background: form.cohort_badge_color }}>
                <span>COHORT 2026</span>
                <strong>{form.full_name}</strong>
                <em>{form.specialization}</em>
              </div>
              <button type="button" className="btn-navy-full" style={{ maxWidth: 260 }} onClick={() => { setAppRef(''); onClose() }}>
                Back to Executive MBA Page
              </button>
            </div>
          ) : (
            <form className="full-app-form" onSubmit={handleSubmit}>
              <h3 className="form-section-title">1. Personal &amp; Contact Information</h3>
              <div className="form-grid-3">
                <div className="field-group">
                  <label>Full Name *</label>
                  <input type="text" placeholder="Full Name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
                </div>
                <div className="field-group">
                  <label>Email Address *</label>
                  <input type="email" placeholder="name@domain.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div className="field-group">
                  <label>Primary Mobile *</label>
                  <input type="tel" placeholder="+91 9876543210" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} required />
                </div>
                <div className="field-group">
                  <label>Alternate Mobile</label>
                  <input type="tel" placeholder="Optional" value={form.alt_mobile} onChange={(e) => setForm({ ...form, alt_mobile: e.target.value })} />
                </div>
                <div className="field-group">
                  <label>Date of Birth</label>
                  <input type="date" value={form.date_of_birth} onChange={(e) => setForm({ ...form, date_of_birth: e.target.value })} />
                </div>
                <div className="field-group">
                  <label>LinkedIn Profile URL</label>
                  <input type="url" placeholder="https://linkedin.com/in/..." value={form.linkedin_url} onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })} />
                </div>
                <div className="field-group">
                  <label>City *</label>
                  <input type="text" placeholder="e.g., Hyderabad" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required />
                </div>
                <div className="field-group">
                  <label>State / Region</label>
                  <select value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })}>
                    {INDIAN_STATES.map((st) => <option key={st}>{st}</option>)}
                  </select>
                </div>
                <div className="field-group">
                  <label>Gender</label>
                  <div className="radio-pill-group is-compact">
                    {['Male', 'Female', 'Non-Binary', 'Prefer not to say'].map((g) => (
                      <label key={g} className={`radio-pill is-light ${form.gender === g ? 'is-selected' : ''}`}>
                        <input type="radio" name="app-gender" checked={form.gender === g} onChange={() => setForm({ ...form, gender: g })} />
                        <span>{g === 'Prefer not to say' ? 'Other' : g}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <h3 className="form-section-title">2. Professional &amp; Academic Profile</h3>
              <div className="form-grid-3">
                <div className="field-group">
                  <label>Current Organization</label>
                  <input type="text" placeholder="Company Name" value={form.current_company} onChange={(e) => setForm({ ...form, current_company: e.target.value })} />
                </div>
                <div className="field-group">
                  <label>Current Designation</label>
                  <input type="text" placeholder="e.g., Product Manager" value={form.current_designation} onChange={(e) => setForm({ ...form, current_designation: e.target.value })} />
                </div>
                <div className="field-group">
                  <label>Industry Sector</label>
                  <select value={form.industry_sector} onChange={(e) => setForm({ ...form, industry_sector: e.target.value })}>
                    {['IT & Software', 'Banking & Fintech', 'Consulting', 'Healthcare & Pharma', 'Manufacturing', 'E-Commerce & Retail', 'Government / PSU', 'Startup / Founder'].map((ind) => (
                      <option key={ind}>{ind}</option>
                    ))}
                  </select>
                </div>
                <div className="field-group">
                  <label>Highest Qualification *</label>
                  <select value={form.highest_qualification} onChange={(e) => setForm({ ...form, highest_qualification: e.target.value })}>
                    {['B.Tech / B.E.', 'BBA / B.Com / B.Sc', 'BCA / MCA', 'M.Tech / M.Sc', 'MBBS / B.Pharm', 'CA / CS / CMA', 'Other Graduation'].map((q) => (
                      <option key={q}>{q}</option>
                    ))}
                  </select>
                </div>
                <div className="field-group">
                  <label>Graduation % / CGPA equiv.</label>
                  <input type="number" step="0.1" min="40" max="100" placeholder="e.g., 78.5" value={form.graduation_percentage} onChange={(e) => setForm({ ...form, graduation_percentage: e.target.value })} />
                </div>
                <div className="field-group">
                  <label>Current CTC (INR LPA)</label>
                  <input type="number" step="0.5" min="0" placeholder="e.g., 14.5" value={form.current_ctc_lpa} onChange={(e) => setForm({ ...form, current_ctc_lpa: e.target.value })} />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="range-group is-light">
                  <div className="range-head">
                    <label>Work Experience (Years)</label>
                    <strong>{form.work_experience_years} Years</strong>
                  </div>
                  <input type="range" min="0" max="25" step="0.5" value={form.work_experience_years} onChange={(e) => setForm({ ...form, work_experience_years: Number(e.target.value) })} />
                </div>
                <div className="range-group is-light">
                  <div className="range-head">
                    <label>Self-Assessed Career Readiness (1–10)</label>
                    <strong>{form.career_readiness_score} / 10</strong>
                  </div>
                  <input type="range" min="1" max="10" value={form.career_readiness_score} onChange={(e) => setForm({ ...form, career_readiness_score: Number(e.target.value) })} />
                </div>
              </div>

              <h3 className="form-section-title">3. Program, Batch &amp; Interview Preferences</h3>
              <div className="form-grid-3">
                <div className="field-group">
                  <label>Executive MBA Specialization *</label>
                  <select value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })}>
                    {programs.map((p) => <option key={p.slug} value={p.specialization_name}>{p.specialization_name}</option>)}
                  </select>
                </div>
                <div className="field-group">
                  <label>Preferred Interview Date</label>
                  <input type="date" value={form.preferred_interview_date} onChange={(e) => setForm({ ...form, preferred_interview_date: e.target.value })} />
                </div>
                <div className="field-group">
                  <label>Preferred Interview Time</label>
                  <input type="time" value={form.preferred_interview_time} onChange={(e) => setForm({ ...form, preferred_interview_time: e.target.value })} />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="field-group">
                  <label>Preferred Batch</label>
                  <div className="radio-pill-group">
                    {['Weekend Live (Sat & Sun)', 'Evening Hybrid', 'Self-Paced + Live Clinics'].map((b) => (
                      <label key={b} className={`radio-pill is-light ${form.preferred_batch === b ? 'is-selected' : ''}`}>
                        <input type="radio" name="app-batch" checked={form.preferred_batch === b} onChange={() => setForm({ ...form, preferred_batch: b })} />
                        <span>{b}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="field-group">
                  <label>Cohort Digital Badge Color Accent</label>
                  <div className="color-picker-row">
                    <input type="color" value={form.cohort_badge_color} onChange={(e) => setForm({ ...form, cohort_badge_color: e.target.value })} aria-label="Pick cohort badge color" />
                    <div className="mini-badge-chip" style={{ background: form.cohort_badge_color }}>
                      <span>{form.full_name || 'Your Name'}</span>
                      <small>{form.cohort_badge_color.toUpperCase()}</small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="field-group">
                <label>Skills You Want to Master</label>
                <div className="chip-check-grid is-light">
                  {SKILL_OPTIONS.map((sk) => (
                    <label key={sk} className={`chip-check is-light ${form.skills_focus.includes(sk) ? 'is-checked' : ''}`}>
                      <input type="checkbox" checked={form.skills_focus.includes(sk)} onChange={() => setForm({ ...form, skills_focus: toggleInArray(form.skills_focus, sk) })} />
                      <span>{sk}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="field-group">
                  <label>Primary Career Goals</label>
                  <div className="chip-check-grid is-light">
                    {GOAL_OPTIONS.map((g) => (
                      <label key={g} className={`chip-check is-light ${form.learning_goals.includes(g) ? 'is-checked' : ''}`}>
                        <input type="checkbox" checked={form.learning_goals.includes(g)} onChange={() => setForm({ ...form, learning_goals: toggleInArray(form.learning_goals, g) })} />
                        <span>{g}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="field-group">
                  <label>Preferred Contact Channels</label>
                  <div className="chip-check-grid is-light">
                    {CONTACT_CHANNELS.map((ch) => (
                      <label key={ch} className={`chip-check is-light ${form.preferred_contact_channels.includes(ch) ? 'is-checked' : ''}`}>
                        <input type="checkbox" checked={form.preferred_contact_channels.includes(ch)} onChange={() => setForm({ ...form, preferred_contact_channels: toggleInArray(form.preferred_contact_channels, ch) })} />
                        <span>{ch}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <h3 className="form-section-title">4. Financial Options, Documents &amp; Statement</h3>
              <div className="toggles-grid">
                <label className="toggle-row is-light">
                  <input type="checkbox" checked={form.scholarship_needed} onChange={(e) => setForm({ ...form, scholarship_needed: e.target.checked })} />
                  <span className="toggle-switch" />
                  <span>Consider me for Merit Scholarship (up to 25%)</span>
                </label>
                <label className="toggle-row is-light">
                  <input type="checkbox" checked={form.emi_option_interest} onChange={(e) => setForm({ ...form, emi_option_interest: e.target.checked })} />
                  <span className="toggle-switch" />
                  <span>Interested in 0% No-Cost EMI</span>
                </label>
                <label className="toggle-row is-light">
                  <input type="checkbox" checked={form.ai_certification_addon} onChange={(e) => setForm({ ...form, ai_certification_addon: e.target.checked })} />
                  <span className="toggle-switch" />
                  <span>Include SUNY PG Diploma in AI Pathway</span>
                </label>
                <label className="toggle-row is-light">
                  <input type="checkbox" checked={form.whatsapp_updates} onChange={(e) => setForm({ ...form, whatsapp_updates: e.target.checked })} />
                  <span className="toggle-switch" />
                  <span>Receive application updates on WhatsApp</span>
                </label>
              </div>

              <div className="form-grid-2">
                <label className="upload-dropzone">
                  <input type="file" accept=".pdf,.doc,.docx,image/*" onChange={(e) => setResumeFile(e.target.files?.[0] || null)} />
                  <Upload size={20} />
                  <strong>{resumeFile ? resumeFile.name : 'Upload Resume / CV (PDF, DOC, max 5MB)'}</strong>
                  <span>{resumeFile ? `${(resumeFile.size / 1024).toFixed(1)} KB ready to upload` : 'Click to browse from your device'}</span>
                </label>

                <label className="upload-dropzone">
                  <input type="file" accept=".pdf,image/*" onChange={(e) => setIdFile(e.target.files?.[0] || null)} />
                  <FileText size={20} />
                  <strong>{idFile ? idFile.name : 'Upload Work ID / Degree Proof (optional)'}</strong>
                  <span>{idFile ? `${(idFile.size / 1024).toFixed(1)} KB ready to upload` : 'Stored securely in Supabase Storage'}</span>
                </label>
              </div>

              <div className="field-group">
                <label>Statement of Purpose / Career Objective</label>
                <textarea
                  rows="3"
                  placeholder="Briefly describe your professional journey and how the Executive MBA will accelerate your next role..."
                  value={form.statement_of_purpose}
                  onChange={(e) => setForm({ ...form, statement_of_purpose: e.target.value })}
                />
              </div>

              <label className="consent-check">
                <input type="checkbox" checked={form.terms_accepted} onChange={(e) => setForm({ ...form, terms_accepted: e.target.checked })} required />
                <span>
                  I declare that the details provided above are accurate and consent to Aditya University contacting me regarding admissions.
                </span>
              </label>

              <div className="modal-submit-bar">
                <span className="secure-tag"><ShieldCheck size={16} /> End-to-end encrypted &amp; saved to Supabase</span>
                <button type="submit" className="btn-navy-full" style={{ maxWidth: 300 }} disabled={submitting}>
                  {submitting ? <Loader2 size={16} className="spin" /> : <Send size={15} />}
                  <span>{submitting ? 'Submitting Application...' : 'Submit Executive MBA Application'}</span>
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
   4. FEEDBACK & EXPERIENCE RATING FORM (Stars, NPS, Anonymous, File, Textarea)
   ===================================================================== */
export function FeedbackSection({ onNotify }) {
  const [form, setForm] = useState({
    submission_type: 'Counseling Feedback',
    is_anonymous: false,
    full_name: '',
    email: '',
    rating: 5,
    nps_score: 9,
    highlights_liked: ['Clear Curriculum Info', 'Flexible Weekend Format'],
    message: '',
  })
  const [file, setFile] = useState(null)
  const [sending, setSending] = useState(false)
  const [refId, setRefId] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.message.trim()) {
      onNotify({ type: 'error', title: 'Message Required', message: 'Please share a quick comment before submitting.' })
      return
    }
    setSending(true)
    const ref = `FDB-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      let attachment = { url: null, name: null }
      if (file) attachment = await uploadOnlineFile(file, 'feedback')
      const { error } = await supabase.from('online_feedback_reviews').insert({
        ticket_ref: ref,
        submission_type: form.submission_type,
        is_anonymous: form.is_anonymous,
        full_name: form.is_anonymous ? 'Anonymous' : form.full_name.trim() || null,
        email: form.is_anonymous ? null : form.email.trim().toLowerCase() || null,
        rating: form.rating,
        nps_score: form.nps_score,
        highlights_liked: form.highlights_liked,
        message: form.message.trim(),
        attachment_url: attachment.url,
        attachment_name: attachment.name,
      })
      if (error) throw error
      setRefId(ref)
      onNotify({ type: 'success', title: 'Thank You for Your Feedback!', message: `Reference ID: ${ref} recorded.` })
      setForm({ ...form, message: '' })
      setFile(null)
    } catch (err) {
      onNotify({ type: 'error', title: 'Could Not Submit', message: err.message })
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="feedback" className="section-block section-light">
      <div className="container narrow">
        <div className="section-head">
          <span className="section-eyebrow">RATE YOUR EXPERIENCE</span>
          <h2>Share Feedback or Ask a Query</h2>
          <p>Rate our counseling portal, adjust the NPS slider, or attach a document — everything syncs live with our DB.</p>
        </div>

        <form className="feedback-card" onSubmit={handleSubmit}>
          <div className="form-grid-2">
            <div className="field-group">
              <label>Submission Type</label>
              <div className="radio-pill-group">
                {['Counseling Feedback', 'Program Query', 'Suggestion'].map((tp) => (
                  <label key={tp} className={`radio-pill is-light ${form.submission_type === tp ? 'is-selected' : ''}`}>
                    <input type="radio" name="fb-type" checked={form.submission_type === tp} onChange={() => setForm({ ...form, submission_type: tp })} />
                    <span>{tp}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="field-group">
              <label>Overall Rating</label>
              <div className="star-row" role="radiogroup" aria-label="Star rating">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`star-btn ${num <= form.rating ? 'is-active' : ''}`}
                    onClick={() => setForm({ ...form, rating: num })}
                    aria-label={`${num} star`}
                  >
                    <Star size={24} fill={num <= form.rating ? '#F0B92D' : 'none'} />
                  </button>
                ))}
                <span className="star-label">{form.rating} / 5</span>
              </div>
            </div>
          </div>

          <div className="range-group is-light">
            <div className="range-head">
              <label>How likely are you to recommend Aditya University Online to a colleague? (NPS)</label>
              <strong>{form.nps_score} / 10</strong>
            </div>
            <input type="range" min="0" max="10" value={form.nps_score} onChange={(e) => setForm({ ...form, nps_score: Number(e.target.value) })} />
          </div>

          <label className="toggle-row is-light">
            <input type="checkbox" checked={form.is_anonymous} onChange={(e) => setForm({ ...form, is_anonymous: e.target.checked })} />
            <span className="toggle-switch" />
            <span>Submit anonymously</span>
          </label>

          {!form.is_anonymous && (
            <div className="form-grid-2">
              <div className="field-group">
                <label>Your Name</label>
                <input type="text" placeholder="Optional name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
              </div>
              <div className="field-group">
                <label>Your Email</label>
                <input type="email" placeholder="Optional email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>
          )}

          <div className="field-group">
            <label>What Did You Like Most?</label>
            <div className="chip-check-grid is-light">
              {FEEDBACK_TAGS.map((tag) => (
                <label key={tag} className={`chip-check is-light ${form.highlights_liked.includes(tag) ? 'is-checked' : ''}`}>
                  <input type="checkbox" checked={form.highlights_liked.includes(tag)} onChange={() => setForm({ ...form, highlights_liked: toggleInArray(form.highlights_liked, tag) })} />
                  <span>{tag}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="field-group">
            <label>Your Message *</label>
            <textarea rows="3" placeholder="Tell us what you think or ask anything about the Executive MBA..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
          </div>

          <div className="feedback-bottom-row">
            <label className="upload-chip">
              <input type="file" accept=".pdf,image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} />
              <Upload size={15} />
              <span>{file ? file.name : 'Attach Screenshot / File (optional)'}</span>
            </label>

            <button type="submit" className="btn-navy-inline" disabled={sending}>
              {sending ? <Loader2 size={15} className="spin" /> : <Send size={15} />}
              <span>{sending ? 'Submitting...' : 'Submit Feedback'}</span>
            </button>
          </div>

          {refId && (
            <div className="inline-success-pill is-light-bg">
              <CheckCircle2 size={16} />
              <span>Recorded in database! Reference: <strong>{refId}</strong></span>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

/* =====================================================================
   5. FOOTER NEWSLETTER & WEBINAR ALERTS (email, text, radio, checkbox[])
   ===================================================================== */
export function NewsletterBar({ onNotify }) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [frequency, setFrequency] = useState('Weekly')
  const [topics, setTopics] = useState(['Executive MBA', 'AI Webinars'])
  const [submitting, setSubmitting] = useState(false)

  async function handleSubscribe(e) {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitting(true)
    try {
      const { error } = await supabase.from('online_newsletter_subscriptions').insert({
        email: email.trim().toLowerCase(),
        full_name: name.trim() || null,
        frequency,
        topics,
      })
      if (error && error.code === '23505') {
        onNotify({ type: 'info', title: 'Already Subscribed', message: 'This email is already on our Executive MBA webinar list!' })
      } else if (error) {
        throw error
      } else {
        onNotify({ type: 'success', title: 'Subscribed to Alerts!', message: `We will send ${frequency.toLowerCase()} updates to ${email}.` })
        setEmail('')
        setName('')
      }
    } catch (err) {
      onNotify({ type: 'error', title: 'Subscription Error', message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="newsletter-box" onSubmit={handleSubscribe}>
      <div className="newsletter-head">
        <Mail size={18} className="gold-ico" />
        <strong>Get AI Masterclass &amp; Admission Alerts</strong>
      </div>
      <div className="newsletter-inputs">
        <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="email" placeholder="Email Address *" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <button type="submit" className="btn-gold-sm" disabled={submitting}>
          {submitting ? 'Joining...' : 'Subscribe'}
        </button>
      </div>
      <div className="newsletter-opts">
        <div className="nl-group">
          {['Weekly', 'Monthly'].map((f) => (
            <label key={f} className="nl-inline">
              <input type="radio" name="nl-freq" checked={frequency === f} onChange={() => setFrequency(f)} />
              <span>{f}</span>
            </label>
          ))}
        </div>
        <span className="nl-sep">|</span>
        <div className="nl-group">
          {['Executive MBA', 'AI Webinars', 'Scholarships'].map((tp) => (
            <label key={tp} className="nl-inline">
              <input type="checkbox" checked={topics.includes(tp)} onChange={() => setTopics((prev) => toggleInArray(prev, tp))} />
              <span>{tp}</span>
            </label>
          ))}
        </div>
      </div>
    </form>
  )
}
