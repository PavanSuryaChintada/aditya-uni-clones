import { useState } from 'react'
import { supabase } from './lib/supabase'

const DESIGNATIONS = ['Assistant Professor', 'Associate Professor', 'Professor']
const SCHOOLS = [
  { code: 'SoE', name: 'School of Engineering (SoE)' },
  { code: 'FE', name: 'Freshman Engineering (FE)' },
  { code: 'SoS', name: 'School of Sciences (SoS)' },
  { code: 'SoB', name: 'School of Business (SoB)' },
  { code: 'SoP', name: 'School of Pharmacy (SoP)' },
]
const DEPARTMENTS = [
  'Computer Science & Engineering (CSE)',
  'Artificial Intelligence & Machine Learning (AIML)',
  'Data Science (DS)',
  'Electronics & Communication Engineering (ECE)',
  'Electrical & Electronics Engineering (EEE)',
  'Mechanical Engineering (ME)',
  'Civil Engineering (CE)',
  'Information Technology (IT)',
]
const ROLES = [
  'Head of the Department(HoD)',
  'Associate Dean (SoE, FE, SoS, SoB) / Dean (SoP)',
  'Registrar',
  'Pro Vice Chancellor (Academics, E&S, S&P)',
]
const RATING_SCALE = [
  { value: 1, label: '1-Strongly Disagree' },
  { value: 2, label: '2-Disagree' },
  { value: 3, label: '3-Neutral' },
  { value: 4, label: '4-Agree' },
  { value: 5, label: '5-Strongly Agree' },
]
const QUESTIONS = [
  'Communicates goals, policies, and expectations clearly and transparently.',
  'Supports faculty professional growth, research, and academic effectiveness.',
  'Handles grievances and operational decisions fairly and in a timely manner.',
  'Encourages collaboration, accountability, and a positive work culture.',
]

const SPOKES = Array.from({ length: 20 }, (_, i) => i * 18)

function ArrowIcon() {
  return (
    <span className="fb-arrow-icon" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.01 11H4v2h12.01v3L20 12l-3.99-4z" />
      </svg>
    </span>
  )
}

function Header() {
  return (
    <header className="fb-header">
      <div className="fb-header-left">
        <div className="fb-360-wrap" aria-hidden="true">
          <div className="fb-360-spokes">
            {SPOKES.map((deg) => (
              <span
                key={deg}
                className="fb-360-spoke"
                style={{
                  transform: `rotate(${deg}deg)`,
                  opacity: 0.25 + ((deg / 360) * 0.75),
                }}
              />
            ))}
          </div>
          <span className="fb-360-center">360°</span>
        </div>
        <span className="fb-header-title">Feedback</span>
      </div>

      <div className="fb-header-right">
        <img
          src="/media/aus2.webp"
          alt="Aditya University"
          className="fb-logo-desktop"
        />
        <img
          src="/media/log2.png"
          alt="Aditya University"
          className="fb-logo-mobile"
        />
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="fb-footer">
      <div className="fb-footer-title">360-Degree Feedback System</div>
      <div className="fb-footer-sub">
        Developed by <span>IT Applications</span> Team.
      </div>
    </footer>
  )
}

