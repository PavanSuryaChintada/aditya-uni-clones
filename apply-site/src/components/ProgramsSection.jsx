import { useState } from 'react'
import {
  Award,
  Building2,
  Briefcase,
  Globe2,
  CheckCircle2,
  ArrowRight,
  Send,
  PhoneCall,
  Mail,
  MapPin,
  FileCheck2,
  UserPlus,
  ShieldCheck,
  GraduationCap,
} from 'lucide-react'
import { supabase } from '../lib/supabase'
import { BrandLogo } from './BrandLogo'

const CURRENT_YEAR = 2026
const LEVELS = ['All', 'UG', 'PG', 'Diploma', 'Integrated', 'PhD']

const ADMISSION_STEPS = [
  { icon: UserPlus, title: 'Register Online', desc: 'Sign up with your name, email, mobile number, and program choice.' },
  { icon: ShieldCheck, title: 'Verify OTP & Email', desc: 'Confirm your mobile number via OTP and verify your email address.' },
  { icon: FileCheck2, title: 'Fill Application Form', desc: 'Complete personal, parent, address, and academic qualification details.' },
  { icon: Award, title: 'Upload Documents', desc: 'Upload passport photo, signature, marksheets, and ID proof securely.' },
  { icon: GraduationCap, title: 'Receive Offer Letter', desc: 'Track review status and confirm your seat at Aditya University.' },
]

