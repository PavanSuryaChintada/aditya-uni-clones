import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import { fallbackJobs } from './data/fallbackJobs'

function formatDateDDMMYYYY(dateStr) {
  if (!dateStr) return ''
  const iso = String(dateStr).slice(0, 10)
  const parts = iso.split('-')
  if (parts.length !== 3) return iso
  return `${parts[2]}-${parts[1]}-${parts[0]}`
}

function BulletText({ text }) {
  if (!text) return null
  const lines = String(text)
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)

  return (
    <ul style={{ paddingLeft: '1.25rem', lineHeight: 1.75, color: '#333' }}>
      {lines.map((line, i) => (
        <li key={i} style={{ marginBottom: '0.45rem' }}>
          {line.replace(/^\*\s*/, '')}
        </li>
      ))}
    </ul>
  )
}

function Header({ onHome }) {
  return (
    <header className="main_header">
      <div className="au-container-fluid main_header-inner">
        <div className="brand-group">
          <div className="site_brand">
            <a
              href="https://www.adityauniversity.in/"
              onClick={(e) => {
                if (onHome) {
                  e.preventDefault()
                  onHome()
                }
              }}
            >
              <img src="/media/site-logo.svg" alt="Aditya University" />
            </a>
          </div>
          <div className="naac_logo">
            <img src="/media/naac-logo.svg" alt="NAAC A++ Accredited" />
          </div>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="main_footer">
      <div className="footer_bottom">
        <div className="au-container footer_bottom_inner">
          <p className="copy_right">
            &copy; Copyright 2026 - Aditya University. All Rights Reserved.
          </p>
          <div className="footer_dev_credit">
            <p className="footer_dev_by">
              Developed by <span>IT Applications</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const [jobs, setJobs] = useState(fallbackJobs)
  const [mode, setMode] = useState('list') // 'list' | 'detail' | 'apply'
  const [selectedJob, setSelectedJob] = useState(null)

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    qualification: '',
    experienceYears: '',
    currentOrganization: '',
    resumeLink: '',
    coverNote: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState({ text: '', isError: false })

  useEffect(() => {
    let active = true
    supabase
      .from('careers_jobs')
      .select(
        'slug, title, rectype, subtitle, description, qualification, experience, department, location, posted_date, last_date, is_closed'
      )
      .order('posted_date', { ascending: false })
      .then(({ data }) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setJobs(data)
        }
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [])

  const openDetail = (job) => {
    setSelectedJob(job)
    setMode('detail')
    setSubmitStatus({ text: '', isError: false })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openApply = (job) => {
    setSelectedJob(job)
    setMode('apply')
    setSubmitStatus({ text: '', isError: false })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goList = () => {
    setMode('list')
    setSelectedJob(null)
    setSubmitStatus({ text: '', isError: false })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleApplySubmit = async (e) => {
    e.preventDefault()
    setSubmitStatus({ text: '', isError: false })
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
      setSubmitStatus({
        text: 'Please fill in your Full Name, Email, and Phone Number.',
        isError: true,
      })
      return
    }
    setSubmitting(true)
    try {
      const { error } = await supabase.from('careers_applications').insert({
        job_slug: selectedJob?.slug || 'general',
        job_title: selectedJob?.title || 'General Position',
        full_name: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        qualification: form.qualification.trim() || null,
        experience_years: form.experienceYears.trim() || null,
        current_organization: form.currentOrganization.trim() || null,
        resume_link: form.resumeLink.trim() || null,
        cover_note: form.coverNote.trim() || null,
      })
      if (error) throw error
      setSubmitStatus({
        text: `Your application for "${selectedJob?.title}" has been submitted successfully!`,
        isError: false,
      })
      setForm({
        fullName: '',
        email: '',
        phone: '',
        qualification: '',
        experienceYears: '',
        currentOrganization: '',
        resumeLink: '',
        coverNote: '',
      })
    } catch (err) {
      setSubmitStatus({
        text: err.message || 'Failed to submit application. Please try again.',
        isError: true,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Header onHome={mode !== 'list' ? goList : undefined} />
      <main className="site_main">
        <section className="innercommon_title">
          <div className="au-container">
            <div className="inner_title">
              <h1 className="title42">Careers</h1>
            </div>
          </div>
        </section>

        {mode === 'list' && (
          <section className="current_opening">
            <div className="au-container">
              <div className="opening_main">
                <h3>Current Openings</h3>
                <div className="openings_list">
                  {jobs.map((job) => {
                    const posted = formatDateDDMMYYYY(job.posted_date)
                    const lastDate = formatDateDDMMYYYY(job.last_date)
                    const closed = Boolean(job.is_closed)
                    return (
                      <div className="opening_item" key={job.slug}>
                        <div className="opening_item1">
                          <h5>{job.title}</h5>
                          <div className="job_date">
                            {posted && (
                              <p>
                                <strong>Date : </strong>
                                {posted}
                              </p>
                            )}
                            {lastDate && (
                              <p>
                                <strong>Last Date : </strong>
                                {lastDate}
                              </p>
                            )}
                            {closed && (
                              <p className="job_closed_text">
                                <strong>Status : </strong>Closed
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="opening_item2">
                          <button
                            type="button"
                            className="apply_btn view-job"
                            onClick={() => openDetail(job)}
                          >
                            View Details
                          </button>
                          <button
                            type="button"
                            className="apply_btn"
                            disabled={closed}
                            onClick={() => openApply(job)}
                          >
                            Apply Now
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        {mode === 'detail' && selectedJob && (
          <section className="current_opening">
            <div className="au-container">
              <div
                style={{
                  background: '#fff',
                  border: '1px solid #e5e7eb',
                  padding: '2rem',
                  borderRadius: '4px',
                }}
              >
                <button
                  type="button"
                  onClick={goList}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#0b5299',
                    fontWeight: 600,
                    cursor: 'pointer',
                    marginBottom: '1rem',
                    fontSize: '0.95rem',
                  }}
                >
                  &larr; Back to Current Openings
                </button>
                <h2 style={{ color: '#0b233b', marginBottom: '0.5rem' }}>
                  {selectedJob.title}
                </h2>
                <p style={{ color: '#555', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                  <strong>Posted Date:</strong> {formatDateDDMMYYYY(selectedJob.posted_date)}
                  {selectedJob.location ? `  |  Location: ${selectedJob.location}` : ''}
                </p>

                {selectedJob.description && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ color: '#0b5299', marginBottom: '0.6rem' }}>
                      Role &amp; Responsibilities
                    </h4>
                    <BulletText text={selectedJob.description} />
                  </div>
                )}

                {selectedJob.qualification && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ color: '#0b5299', marginBottom: '0.6rem' }}>
                      Qualification &amp; Experience
                    </h4>
                    <BulletText text={selectedJob.qualification} />
                  </div>
                )}

                <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="apply_btn"
                    disabled={Boolean(selectedJob.is_closed)}
                    onClick={() => openApply(selectedJob)}
                  >
                    Apply Now
                  </button>
                  <button type="button" className="apply_btn view-job" onClick={goList}>
                    Back to Openings
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {mode === 'apply' && selectedJob && (
          <section className="current_opening">
            <div className="au-container">
              <div
                style={{
                  background: '#fff',
                  border: '1px solid #e5e7eb',
                  padding: '2rem',
                  borderRadius: '4px',
                  maxWidth: '720px',
                  marginInline: 'auto',
                }}
              >
                <button
                  type="button"
                  onClick={goList}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#0b5299',
                    fontWeight: 600,
                    cursor: 'pointer',
                    marginBottom: '1rem',
                    fontSize: '0.95rem',
                  }}
                >
                  &larr; Back to Current Openings
                </button>
                <h2 style={{ color: '#0b233b', marginBottom: '0.35rem' }}>
                  Apply for {selectedJob.title}
                </h2>
                <p style={{ color: '#666', marginBottom: '1.5rem', fontSize: '0.92rem' }}>
                  Complete the form below to submit your application to Aditya University.
                </p>

                {submitStatus.text && (
                  <div
                    style={{
                      padding: '0.85rem 1rem',
                      marginBottom: '1.25rem',
                      borderRadius: '4px',
                      background: submitStatus.isError ? '#fef2f2' : '#ecfdf5',
                      border: `1px solid ${submitStatus.isError ? '#fecaca' : '#a7f3d0'}`,
                      color: submitStatus.isError ? '#b91c1c' : '#047857',
                      fontWeight: 500,
                    }}
                  >
                    {submitStatus.text}
                  </div>
                )}

                <form onSubmit={handleApplySubmit} style={{ display: 'grid', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleFormChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.85rem',
                        border: '1px solid #cbd5e1',
                        borderRadius: '4px',
                        fontSize: '0.95rem',
                      }}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleFormChange}
                        required
                        style={{
                          width: '100%',
                          padding: '0.65rem 0.85rem',
                          border: '1px solid #cbd5e1',
                          borderRadius: '4px',
                          fontSize: '0.95rem',
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleFormChange}
                        required
                        style={{
                          width: '100%',
                          padding: '0.65rem 0.85rem',
                          border: '1px solid #cbd5e1',
                          borderRadius: '4px',
                          fontSize: '0.95rem',
                        }}
                      />
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>
                        Highest Qualification
                      </label>
                      <input
                        type="text"
                        name="qualification"
                        placeholder="e.g. Ph.D. / M.Tech"
                        value={form.qualification}
                        onChange={handleFormChange}
                        style={{
                          width: '100%',
                          padding: '0.65rem 0.85rem',
                          border: '1px solid #cbd5e1',
                          borderRadius: '4px',
                          fontSize: '0.95rem',
                        }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>
                        Total Experience (Years)
                      </label>
                      <input
                        type="text"
                        name="experienceYears"
                        placeholder="e.g. 5 Years"
                        value={form.experienceYears}
                        onChange={handleFormChange}
                        style={{
                          width: '100%',
                          padding: '0.65rem 0.85rem',
                          border: '1px solid #cbd5e1',
                          borderRadius: '4px',
                          fontSize: '0.95rem',
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>
                      Current Organization
                    </label>
                    <input
                      type="text"
                      name="currentOrganization"
                      value={form.currentOrganization}
                      onChange={handleFormChange}
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.85rem',
                        border: '1px solid #cbd5e1',
                        borderRadius: '4px',
                        fontSize: '0.95rem',
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>
                      Resume Link (Google Drive / LinkedIn)
                    </label>
                    <input
                      type="url"
                      name="resumeLink"
                      placeholder="https://..."
                      value={form.resumeLink}
                      onChange={handleFormChange}
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.85rem',
                        border: '1px solid #cbd5e1',
                        borderRadius: '4px',
                        fontSize: '0.95rem',
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: 4 }}>
                      Additional Note
                    </label>
                    <textarea
                      name="coverNote"
                      rows="3"
                      value={form.coverNote}
                      onChange={handleFormChange}
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.85rem',
                        border: '1px solid #cbd5e1',
                        borderRadius: '4px',
                        fontSize: '0.95rem',
                        resize: 'vertical',
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                    <button type="submit" className="apply_btn" disabled={submitting}>
                      {submitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                    <button type="button" className="apply_btn view-job" onClick={goList}>
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}

export default App
