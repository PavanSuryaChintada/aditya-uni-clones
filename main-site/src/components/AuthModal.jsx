import { useState, useEffect } from 'react'
import {
  LogOut,
  User,
  FileCheck2,
  Calendar,
  MessageSquareWarning,
  MonitorCog,
  GraduationCap,
  CheckCircle2,
} from 'lucide-react'
import { supabase } from '../lib/supabase'

const PORTAL_INFO = {
  'Campus Connect': {
    badge: 'Student · Faculty · ERP',
    desc: 'Sign in with your Supabase account to access Campus Connect records, submissions, and profile settings.',
  },
  'Digital Services': {
    badge: 'IT · Wi-Fi · Library · Transcripts',
    desc: 'Access Aditya Digital Services or submit a service ticket saved directly to Supabase.',
  },
  'Applicant Portal': {
    badge: 'Admissions · Visits · Scholarships',
    desc: 'Track your online admission applications, campus visit bookings, and enquiries.',
  },
}

function makeServiceRef() {
  const rand =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase()
      : Math.random().toString(36).slice(2, 8).toUpperCase()
  return `DS-${rand}`
}

function DigitalServiceRequestForm({ user, onNotify, onSubmitted }) {
  const [submitting, setSubmitting] = useState(false)
  const [savedRef, setSavedRef] = useState('')
  const [form, setForm] = useState({
    service_type: 'Wi-Fi / Portal Access',
    requester_name: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    roll_or_emp_id: '',
    priority: 'Normal',
    details: '',
  })
  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const ref = makeServiceRef()
      const { error } = await supabase.from('digital_service_requests').insert({
        request_ref: ref,
        user_id: user?.id || null,
        portal_type: 'Digital Services',
        service_type: form.service_type,
        requester_name: form.requester_name.trim(),
        email: form.email.trim(),
        roll_or_emp_id: form.roll_or_emp_id.trim() || null,
        priority: form.priority,
        details: form.details.trim(),
      })
      if (error) throw error
      setSavedRef(ref)
      onNotify?.({
        type: 'success',
        title: 'Service Ticket Created',
        message: `Digital Services Ref ${ref} saved to Supabase.`,
      })
      onSubmitted?.({
        request_ref: ref,
        service_type: form.service_type,
        priority: form.priority,
        status: 'Submitted',
      })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Request Error', message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  if (savedRef) {
    return (
      <div className="submission-success">
        <CheckCircle2 size={36} className="success-icon" />
        <h3>Digital Service Ticket Submitted</h3>
        <div className="ref-badge">
          <span>Ticket Reference</span>
          <strong>{savedRef}</strong>
        </div>
        <button
          type="button"
          className="btn-outline btn-sm"
          onClick={() => {
            setSavedRef('')
            setForm((p) => ({ ...p, details: '' }))
          }}
        >
          New Request
        </button>
      </div>
    )
  }

  return (
    <form className="au-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="ds-type">Service Type</label>
          <select id="ds-type" value={form.service_type} onChange={(e) => update('service_type', e.target.value)}>
            {[
              'Wi-Fi / Portal Access',
              'Digital ID Card Request',
              'Bonafide / Transcript',
              'Knimbus E-Library Access',
              'Email Password Reset',
              'ERP Login Assistance',
              'Hardware / Lab Support',
            ].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="ds-prio">Priority</label>
          <select id="ds-prio" value={form.priority} onChange={(e) => update('priority', e.target.value)}>
            {['Low', 'Normal', 'High', 'Urgent'].map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="ds-name">Full Name *</label>
          <input id="ds-name" type="text" required value={form.requester_name} onChange={(e) => update('requester_name', e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="ds-email">Email Address *</label>
          <input id="ds-email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="ds-id">Roll Number / Employee ID</label>
          <input id="ds-id" type="text" placeholder="e.g., 24A91A0501 or AU-FAC-104" value={form.roll_or_emp_id} onChange={(e) => update('roll_or_emp_id', e.target.value)} />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="ds-details">Request Details *</label>
          <textarea id="ds-details" rows={3} required placeholder="Describe the service or access you need..." value={form.details} onChange={(e) => update('details', e.target.value)} />
        </div>
      </div>
      <div className="form-actions">
        <span className="auth-note">Saved to Supabase digital_service_requests</span>
        <button type="submit" className="btn-navy" disabled={submitting}>
          {submitting ? 'Submitting…' : 'Submit Service Request'}
        </button>
      </div>
    </form>
  )
}

export function AuthPortalContent({ user, initialPortal = 'Campus Connect', onNotify, onClose }) {
  const [activePortal, setActivePortal] = useState(initialPortal)
  const [mode, setMode] = useState('login') // 'login' | 'signup' | 'reset' | 'service'
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [role, setRole] = useState('student')

  const [tab, setTab] = useState(initialPortal === 'Digital Services' ? 'services' : 'submissions')
  const [profile, setProfile] = useState({
    full_name: '',
    phone: '',
    role: 'student',
    department: '',
    roll_or_app_no: '',
    date_of_birth: '',
    gender: 'Male',
    city: '',
    state: 'Andhra Pradesh',
    bio: '',
    avatar_color: '#0B5299',
    receive_updates: true,
  })
  const [submissions, setSubmissions] = useState({
    applications: [],
    visits: [],
    feedback: [],
    inquiries: [],
    services: [],
  })

  useEffect(() => {
    setActivePortal(initialPortal)
    if (user) {
      setTab(initialPortal === 'Digital Services' ? 'services' : 'submissions')
    }
  }, [initialPortal, user])

  useEffect(() => {
    if (!user) return
    let active = true
    ;(async () => {
      const [profRes, appRes, visRes, fbRes, inqRes, svcRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
        supabase.from('admission_applications').select('application_no, program_name, status, created_at').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('campus_visit_bookings').select('booking_ref, visit_date, visit_time, status').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('grievances_feedback').select('ticket_no, submission_type, category, status, rating').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('contact_inquiries').select('subject, inquiry_type, status, created_at').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('digital_service_requests').select('request_ref, service_type, priority, status, created_at').eq('user_id', user.id).order('created_at', { ascending: false }),
      ])
      if (!active) return
      if (profRes.data) {
        setProfile((p) => ({ ...p, ...profRes.data, date_of_birth: profRes.data.date_of_birth || '' }))
      }
      setSubmissions({
        applications: appRes.data || [],
        visits: visRes.data || [],
        feedback: fbRes.data || [],
        inquiries: inqRes.data || [],
        services: svcRes.data || [],
      })
    })()
    return () => {
      active = false
    }
  }, [user])

  const handleAuthSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        onNotify?.({ type: 'success', title: `Signed in to ${activePortal}`, message: 'Welcome to Aditya University.' })
      } else if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName, phone, role } },
        })
        if (error) throw error
        onNotify?.({
          type: 'success',
          title: 'Account Created',
          message: 'Check your email if confirmation is enabled, or sign in directly.',
        })
        setMode('login')
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email)
        if (error) throw error
        onNotify?.({ type: 'info', title: 'Reset Link Sent', message: 'Please check your inbox.' })
      }
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Authentication Error', message: err.message })
    } finally {
      setLoading(false)
    }
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { error } = await supabase.from('profiles').upsert({
        id: user.id,
        email: user.email,
        ...profile,
        date_of_birth: profile.date_of_birth || null,
        updated_at: new Date().toISOString(),
      })
      if (error) throw error
      onNotify?.({ type: 'success', title: 'Profile Updated', message: 'Saved to Supabase profiles table.' })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Update Failed', message: err.message })
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    onNotify?.({ type: 'info', title: 'Signed Out', message: 'You have signed out safely.' })
    onClose?.()
  }

  const info = PORTAL_INFO[activePortal] || PORTAL_INFO['Campus Connect']

  if (user) {
    return (
      <div className="portal-wrap">
        <div className="portal-head">
          <div className="portal-avatar" style={{ background: profile.avatar_color || '#0B5299' }}>
            {(profile.full_name || user.email || 'U').slice(0, 2).toUpperCase()}
          </div>
          <div className="portal-meta">
            <h3>{profile.full_name || user.email}</h3>
            <span>{user.email} · {profile.role} · {activePortal}</span>
          </div>
          <button type="button" className="btn-outline btn-sm" onClick={handleSignOut}>
            <LogOut size={14} /> Sign Out
          </button>
        </div>

        <div className="portal-tabs">
          <button type="button" className={tab === 'submissions' ? 'is-active' : ''} onClick={() => setTab('submissions')}>
            <FileCheck2 size={15} /> Campus Connect
          </button>
          <button type="button" className={tab === 'services' ? 'is-active' : ''} onClick={() => setTab('services')}>
            <MonitorCog size={15} /> Digital Services
          </button>
          <button type="button" className={tab === 'profile' ? 'is-active' : ''} onClick={() => setTab('profile')}>
            <User size={15} /> Profile Settings
          </button>
        </div>

        {tab === 'services' ? (
          <div className="portal-lists">
            <div className="portal-list-card">
              <h4><MonitorCog size={15} /> New Digital Service Ticket</h4>
              <DigitalServiceRequestForm
                user={user}
                onNotify={onNotify}
                onSubmitted={(row) =>
                  setSubmissions((prev) => ({ ...prev, services: [row, ...prev.services] }))
                }
              />
            </div>
            <div className="portal-list-card">
              <h4><FileCheck2 size={15} /> My Digital Service Requests ({submissions.services.length})</h4>
              {submissions.services.length ? (
                submissions.services.map((s) => (
                  <div key={s.request_ref} className="portal-row">
                    <div>
                      <strong>{s.service_type}</strong>
                      <small>{s.request_ref} · {s.priority} priority</small>
                    </div>
                    <span className="status-pill">{s.status}</span>
                  </div>
                ))
              ) : (
                <p className="empty-sm">No digital service tickets yet.</p>
              )}
            </div>
          </div>
        ) : tab === 'submissions' ? (
          <div className="portal-lists">
            <div className="portal-list-card">
              <h4><FileCheck2 size={15} /> Admission Applications ({submissions.applications.length})</h4>
              {submissions.applications.length ? (
                submissions.applications.map((a) => (
                  <div key={a.application_no} className="portal-row">
                    <div>
                      <strong>{a.program_name}</strong>
                      <small>{a.application_no}</small>
                    </div>
                    <span className="status-pill">{a.status}</span>
                  </div>
                ))
              ) : (
                <p className="empty-sm">No applications linked to this account yet.</p>
              )}
            </div>

            <div className="portal-list-card">
              <h4><Calendar size={15} /> Campus Visits ({submissions.visits.length})</h4>
              {submissions.visits.length ? (
                submissions.visits.map((v) => (
                  <div key={v.booking_ref} className="portal-row">
                    <div>
                      <strong>{v.booking_ref}</strong>
                      <small>{v.visit_date} at {v.visit_time}</small>
                    </div>
                    <span className="status-pill">{v.status}</span>
                  </div>
                ))
              ) : (
                <p className="empty-sm">No scheduled campus tours yet.</p>
              )}
            </div>

            <div className="portal-list-card">
              <h4><MessageSquareWarning size={15} /> Feedback &amp; Enquiries ({submissions.feedback.length + submissions.inquiries.length})</h4>
              {submissions.feedback.length + submissions.inquiries.length ? (
                <>
                  {submissions.feedback.map((f) => (
                    <div key={f.ticket_no} className="portal-row">
                      <div>
                        <strong>{f.submission_type}: {f.category}</strong>
                        <small>{f.ticket_no} · {f.rating}/5 stars</small>
                      </div>
                      <span className="status-pill">{f.status}</span>
                    </div>
                  ))}
                  {submissions.inquiries.map((i, idx) => (
                    <div key={`${i.subject}-${idx}`} className="portal-row">
                      <div>
                        <strong>{i.subject}</strong>
                        <small>{i.inquiry_type}</small>
                      </div>
                      <span className="status-pill">{i.status}</span>
                    </div>
                  ))}
                </>
              ) : (
                <p className="empty-sm">No feedback or enquiries logged yet.</p>
              )}
            </div>
          </div>
        ) : (
          <form className="au-form" onSubmit={handleSaveProfile}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="pf-name">Full Name</label>
                <input id="pf-name" type="text" value={profile.full_name || ''} onChange={(e) => setProfile({ ...profile, full_name: e.target.value })} />
              </div>
              <div className="form-field">
                <label htmlFor="pf-roll">Roll No / Employee ID</label>
                <input id="pf-roll" type="text" value={profile.roll_or_app_no || ''} onChange={(e) => setProfile({ ...profile, roll_or_app_no: e.target.value })} />
              </div>
              <div className="form-field">
                <label htmlFor="pf-phone">Phone</label>
                <input id="pf-phone" type="tel" value={profile.phone || ''} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
              </div>
              <div className="form-field">
                <label htmlFor="pf-dob">Date of Birth</label>
                <input id="pf-dob" type="date" value={profile.date_of_birth || ''} onChange={(e) => setProfile({ ...profile, date_of_birth: e.target.value })} />
              </div>
              <div className="form-field">
                <label htmlFor="pf-role">Role</label>
                <select id="pf-role" value={profile.role || 'student'} onChange={(e) => setProfile({ ...profile, role: e.target.value })}>
                  {['student', 'faculty', 'applicant', 'parent', 'alumni'].map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="pf-city">City</label>
                <input id="pf-city" type="text" value={profile.city || ''} onChange={(e) => setProfile({ ...profile, city: e.target.value })} />
              </div>
              <div className="form-field">
                <label htmlFor="pf-color">Avatar Accent Color</label>
                <div className="color-picker-wrap">
                  <input id="pf-color" type="color" value={profile.avatar_color || '#0B5299'} onChange={(e) => setProfile({ ...profile, avatar_color: e.target.value })} />
                  <span className="color-hex">{profile.avatar_color || '#0B5299'}</span>
                </div>
              </div>
              <div className="form-field form-span-2">
                <label htmlFor="pf-bio">Short Bio / Notes</label>
                <textarea id="pf-bio" rows={3} value={profile.bio || ''} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} />
              </div>
            </div>
            <div className="form-actions">
              <span />
              <button type="submit" className="btn-navy" disabled={loading}>
                {loading ? 'Saving…' : 'Save Profile'}
              </button>
            </div>
          </form>
        )}
      </div>
    )
  }

  return (
    <div className="auth-modal-wrap">
      <div className="portal-pill-row">
        {['Campus Connect', 'Digital Services', 'Applicant Portal'].map((p) => (
          <button
            key={p}
            type="button"
            className={`portal-pill ${activePortal === p ? 'is-active' : ''}`}
            onClick={() => {
              setActivePortal(p)
              if (mode === 'service' && p !== 'Digital Services') setMode('login')
            }}
          >
            {p === 'Campus Connect' ? <GraduationCap size={14} /> : p === 'Digital Services' ? <MonitorCog size={14} /> : <FileCheck2 size={14} />}
            {p}
          </button>
        ))}
      </div>

      <div className="portal-context-bar">
        <strong>{info.badge}</strong>
        <p>{info.desc}</p>
      </div>

      <div className="auth-switch">
        <button type="button" className={mode === 'login' ? 'is-active' : ''} onClick={() => setMode('login')}>
          Sign In
        </button>
        <button type="button" className={mode === 'signup' ? 'is-active' : ''} onClick={() => setMode('signup')}>
          Create Account
        </button>
        {activePortal === 'Digital Services' ? (
          <button type="button" className={mode === 'service' ? 'is-active' : ''} onClick={() => setMode('service')}>
            Quick Ticket
          </button>
        ) : (
          <button type="button" className={mode === 'reset' ? 'is-active' : ''} onClick={() => setMode('reset')}>
            Reset Password
          </button>
        )}
      </div>

      {mode === 'service' ? (
        <DigitalServiceRequestForm user={null} onNotify={onNotify} />
      ) : (
        <form className="au-form" onSubmit={handleAuthSubmit}>
          <div className="form-grid">
            {mode === 'signup' && (
              <>
                <div className="form-field">
                  <label htmlFor="au-fullname">Full Name *</label>
                  <input id="au-fullname" type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </div>
                <div className="form-field">
                  <label htmlFor="au-phone">Mobile Number</label>
                  <input id="au-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
                <div className="form-field form-span-2">
                  <label htmlFor="au-role">Account Role</label>
                  <select id="au-role" value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="student">Current Student</option>
                    <option value="faculty">Faculty / Staff</option>
                    <option value="applicant">Prospective Applicant</option>
                    <option value="parent">Parent / Guardian</option>
                    <option value="alumni">Alumni</option>
                  </select>
                </div>
              </>
            )}

            <div className="form-field form-span-2">
              <label htmlFor="au-email">Email Address *</label>
              <input id="au-email" type="email" required placeholder="you@adityauniversity.in" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            {mode !== 'reset' && (
              <div className="form-field form-span-2">
                <label htmlFor="au-pass">Password *</label>
                <input id="au-pass" type="password" required minLength={6} placeholder="Minimum 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            )}
          </div>

          <div className="form-actions">
            <span className="auth-note">Secured by Supabase Auth · {activePortal}</span>
            <button type="submit" className="btn-navy" disabled={loading}>
              {loading ? 'Please wait…' : mode === 'login' ? `Sign In to ${activePortal}` : mode === 'signup' ? 'Register' : 'Send Reset Link'}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