export function ProgramsSection({ programs, specializations, stats, onSelectProgram }) {
  const [activeLevel, setActiveLevel] = useState('All')
  const [inquiry, setInquiry] = useState({
    full_name: '',
    email: '',
    mobile_number: '',
    program_interest: '',
    query_type: 'Admissions',
    message: '',
  })
  const [inquirySending, setInquirySending] = useState(false)
  const [inquiryMsg, setInquiryMsg] = useState(null)

  const filteredPrograms =
    activeLevel === 'All'
      ? programs
      : programs.filter((p) => p.degree_level === activeLevel)

  const displayStats =
    stats && stats.length > 0
      ? stats.slice(0, 4).map((s) => ({
          value: s.metric_value || s.value || 'NAAC A++',
          label: s.metric_label || s.label || 'Recognized Excellence',
        }))
      : [
          { value: '151-200', label: 'NIRF University Rank Band' },
          { value: 'NAAC A++', label: 'Accredited Grade' },
          { value: '200+ Acres', label: 'Smart Green Campus' },
          { value: '500+', label: 'Top Global Recruiters' },
        ]

  const handleInquirySubmit = async (e) => {
    e.preventDefault()
    setInquiryMsg(null)
    if (!inquiry.full_name.trim() || !inquiry.email.trim() || !inquiry.mobile_number.trim() || !inquiry.message.trim()) {
      setInquiryMsg({ type: 'error', text: 'Please fill in all required inquiry fields.' })
      return
    }
    setInquirySending(true)
    try {
      const { error } = await supabase.from('apply_contact_inquiries').insert({
        full_name: inquiry.full_name.trim(),
        email: inquiry.email.trim().toLowerCase(),
        mobile_number: inquiry.mobile_number.replace(/\D/g, ''),
        program_interest: inquiry.program_interest || null,
        query_type: inquiry.query_type,
        message: inquiry.message.trim(),
      })
      if (error) throw error
      setInquiryMsg({ type: 'success', text: 'Your inquiry has been submitted! Our admissions counselor will contact you shortly.' })
      setInquiry({
        full_name: '',
        email: '',
        mobile_number: '',
        program_interest: '',
        query_type: 'Admissions',
        message: '',
      })
    } catch (err) {
      setInquiryMsg({ type: 'error', text: err.message || 'Could not submit inquiry.' })
    } finally {
      setInquirySending(false)
    }
  }

  return (
    <div className="below-fold-wrap">
      {/* Highlights Strip (subtle orange/blue framed card peek under hero matching screenshot) */}
      <section className="highlights-section">
        <div className="container">
          <div className="highlights-banner">
            <div className="highlights-copy">
              <span className="section-eyebrow">ADMISSIONS 2026–27 OPEN</span>
              <h2>Why Choose Aditya University?</h2>
              <p>
                Recognized among India&apos;s leading multidisciplinary universities with industry-aligned
                curricula, global immersion, and unmatched placement outcomes.
              </p>
            </div>
            <div className="highlights-grid">
              {displayStats.map((st, idx) => {
                const Icon = [Award, Building2, Globe2, Briefcase][idx % 4]
                return (
                  <div className="highlight-stat-card" key={idx}>
                    <div className="highlight-icon">
                      <Icon size={20} />
                    </div>
                    <div className="highlight-val">{st.value}</div>
                    <div className="highlight-lbl">{st.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Programs Offered */}
      <section className="programs-section" id="programs">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">ACADEMIC PROGRAMS</span>
            <h2>Programs Offered for 2026–27</h2>
            <p>Live catalog synced from Supabase. Select any program to pre-fill your application.</p>
          </div>

          <div className="program-filter-row" role="tablist">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                className={`filter-chip ${activeLevel === lvl ? 'active' : ''}`}
                onClick={() => setActiveLevel(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="programs-grid">
            {filteredPrograms.map((pg) => {
              const specs = specializations.filter((s) => s.program_id === pg.id)
              return (
                <article key={pg.id} className="program-card">
                  <div className="program-card-top">
                    <span className="program-level-pill">{pg.degree_level}</span>
                    <span className="program-duration">{pg.duration}</span>
                  </div>
                  <h3>{pg.name}</h3>
                  <p className="program-elig">{pg.eligibility}</p>
                  <div className="program-specs-preview">
                    {specs.slice(0, 3).map((sp) => (
                      <span key={sp.id} className="spec-chip">
                        {sp.name}
                      </span>
                    ))}
                    {specs.length > 3 && (
                      <span className="spec-chip more">+{specs.length - 3} more</span>
                    )}
                  </div>
                  <div className="program-card-foot">
                    <span className="program-fee">
                      ₹{Number(pg.tuition_per_year || 0).toLocaleString('en-IN')} <small>/ year</small>
                    </span>
                    <button
                      type="button"
                      className="program-apply-btn"
                      onClick={() => onSelectProgram(pg.id)}
                    >
                      Apply <ArrowRight size={14} />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="steps-section">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">SIMPLE PROCESS</span>
            <h2>5-Step Admissions Journey</h2>
          </div>
          <div className="steps-row">
            {ADMISSION_STEPS.map((st, idx) => {
              const Icon = st.icon
              return (
                <div className="step-item-card" key={idx}>
                  <span className="step-index">0{idx + 1}</span>
                  <div className="step-icon-circle">
                    <Icon size={20} />
                  </div>
                  <h4>{st.title}</h4>
                  <p>{st.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Admissions Help / Quick Inquiry */}
      <section className="inquiry-section" id="help">
        <div className="container inquiry-grid">
          <div className="inquiry-info">
            <span className="section-eyebrow">NEED ASSISTANCE?</span>
            <h2>Talk to Our Admissions Team</h2>
            <p>
              Have questions about eligibility, entrance exams, hostel facilities, or merit scholarships?
              Send us an inquiry and our counselors will get back to you promptly.
            </p>
            <div className="inquiry-contact-list">
              <div className="inquiry-contact-row">
                <PhoneCall size={18} />
                <span>+91 70950 76664</span>
              </div>
              <div className="inquiry-contact-row">
                <Mail size={18} />
                <span>info@adityauniversity.in</span>
              </div>
              <div className="inquiry-contact-row">
                <MapPin size={18} />
                <span>Aditya Nagar, ADB Road, Surampalem – 533437, Kakinada Dist., AP</span>
              </div>
            </div>
          </div>

          <form className="inquiry-form-card" onSubmit={handleInquirySubmit}>
            <h3>Quick Inquiry Form</h3>
            {inquiryMsg && (
              <div className={`auth-feedback ${inquiryMsg.type}`}>
                {inquiryMsg.type === 'success' && <CheckCircle2 size={15} />}
                <span>{inquiryMsg.text}</span>
              </div>
            )}
            <div className="au-grid-2">
              <input
                type="text"
                className="au-input"
                placeholder="Full Name *"
                value={inquiry.full_name}
                onChange={(e) => setInquiry({ ...inquiry, full_name: e.target.value })}
                required
              />
              <input
                type="email"
                className="au-input"
                placeholder="Email Address *"
                value={inquiry.email}
                onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                required
              />
            </div>
            <div className="au-grid-2">
              <input
                type="tel"
                className="au-input"
                placeholder="Mobile Number *"
                value={inquiry.mobile_number}
                onChange={(e) => setInquiry({ ...inquiry, mobile_number: e.target.value.replace(/\D/g, '').slice(0, 12) })}
                required
              />
              <select
                className="au-input au-select"
                value={inquiry.query_type}
                onChange={(e) => setInquiry({ ...inquiry, query_type: e.target.value })}
              >
                <option value="Admissions">Admissions Query</option>
                <option value="Scholarships">Scholarships & Fee Waiver</option>
                <option value="Hostel & Transport">Hostel & Transport</option>
                <option value="Campus Visit">Campus Visit</option>
                <option value="Placements">Placements</option>
              </select>
            </div>
            <select
              className="au-input au-select"
              value={inquiry.program_interest}
              onChange={(e) => setInquiry({ ...inquiry, program_interest: e.target.value })}
            >
              <option value="">Select Program of Interest (optional)</option>
              {programs.map((pg) => (
                <option key={pg.id} value={pg.name}>
                  {pg.name} ({pg.degree_level})
                </option>
              ))}
            </select>
            <textarea
              className="au-input au-textarea"
              rows={3}
              placeholder="Write your question or message *"
              value={inquiry.message}
              onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
              required
            />
            <button type="submit" className="au-submit-btn" disabled={inquirySending}>
              <Send size={15} />
              <span>{inquirySending ? 'SUBMITTING...' : 'SUBMIT INQUIRY'}</span>
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <div className="footer-logo-surface">
              <BrandLogo />
            </div>
            <p>
              Aditya Nagar, ADB Road, Surampalem – 533437, Kakinada District, Andhra Pradesh, India.
            </p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#apply-form">Register / Login</a>
            <a href="#programs">Programs Offered</a>
            <a href="#help">Admissions Help Desk</a>
          </div>
          <div className="footer-links">
            <h4>Contact Admissions</h4>
            <a href="tel:+917095076664">+91 70950 76664</a>
            <a href="mailto:info@adityauniversity.in">info@adityauniversity.in</a>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            © {CURRENT_YEAR} Aditya University Admissions Portal. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