function App() {
  const [step, setStep] = useState('intro')
  const [designation, setDesignation] = useState('')
  const [school, setSchool] = useState('')
  const [department, setDepartment] = useState('')
  const [selectedRoles, setSelectedRoles] = useState([])
  const [ratings, setRatings] = useState({})
  const [suggestions, setSuggestions] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const toggleRole = (role) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    )
  }

  const handleRating = (role, qIdx, value) => {
    setRatings((prev) => ({
      ...prev,
      [`${role}__q${qIdx + 1}`]: value,
    }))
  }

  const handleStart = () => {
    setStep('form')
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!designation || !school) {
      setError('Please select both your Designation and School.')
      return
    }
    if (school === 'SoE' && !department) {
      setError('Please select your Department for School of Engineering.')
      return
    }
    if (selectedRoles.length === 0) {
      setError('Please select at least one leadership role to evaluate.')
      return
    }

    setSubmitting(true)
    try {
      const { error: dbErr } = await supabase.from('feedback360_submissions').insert({
        designation,
        school,
        department: school === 'SoE' ? department : null,
        selected_roles: selectedRoles,
        ratings,
        suggestions: suggestions.trim() || null,
      })
      if (dbErr) throw dbErr
      setStep('success')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setError(err.message || 'Failed to submit feedback. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const resetAll = () => {
    setStep('intro')
    setDesignation('')
    setSchool('')
    setDepartment('')
    setSelectedRoles([])
    setRatings({})
    setSuggestions('')
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Header />
      <main className="fb-main">
        <div className="fb-glow fb-glow-top" aria-hidden="true" />
        <div className="fb-glow fb-glow-bottom" aria-hidden="true" />

        {step === 'intro' && (
          <section className="fb-card">
            <h1 className="fb-card-title">360-Degree Feedback Questionnaire</h1>
            <div className="fb-gold-bar" />
            <p className="fb-subtitle">
              (For Department, School and University Leadership)
            </p>
            <p className="fb-intro-text">
              This survey aims to gather faculty perceptions of leadership at the
              Department, School and University levels. Your responses will be anonymous
              and kept strictly confidential. The results will be shared only in
              aggregated form with the Leadership Team to better understand ground
              realities and support improvemens in governance, transparency and academic
              effectiveness.
            </p>

            <hr className="fb-divider" />

            <h2 className="fb-section-heading">
              Before starting the feedback, you will be required to provide the following
              details:
            </h2>
            <div className="fb-list">
              {[
                'Designation',
                'School',
                'Department (For School of Engineering only)',
              ].map((item) => (
                <div className="fb-list-item" key={item}>
                  <ArrowIcon />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <hr className="fb-divider" />

            <h2 className="fb-section-heading">
              You will be able to provide feedback for the following leadership roles:
            </h2>
            <p className="fb-section-note">
              In the next section, you may select the role(s) you wish to provide feedback
              on.
            </p>
            <div className="fb-list">
              {ROLES.map((item) => (
                <div className="fb-list-item" key={item}>
                  <ArrowIcon />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <hr className="fb-divider" />

            <h2 className="fb-section-heading">Common Rating Scale</h2>
            <div className="fb-list">
              {RATING_SCALE.map((item) => (
                <div className="fb-list-item" key={item.value}>
                  <ArrowIcon />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <hr className="fb-divider" />

            <div className="fb-actions-center">
              <button type="button" className="fb-btn-primary" onClick={handleStart}>
                Start Feedback
              </button>
            </div>
          </section>
        )}

        {step === 'form' && (
          <section className="fb-card">
            <h1 className="fb-card-title">Submit Anonymous Feedback</h1>
            <div className="fb-gold-bar" />

            {error && <div className="fb-alert fb-alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <h2 className="fb-section-heading">Faculty Details</h2>
              <div className="fb-form-grid">
                <div className="fb-field">
                  <label htmlFor="fb-designation">Designation *</label>
                  <select
                    id="fb-designation"
                    className="fb-select"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                  >
                    <option value="">Select Designation</option>
                    {DESIGNATIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="fb-field">
                  <label htmlFor="fb-school">School *</label>
                  <select
                    id="fb-school"
                    className="fb-select"
                    value={school}
                    onChange={(e) => {
                      setSchool(e.target.value)
                      if (e.target.value !== 'SoE') setDepartment('')
                    }}
                  >
                    <option value="">Select School</option>
                    {SCHOOLS.map((s) => (
                      <option key={s.code} value={s.code}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                {school === 'SoE' && (
                  <div className="fb-field">
                    <label htmlFor="fb-department">Department *</label>
                    <select
                      id="fb-department"
                      className="fb-select"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                    >
                      <option value="">Select Department</option>
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <hr className="fb-divider" />

              <h2 className="fb-section-heading">Select Leadership Role(s)</h2>
              <div className="fb-roles-grid">
                {ROLES.map((role) => (
                  <label
                    key={role}
                    className={`fb-role-chip ${
                      selectedRoles.includes(role) ? 'is-selected' : ''
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedRoles.includes(role)}
                      onChange={() => toggleRole(role)}
                    />
                    <span>{role}</span>
                  </label>
                ))}
              </div>

              {selectedRoles.map((role) => (
                <div key={role}>
                  <hr className="fb-divider" />
                  <h2 className="fb-section-heading">{role}</h2>
                  {QUESTIONS.map((q, idx) => {
                    const key = `${role}__q${idx + 1}`
                    return (
                      <div className="fb-question-block" key={key}>
                        <div className="fb-question-text">
                          {idx + 1}. {q}
                        </div>
                        <div className="fb-scale-row">
                          {RATING_SCALE.map((item) => (
                            <button
                              key={item.value}
                              type="button"
                              className={`fb-scale-btn ${
                                ratings[key] === item.value ? 'is-active' : ''
                              }`}
                              onClick={() => handleRating(role, idx, item.value)}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))}

              <hr className="fb-divider" />

              <div className="fb-field">
                <label htmlFor="fb-suggestions">
                  Additional Suggestions (Optional)
                </label>
                <textarea
                  id="fb-suggestions"
                  className="fb-textarea"
                  rows="4"
                  placeholder="Share constructive suggestions for leadership improvement..."
                  value={suggestions}
                  onChange={(e) => setSuggestions(e.target.value)}
                />
              </div>

              <div className="fb-actions-row">
                <button
                  type="button"
                  className="fb-btn-secondary"
                  onClick={() => setStep('intro')}
                >
                  Back
                </button>
                <button type="submit" className="fb-btn-primary" disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Submit Feedback'}
                </button>
              </div>
            </form>
          </section>
        )}

        {step === 'success' && (
          <section className="fb-card" style={{ textAlign: 'center' }}>
            <h1 className="fb-card-title">Thank You!</h1>
            <div className="fb-gold-bar" />
            <div className="fb-alert fb-alert-success">
              Your anonymous 360-degree feedback has been recorded successfully.
            </div>
            <p className="fb-intro-text" style={{ textAlign: 'center' }}>
              All responses are confidential and shared only in aggregated form with the
              Leadership Team.
            </p>
            <div className="fb-actions-center">
              <button type="button" className="fb-btn-primary" onClick={resetAll}>
                Back to Questionnaire
              </button>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}

export default App
