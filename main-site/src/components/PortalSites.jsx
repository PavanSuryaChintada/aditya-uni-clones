import { useState, useEffect } from 'react'
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LogOut,
  GraduationCap,
  MonitorCog,
  FileCheck2,
  BookOpen,
  CreditCard,
  Bell,
  User,
  Lock,
  CheckCircle2,
  Wifi,
  IdCard,
  FileText,
  Mail,
  Laptop,
  ShieldCheck,
  Calendar,
  Sparkles,
  ExternalLink,
  Award,
  X,
} from 'lucide-react'
import { supabase } from '../lib/supabase'
import {
  AdityaSunSeal,
  CampusConnectBrandTop,
  CampusConnectCircuitLogo,
  CampusConnectWaves,
} from './BrandAssets'

const CC_ILLUSTRATION_URL =
  'https://anjxmbyuylvrkncgtuyl.supabase.co/storage/v1/object/public/aditya-uploads/campus/campus-connect-illustration.jpg'

function makeRef(prefix) {
  const rand =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase()
      : Math.random().toString(36).slice(2, 8).toUpperCase()
  return `${prefix}-${rand}`
}

async function resolveIdentifierToEmail(raw) {
  const trimmed = raw.trim()
  if (trimmed.includes('@')) return trimmed.toLowerCase()
  const { data, error } = await supabase.rpc('resolve_login_email', {
    p_identifier: trimmed,
  })
  if (error || !data) return null
  return data
}

// Logs portal login/signup activity (NEVER stores passwords!)
function logPortalAuth({ portal, role_selected, identifier, auth_status, user_id = null, note = null }) {
  return supabase
    .from('login_logs')
    .insert({
      portal,
      role_selected,
      identifier: (identifier || '').trim(),
      user_id,
      auth_status,
      note,
    })
    .then(() => {})
    .catch(() => {})
}

const DIGITAL_SERVICES_CATALOG = [
  { key: 'Wi-Fi / Portal Access', icon: Wifi, desc: 'Campus Wi-Fi onboarding, MAC registration & login help.' },
  { key: 'Knimbus E-Library Access', icon: BookOpen, desc: 'Digital library journals, IEEE & Scopus remote access.' },
  { key: 'Digital ID Card Request', icon: IdCard, desc: 'Issue or replace your smart university identity card.' },
  { key: 'Bonafide / Transcript', icon: FileText, desc: 'Request bonafide certificates, transcripts & memos.' },
  { key: 'Email Password Reset', icon: Mail, desc: 'Reset @adityauniversity.in institutional email access.' },
  { key: 'ERP Login Assistance', icon: ShieldCheck, desc: 'Unlock Campus Connect ERP student/faculty credentials.' },
  { key: 'Hardware / Lab Support', icon: Laptop, desc: 'Report projector, workstation, or lab software issues.' },
  { key: 'Exam Hall Ticket Support', icon: Award, desc: 'Resolve seating, photo, or subject mismatches on tickets.' },
]

/* =====================================================================
   SHARED FULL-PAGE LOGIN CARD (SUPPORTS EMAIL OR ROLL NO / EMPLOYEE ID)
   ===================================================================== */
function FullPortalAuthCard({
  portalTitle,
  portalTag,
  portalDesc,
  accentClass = 'is-campus',
  defaultRole = 'student',
  user,
  onNotify,
  onBack,
  extraSideContent,
}) {
  const [roleTab, setRoleTab] = useState(defaultRole) // 'student' | 'faculty' | 'parent'
  const [mode, setMode] = useState('login') // 'login' | 'signup' | 'reset'
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [rollNo, setRollNo] = useState('')
  const [department, setDepartment] = useState('Computer Science & Engineering')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const resolvedEmail = await resolveIdentifierToEmail(identifier)
      if (!resolvedEmail) {
        await logPortalAuth({
          portal: portalTitle,
          role_selected: roleTab,
          identifier,
          auth_status: 'failed',
          note: 'Identifier not found',
        })
        throw new Error('No account found for that Roll Number / Employee ID. Try your email or create an account.')
      }
      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: resolvedEmail,
        password,
      })
      if (error) {
        await logPortalAuth({
          portal: portalTitle,
          role_selected: roleTab,
          identifier,
          auth_status: 'failed',
          note: error.message,
        })
        throw error
      }
      await logPortalAuth({
        portal: portalTitle,
        role_selected: roleTab,
        identifier,
        auth_status: 'success',
        user_id: authData?.user?.id || null,
        note: resolvedEmail,
      })
      onNotify?.({
        type: 'success',
        title: `Welcome to ${portalTitle}`,
        message: `Signed in as ${resolvedEmail}.`,
      })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Login Failed', message: err.message })
    } finally {
      setLoading(false)
    }
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            phone: phone.trim(),
            role: roleTab,
            roll_or_app_no: rollNo.trim(),
            department,
          },
        },
      })
      if (error) throw error
      if (data?.session) {
        onNotify?.({
          type: 'success',
          title: 'Account Created & Signed In',
          message: `Welcome to ${portalTitle}!`,
        })
      } else {
        onNotify?.({
          type: 'success',
          title: 'Account Created',
          message: 'You can now sign in with your credentials.',
        })
        setIdentifier(email.trim())
        setMode('login')
      }
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Sign Up Failed', message: err.message })
    } finally {
      setLoading(false)
    }
  }

  const handleReset = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim())
      if (error) throw error
      onNotify?.({
        type: 'info',
        title: 'Password Reset Sent',
        message: 'Check your email inbox for the reset link.',
      })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Error', message: err.message })
    } finally {
      setLoading(false)
    }
  }

  const fillDemo = (kind) => {
    setMode('login')
    if (kind === 'student') {
      setRoleTab('student')
      setIdentifier('24A91A0501')
      setPassword('Password@2026')
    } else {
      setRoleTab('faculty')
      setIdentifier('AU-FAC-104')
      setPassword('Password@2026')
    }
  }

  if (user) return null

  return (
    <div className={`portal-site-auth ${accentClass}`}>
      <div className="portal-auth-left">
        <button type="button" className="portal-back-btn" onClick={onBack}>
          <ArrowLeft size={16} /> Back to Aditya University
        </button>

        <div className="portal-brand-hero">
          <AdityaSunSeal size={60} color="#E2BC62" />
          <div>
            <span className="portal-tag">{portalTag}</span>
            <h1>{portalTitle}</h1>
          </div>
        </div>

        <p className="portal-hero-desc">{portalDesc}</p>

        <div className="portal-feature-bullets">
          <div><CheckCircle2 size={15} /> Live Supabase Auth &amp; PostgreSQL sync</div>
          <div><CheckCircle2 size={15} /> Sign in using Email <strong>or</strong> Roll No / Employee ID</div>
          <div><CheckCircle2 size={15} /> Instant account creation (no confirmation blocker)</div>
        </div>

        <div className="demo-creds-box">
          <span className="demo-kicker">Verified Demo Accounts (1-Click Fill)</span>
          <div className="demo-btn-row">
            <button type="button" onClick={() => fillDemo('student')}>
              Student · <code>24A91A0501</code>
            </button>
            <button type="button" onClick={() => fillDemo('faculty')}>
              Faculty · <code>AU-FAC-104</code>
            </button>
          </div>
          <small>Both accounts use real Supabase Auth (`Password@2026`) or create your own account.</small>
        </div>

        {extraSideContent}
      </div>

      <div className="portal-auth-right">
        <div className="portal-login-card">
          <div className="portal-role-tabs">
            {['student', 'faculty', 'parent'].map((r) => (
              <button
                key={r}
                type="button"
                className={roleTab === r ? 'is-active' : ''}
                onClick={() => setRoleTab(r)}
              >
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>

          <div className="auth-switch">
            <button type="button" className={mode === 'login' ? 'is-active' : ''} onClick={() => setMode('login')}>
              Login
            </button>
            <button type="button" className={mode === 'signup' ? 'is-active' : ''} onClick={() => setMode('signup')}>
              Register
            </button>
            <button type="button" className={mode === 'reset' ? 'is-active' : ''} onClick={() => setMode('reset')}>
              Forgot?
            </button>
          </div>

          {mode === 'login' && (
            <form className="au-form" onSubmit={handleLogin}>
              <div className="form-field">
                <label htmlFor="ps-id">User ID / Roll No / Email</label>
                <input
                  id="ps-id"
                  type="text"
                  required
                  placeholder={roleTab === 'faculty' ? 'AU-FAC-104 or faculty@adityauniversity.in' : '24A91A0501 or student@adityauniversity.in'}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="ps-pw">Password</label>
                <div className="pw-input-wrap">
                  <input
                    id="ps-pw"
                    type={showPass ? 'text' : 'password'}
                    required
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="pw-eye-btn"
                    onClick={() => setShowPass((s) => !s)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button type="submit" className="btn-navy btn-full" disabled={loading}>
                {loading ? 'Signing In…' : 'LOGIN'}
              </button>
            </form>
          )}

          {mode === 'signup' && (
            <form className="au-form" onSubmit={handleSignup}>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="ps-name">Full Name *</label>
                  <input id="ps-name" type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </div>
                <div className="form-field">
                  <label htmlFor="ps-roll">Roll No / Employee ID</label>
                  <input id="ps-roll" type="text" placeholder="e.g. 24A91A0512" value={rollNo} onChange={(e) => setRollNo(e.target.value)} />
                </div>
                <div className="form-field">
                  <label htmlFor="ps-phone">Mobile Number</label>
                  <input id="ps-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
                <div className="form-field">
                  <label htmlFor="ps-dept">Department</label>
                  <select id="ps-dept" value={department} onChange={(e) => setDepartment(e.target.value)}>
                    {[
                      'Computer Science & Engineering',
                      'Artificial Intelligence & ML',
                      'Electronics & Communication',
                      'Mechanical Engineering',
                      'Civil Engineering',
                      'School of Business',
                      'School of Pharmacy',
                      'School of Sciences',
                    ].map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div className="form-field form-span-2">
                  <label htmlFor="ps-em">Email Address *</label>
                  <input id="ps-em" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="form-field form-span-2">
                  <label htmlFor="ps-spw">Password * (min 6 chars)</label>
                  <input id="ps-spw" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
              </div>
              <button type="submit" className="btn-gold btn-full" disabled={loading}>
                {loading ? 'Creating Account…' : `Create ${roleTab.charAt(0).toUpperCase() + roleTab.slice(1)} Account`}
              </button>
            </form>
          )}

          {mode === 'reset' && (
            <form className="au-form" onSubmit={handleReset}>
              <div className="form-field">
                <label htmlFor="ps-rem">Registered Email Address</label>
                <input id="ps-rem" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <button type="submit" className="btn-navy btn-full" disabled={loading}>
                {loading ? 'Sending…' : 'Send Reset Link'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

/* =====================================================================
   EXACT CAMPUS CONNECT LOGIN PAGE REPLICA (MATCHES SCREENSHOT 1)
   ===================================================================== */
function CampusConnectExactLogin({ user, onBack, onNotify }) {
  const [role, setRole] = useState('parent') // 'parent' | 'student' | 'employee'
  const [mode, setMode] = useState('login') // 'login' | 'signup' | 'reset'
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('')
  const [rollNo, setRollNo] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [authError, setAuthError] = useState('')
  const [imgSrc, setImgSrc] = useState(CC_ILLUSTRATION_URL)

  // Bottom bar modals: Terms and Conditions & Online payment without login
  const [showTerms, setShowTerms] = useState(false)
  const [showQuickPay, setShowQuickPay] = useState(false)
  const [payForm, setPayForm] = useState({
    roll_no: '',
    student_name: '',
    email: '',
    fee_head: 'Tuition Fee',
    amount: '2500',
  })
  const [payRef, setPayRef] = useState('')
  const [payLoading, setPayLoading] = useState(false)

  if (user) return null

  const handleLogin = async (e) => {
    e.preventDefault()
    setAuthError('')
    setLoading(true)
    try {
      const resolvedEmail = await resolveIdentifierToEmail(identifier)
      if (!resolvedEmail) {
        await logPortalAuth({
          portal: 'Campus Connect',
          role_selected: role,
          identifier,
          auth_status: 'failed',
          note: 'Identifier not found',
        })
        throw new Error('No account found for that User ID / Roll No. Click "Create Account" below to register, or use Demo Student (24A91A0501).')
      }
      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: resolvedEmail,
        password,
      })
      if (error) {
        await logPortalAuth({
          portal: 'Campus Connect',
          role_selected: role,
          identifier,
          auth_status: 'failed',
          note: error.message,
        })
        throw error
      }
      await logPortalAuth({
        portal: 'Campus Connect',
        role_selected: role,
        identifier,
        auth_status: 'success',
        user_id: authData?.user?.id || null,
        note: resolvedEmail,
      })
      onNotify?.({
        type: 'success',
        title: 'Welcome to Campus Connect',
        message: `Signed in as ${resolvedEmail}.`,
      })
    } catch (err) {
      setAuthError(err.message || 'Login failed. Please check your credentials.')
      onNotify?.({ type: 'error', title: 'Login Failed', message: err.message })
    } finally {
      setLoading(false)
    }
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setAuthError('')
    setLoading(true)
    try {
      const dbRole = role === 'employee' ? 'faculty' : role
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            phone: phone.trim(),
            role: dbRole,
            roll_or_app_no: rollNo.trim(),
          },
        },
      })
      if (error) throw error
      await logPortalAuth({
        portal: 'Campus Connect',
        role_selected: role,
        identifier: rollNo.trim() || email.trim(),
        auth_status: 'signup',
        user_id: data?.user?.id || null,
        note: email.trim().toLowerCase(),
      })
      onNotify?.({
        type: 'success',
        title: data?.session ? 'Account Created & Signed In' : 'Account Created',
        message: data?.session ? 'Welcome to Campus Connect!' : 'You can now log in.',
      })
      if (!data?.session) {
        setIdentifier(email.trim())
        setMode('login')
      }
    } catch (err) {
      setAuthError(err.message || 'Sign up failed.')
      onNotify?.({ type: 'error', title: 'Sign Up Failed', message: err.message })
    } finally {
      setLoading(false)
    }
  }

  const handleReset = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim())
      if (error) throw error
      onNotify?.({ type: 'info', title: 'Reset Link Sent', message: 'Check your email inbox.' })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Error', message: err.message })
    } finally {
      setLoading(false)
    }
  }

  const handleQuickPaySubmit = async (e) => {
    e.preventDefault()
    setPayLoading(true)
    try {
      const ref = makeRef('PAY')
      const { error } = await supabase.from('quick_payments').insert({
        payment_ref: ref,
        roll_no: payForm.roll_no.trim(),
        student_name: payForm.student_name.trim(),
        email: payForm.email.trim(),
        fee_head: payForm.fee_head,
        amount: Number(payForm.amount),
        status: 'Pending Verification',
      })
      if (error) throw error
      setPayRef(ref)
      onNotify?.({ type: 'success', title: 'Payment Request Saved', message: `Ref ${ref} saved to quick_payments.` })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Error', message: err.message })
    } finally {
      setPayLoading(false)
    }
  }

  const fillDemo = (target) => {
    setMode('login')
    setRole(target === 'employee' ? 'employee' : 'student')
    setIdentifier(target === 'employee' ? 'AU-FAC-104' : '24A91A0501')
    setPassword('Password@2026')
  }

  return (
    <div className="cc-exact-page">
      {/* Top-left Aditya University Logo */}
      <header className="cc-exact-header">
        <button type="button" className="cc-home-btn" onClick={onBack} aria-label="Back to Aditya University">
          <CampusConnectBrandTop />
        </button>
      </header>

      {/* Center 3-column exact composition */}
      <main className="cc-exact-main">
        <div className="cc-exact-left">
          <CampusConnectCircuitLogo />
        </div>

        <div className="cc-exact-center">
          <img
            src={imgSrc}
            alt="Students collaborating on Aditya Campus Connect"
            className="cc-exact-illustration"
            onError={() => {
              if (imgSrc !== '/images/campus-connect-illustration.jpg') {
                setImgSrc('/images/campus-connect-illustration.jpg')
              }
            }}
          />
        </div>

        <div className="cc-exact-right">
          <div className="cc-exact-login-card">
            <h1 className="cc-login-heading">
              {mode === 'login' ? 'LOGIN' : mode === 'signup' ? 'REGISTER' : 'RESET PASSWORD'}
            </h1>
            <div className="cc-login-divider" />

            {/* Exact 3 inline radio buttons: Parent · Student · Employee */}
            <div className="cc-radio-row" role="radiogroup" aria-label="Login role">
              {[
                { key: 'parent', label: 'Parent' },
                { key: 'student', label: 'Student' },
                { key: 'employee', label: 'Employee' },
              ].map((item) => (
                <label
                  key={item.key}
                  className={`cc-radio-item ${role === item.key ? 'is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="cc-login-role"
                    value={item.key}
                    checked={role === item.key}
                    onChange={() => setRole(item.key)}
                  />
                  <span className="cc-radio-dot" aria-hidden="true" />
                  <span className="cc-radio-label">{item.label}</span>
                </label>
              ))}
            </div>

            {authError && (
              <div className="cc-inline-error" role="alert">
                {authError}
              </div>
            )}

            {mode === 'login' && (
              <form className="cc-exact-form" onSubmit={handleLogin}>
                <div className="cc-addon-field">
                  <span className="cc-addon-icon is-blue" aria-hidden="true">
                    <User size={17} strokeWidth={2.2} fill="#1E88E5" />
                  </span>
                  <input
                    type="text"
                    required
                    aria-label="User ID, Roll Number, or Email"
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                  />
                </div>

                <div className="cc-addon-field">
                  <span className="cc-addon-icon is-green" aria-hidden="true">
                    <Lock size={16} strokeWidth={2.2} />
                  </span>
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    aria-label="Password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="cc-pw-eye"
                    onClick={() => setShowPass((s) => !s)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>

                <div className="cc-auth-status-line" aria-live="polite">
                  <ShieldCheck size={16} />
                  <span>Supabase Auth Ready</span>
                </div>

                <button type="submit" className="cc-submit-btn" disabled={loading}>
                  {loading ? 'SIGNING IN…' : 'LOGIN'}
                </button>
              </form>
            )}

            {mode === 'signup' && (
              <form className="cc-exact-form" onSubmit={handleSignup}>
                <input
                  className="cc-plain-input"
                  type="text"
                  required
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className="cc-plain-input"
                  type="text"
                  placeholder={role === 'employee' ? 'Employee ID (e.g. AU-FAC-105)' : 'Roll Number (e.g. 24A91A0512)'}
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                />
                <input
                  className="cc-plain-input"
                  type="tel"
                  placeholder="Mobile Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <input
                  className="cc-plain-input"
                  type="email"
                  required
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  className="cc-plain-input"
                  type="password"
                  required
                  minLength={6}
                  placeholder="Password (min 6 chars)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit" className="cc-submit-btn" disabled={loading}>
                  {loading ? 'CREATING…' : 'CREATE ACCOUNT'}
                </button>
              </form>
            )}

            {mode === 'reset' && (
              <form className="cc-exact-form" onSubmit={handleReset}>
                <input
                  className="cc-plain-input"
                  type="email"
                  required
                  placeholder="Registered Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="cc-submit-btn" disabled={loading}>
                  {loading ? 'SENDING…' : 'SEND RESET LINK'}
                </button>
              </form>
            )}
          </div>

          <div className="cc-under-card-links">
            <button type="button" onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}>
              {mode === 'signup' ? 'Back to Login' : 'Create Account'}
            </button>
            <span>·</span>
            <button type="button" onClick={() => setMode(mode === 'reset' ? 'login' : 'reset')}>
              {mode === 'reset' ? 'Back to Login' : 'Forgot Password?'}
            </button>
            <span>·</span>
            <button type="button" onClick={() => fillDemo('student')}>Demo Student</button>
            <span>·</span>
            <button type="button" onClick={() => fillDemo('employee')}>Demo Employee</button>
          </div>
        </div>
      </main>

      {/* Bottom flowing blue waves & orange links matching screenshot */}
      <footer className="cc-exact-footer">
        <CampusConnectWaves />
        <div className="cc-exact-footer-links">
          <button type="button" onClick={() => setShowTerms(true)}>
            Terms and Conditions
          </button>
          <button type="button" onClick={() => { setPayRef(''); setShowQuickPay(true) }}>
            Online payment without login
          </button>
        </div>
      </footer>

      {/* Terms and Conditions Modal */}
      {showTerms && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => setShowTerms(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2>Terms and Conditions</h2>
                <p>Aditya University — Campus Connect Portal</p>
              </div>
              <button type="button" className="modal-close" onClick={() => setShowTerms(false)} aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <div className="modal-body cc-terms-body">
              <p>Access to Campus Connect is restricted to authorized students, parents/guardians, and employees of Aditya University, Surampalem.</p>
              <p>Users are responsible for maintaining the confidentiality of their credentials and logging out after completing their session on shared devices.</p>
              <p>Online fee payment references submitted through the portal are logged securely in Supabase for verification by the Accounts &amp; Finance office.</p>
            </div>
          </div>
        </div>
      )}

      {/* Online Payment Without Login Modal */}
      {showQuickPay && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => setShowQuickPay(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2>Online Payment Without Login</h2>
                <p>Submit a quick fee payment reference saved to Supabase</p>
              </div>
              <button type="button" className="modal-close" onClick={() => setShowQuickPay(false)} aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              {payRef ? (
                <div className="submission-success">
                  <CheckCircle2 size={38} className="success-icon" />
                  <h3>Fee Payment Request Recorded</h3>
                  <div className="ref-badge"><span>Reference</span><strong>{payRef}</strong></div>
                  <button type="button" className="btn-navy" onClick={() => setShowQuickPay(false)}>Done</button>
                </div>
              ) : (
                <form className="au-form" onSubmit={handleQuickPaySubmit}>
                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="qp-roll">Student Roll Number *</label>
                      <input id="qp-roll" type="text" required placeholder="e.g. 24A91A0501" value={payForm.roll_no} onChange={(e) => setPayForm({ ...payForm, roll_no: e.target.value })} />
                    </div>
                    <div className="form-field">
                      <label htmlFor="qp-name">Student Name *</label>
                      <input id="qp-name" type="text" required value={payForm.student_name} onChange={(e) => setPayForm({ ...payForm, student_name: e.target.value })} />
                    </div>
                    <div className="form-field">
                      <label htmlFor="qp-email">Email for Receipt *</label>
                      <input id="qp-email" type="email" required value={payForm.email} onChange={(e) => setPayForm({ ...payForm, email: e.target.value })} />
                    </div>
                    <div className="form-field">
                      <label htmlFor="qp-head">Fee Head</label>
                      <select id="qp-head" value={payForm.fee_head} onChange={(e) => setPayForm({ ...payForm, fee_head: e.target.value })}>
                        <option value="Tuition Fee">Tuition Fee</option>
                        <option value="Examination Fee">Examination Fee</option>
                        <option value="Hostel & Dining Fee">Hostel &amp; Dining Fee</option>
                        <option value="Transport Fee">Transport Fee</option>
                      </select>
                    </div>
                    <div className="form-field form-span-2">
                      <label htmlFor="qp-amt">Amount (INR) *</label>
                      <input id="qp-amt" type="number" min="100" required value={payForm.amount} onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })} />
                    </div>
                  </div>
                  <div className="form-actions">
                    <span className="auth-note">Logged to Supabase</span>
                    <button type="submit" className="btn-navy" disabled={payLoading}>
                      {payLoading ? 'Processing…' : 'Proceed to Pay'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* =====================================================================
   1. AUS | CAMPUS CONNECT PORTAL
   ===================================================================== */
export function CampusConnectSite({ user, onBack, onNotify, onNavigate }) {
  const [tab, setTab] = useState('dashboard')
  const [loading, setLoading] = useState(false)
  const [profile, setProfile] = useState({
    full_name: '',
    roll_or_app_no: '',
    department: '',
    phone: '',
    role: 'student',
    city: '',
    date_of_birth: '',
    avatar_color: '#0B5299',
    bio: '',
  })
  const [courses, setCourses] = useState([])
  const [results, setResults] = useState([])
  const [fees, setFees] = useState([])
  const [circulars, setCirculars] = useState([])
  const [myApps, setMyApps] = useState([])
  const [myVisits, setMyVisits] = useState([])

  useEffect(() => {
    if (!user) return
    let active = true
    ;(async () => {
      const [p, c, r, f, cir, a, v] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
        supabase.from('student_courses').select('*').order('course_code'),
        supabase.from('student_results').select('*').order('semester'),
        supabase.from('student_fees').select('*').order('due_date'),
        supabase.from('campus_circulars').select('*').order('sort_order'),
        supabase.from('admission_applications').select('application_no, program_name, status, created_at').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('campus_visit_bookings').select('booking_ref, visit_date, visit_time, status').eq('user_id', user.id).order('created_at', { ascending: false }),
      ])
      if (!active) return
      if (p.data) setProfile((prev) => ({ ...prev, ...p.data, date_of_birth: p.data.date_of_birth || '' }))
      setCourses(c.data || [])
      setResults(r.data || [])
      setFees(f.data || [])
      setCirculars(cir.data || [])
      setMyApps(a.data || [])
      setMyVisits(v.data || [])
    })()
    return () => { active = false }
  }, [user])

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
      onNotify?.({ type: 'success', title: 'Profile Saved', message: 'Updated in Supabase profiles.' })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Save Failed', message: err.message })
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <CampusConnectExactLogin
        user={user}
        onBack={onBack}
        onNotify={onNotify}
      />
    )
  }

  const avgAttendance = courses.length
    ? (courses.reduce((s, c) => s + Number(c.attendance_pct), 0) / courses.length).toFixed(1)
    : '0.0'
  const latestCgpa = results.length ? Number(results[results.length - 1].cgpa).toFixed(2) : '—'
  const pendingFee = fees
    .filter((f) => f.status !== 'Paid')
    .reduce((s, f) => s + Number(f.amount), 0)

  return (
    <div className="portal-shell">
      <div className="portal-topbar">
        <div className="portal-topbar-inner">
          <div className="ptb-left">
            <button type="button" className="ptb-back" onClick={onBack}>
              <ArrowLeft size={16} /> Main Site
            </button>
            <span className="ptb-sep" />
            <GraduationCap size={18} />
            <strong>AUS | Campus Connect</strong>
          </div>
          <div className="ptb-right">
            <span className="ptb-user">{profile.full_name || user.email} {profile.roll_or_app_no ? `(${profile.roll_or_app_no})` : ''}</span>
            <button
              type="button"
              className="btn-outline btn-sm"
              onClick={async () => {
                await supabase.auth.signOut()
                onNotify?.({ type: 'info', title: 'Signed Out', message: 'Signed out of Campus Connect.' })
              }}
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="portal-body-shell">
        <div className="portal-nav-strip">
          {[
            { key: 'dashboard', label: 'Attendance & Courses', icon: BookOpen },
            { key: 'results', label: 'Semester Results', icon: Award },
            { key: 'fees', label: 'Fee Ledger', icon: CreditCard },
            { key: 'circulars', label: 'Circulars', icon: Bell },
            { key: 'requests', label: 'Applications & Visits', icon: FileCheck2 },
            { key: 'profile', label: 'Profile', icon: User },
          ].map(({ key, label, icon: Icon }) => (
            <button key={key} type="button" className={tab === key ? 'is-active' : ''} onClick={() => setTab(key)}>
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        <div className="portal-kpi-row">
          <div className="portal-kpi"><span>Overall Attendance</span><strong>{avgAttendance}%</strong><small>Semester V Active</small></div>
          <div className="portal-kpi"><span>Current CGPA</span><strong>{latestCgpa}</strong><small>{results.length} Semesters Cleared</small></div>
          <div className="portal-kpi"><span>Pending Dues</span><strong>₹{pendingFee.toLocaleString()}</strong><small>{pendingFee === 0 ? 'All Clear' : 'Upcoming Exam Fee'}</small></div>
          <div className="portal-kpi"><span>Active Circulars</span><strong>{circulars.length}</strong><small>Synced from Supabase</small></div>
        </div>

        {tab === 'dashboard' && (
          <div className="table-card">
            <div className="table-card-head"><BookOpen size={17} /><h3>Registered Courses &amp; Live Attendance</h3></div>
            <div className="table-scroll">
              <table className="au-table">
                <thead>
                  <tr><th>Code</th><th>Course Title</th><th>Faculty</th><th>Credits</th><th>Attendance</th></tr>
                </thead>
                <tbody>
                  {courses.map((c) => (
                    <tr key={c.id}>
                      <td className="mono-cell">{c.course_code}</td>
                      <td><strong>{c.course_name}</strong></td>
                      <td>{c.faculty_name}</td>
                      <td>{c.credits}</td>
                      <td>
                        <div className="att-cell">
                          <div className="att-bar"><span style={{ width: `${Math.min(100, Number(c.attendance_pct))}%` }} /></div>
                          <strong>{Number(c.attendance_pct).toFixed(1)}%</strong>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'results' && (
          <div className="table-card">
            <div className="table-card-head"><Award size={17} /><h3>Semester Examination Results</h3></div>
            <div className="table-scroll">
              <table className="au-table">
                <thead><tr><th>Semester</th><th>SGPA</th><th>Cumulative CGPA</th><th>Credits Earned</th><th>Status</th></tr></thead>
                <tbody>
                  {results.map((r) => (
                    <tr key={r.id}>
                      <td><strong>{r.semester}</strong></td>
                      <td>{Number(r.sgpa).toFixed(2)}</td>
                      <td><strong>{Number(r.cgpa).toFixed(2)}</strong></td>
                      <td>{r.credits_earned}</td>
                      <td><span className="status-pill is-green">{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'fees' && (
          <div className="table-card">
            <div className="table-card-head"><CreditCard size={17} /><h3>Fee Receipts &amp; Pending Ledger</h3></div>
            <div className="table-scroll">
              <table className="au-table">
                <thead><tr><th>Receipt No</th><th>Fee Head</th><th>Amount</th><th>Due Date</th><th>Status</th></tr></thead>
                <tbody>
                  {fees.map((f) => (
                    <tr key={f.id}>
                      <td className="mono-cell">{f.receipt_no}</td>
                      <td><strong>{f.fee_head}</strong></td>
                      <td>₹{Number(f.amount).toLocaleString()}</td>
                      <td>{f.due_date}</td>
                      <td><span className={`status-pill ${f.status === 'Paid' ? 'is-green' : ''}`}>{f.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'circulars' && (
          <div className="cards-grid-2">
            {circulars.map((cir) => (
              <article key={cir.id} className="info-card">
                <div className="ev-meta">
                  <span className="ev-badge">{cir.category}</span>
                  <span className="mono-code">{cir.ref_no}</span>
                </div>
                <h3>{cir.title}</h3>
                <p className="info-desc">{cir.summary}</p>
                <small className="accred-valid">{cir.department} · {cir.published_date}</small>
              </article>
            ))}
          </div>
        )}

        {tab === 'requests' && (
          <div className="cards-grid-2">
            <div className="table-card">
              <div className="table-card-head"><FileCheck2 size={17} /><h3>My Admission Applications ({myApps.length})</h3></div>
              <div className="portal-card-pad">
                {myApps.length ? myApps.map((a) => (
                  <div key={a.application_no} className="portal-row">
                    <div><strong>{a.program_name}</strong><small>{a.application_no}</small></div>
                    <span className="status-pill">{a.status}</span>
                  </div>
                )) : (
                  <p className="empty-sm">No applications yet. <button type="button" className="btn-link-gold" onClick={() => onNavigate('admissions', 'apply')}>Apply now</button></p>
                )}
              </div>
            </div>
            <div className="table-card">
              <div className="table-card-head"><Calendar size={17} /><h3>My Campus Visits ({myVisits.length})</h3></div>
              <div className="portal-card-pad">
                {myVisits.length ? myVisits.map((v) => (
                  <div key={v.booking_ref} className="portal-row">
                    <div><strong>{v.booking_ref}</strong><small>{v.visit_date} at {v.visit_time}</small></div>
                    <span className="status-pill">{v.status}</span>
                  </div>
                )) : (
                  <p className="empty-sm">No visits booked yet. <button type="button" className="btn-link-gold" onClick={() => onNavigate('facilities', 'visit')}>Schedule a visit</button></p>
                )}
              </div>
            </div>
          </div>
        )}

        {tab === 'profile' && (
          <div className="tricolor-card">
            <div className="tricolor-bar"><span className="tc-navy" /><span className="tc-orange" /><span className="tc-gold" /></div>
            <div className="tricolor-card-body">
              <form className="au-form" onSubmit={handleSaveProfile}>
                <div className="form-grid">
                  <div className="form-field"><label htmlFor="cc-fn">Full Name</label><input id="cc-fn" type="text" value={profile.full_name || ''} onChange={(e) => setProfile({ ...profile, full_name: e.target.value })} /></div>
                  <div className="form-field"><label htmlFor="cc-roll">Roll No / Employee ID</label><input id="cc-roll" type="text" value={profile.roll_or_app_no || ''} onChange={(e) => setProfile({ ...profile, roll_or_app_no: e.target.value })} /></div>
                  <div className="form-field"><label htmlFor="cc-dept">Department</label><input id="cc-dept" type="text" value={profile.department || ''} onChange={(e) => setProfile({ ...profile, department: e.target.value })} /></div>
                  <div className="form-field"><label htmlFor="cc-ph">Phone</label><input id="cc-ph" type="tel" value={profile.phone || ''} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></div>
                  <div className="form-field"><label htmlFor="cc-dob">Date of Birth</label><input id="cc-dob" type="date" value={profile.date_of_birth || ''} onChange={(e) => setProfile({ ...profile, date_of_birth: e.target.value })} /></div>
                  <div className="form-field"><label htmlFor="cc-city">City</label><input id="cc-city" type="text" value={profile.city || ''} onChange={(e) => setProfile({ ...profile, city: e.target.value })} /></div>
                  <div className="form-field form-span-2"><label htmlFor="cc-bio">Bio / Notes</label><textarea id="cc-bio" rows={3} value={profile.bio || ''} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} /></div>
                </div>
                <div className="form-actions"><span /><button type="submit" className="btn-navy" disabled={loading}>{loading ? 'Saving…' : 'Save Profile'}</button></div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* =====================================================================
   2. AUS | DIGITAL SERVICES PORTAL
   ===================================================================== */
export function DigitalServicesSite({ user, onBack, onNotify }) {
  const [selectedService, setSelectedService] = useState('Wi-Fi / Portal Access')
  const [tickets, setTickets] = useState([])
  const [submitting, setSubmitting] = useState(false)
  const [savedRef, setSavedRef] = useState('')
  const [form, setForm] = useState({
    requester_name: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    roll_or_emp_id: user?.user_metadata?.roll_or_app_no || '',
    priority: 'Normal',
    details: '',
  })

  useEffect(() => {
    if (!user) return
    let active = true
    supabase
      .from('digital_service_requests')
      .select('request_ref, service_type, priority, status, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (active) setTickets(data || [])
      })
    return () => { active = false }
  }, [user])

  const submitTicket = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const ref = makeRef('DS')
      const { error } = await supabase.from('digital_service_requests').insert({
        request_ref: ref,
        user_id: user?.id || null,
        portal_type: 'Digital Services',
        service_type: selectedService,
        requester_name: form.requester_name.trim(),
        email: form.email.trim(),
        roll_or_emp_id: form.roll_or_emp_id.trim() || null,
        priority: form.priority,
        details: form.details.trim(),
      })
      if (error) throw error
      setSavedRef(ref)
      if (user) {
        setTickets((prev) => [
          { request_ref: ref, service_type: selectedService, priority: form.priority, status: 'Submitted' },
          ...prev,
        ])
      }
      setForm((p) => ({ ...p, details: '' }))
      onNotify?.({ type: 'success', title: 'Ticket Submitted', message: `Ref ${ref} saved to Supabase.` })
    } catch (err) {
      onNotify?.({ type: 'error', title: 'Error', message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="portal-shell">
      <div className="portal-topbar is-blue">
        <div className="portal-topbar-inner">
          <div className="ptb-left">
            <button type="button" className="ptb-back" onClick={onBack}>
              <ArrowLeft size={16} /> Main Site
            </button>
            <span className="ptb-sep" />
            <MonitorCog size={18} />
            <strong>AUS | Digital Services</strong>
          </div>
          <div className="ptb-right">
            <a href="https://digitalservices.adityauniversity.in/" target="_blank" rel="noreferrer" className="ptb-ext">
              Official Site <ExternalLink size={13} />
            </a>
            {user && (
              <button
                type="button"
                className="btn-outline btn-sm"
                onClick={async () => {
                  await supabase.auth.signOut()
                  onNotify?.({ type: 'info', title: 'Signed Out', message: 'Signed out of Digital Services.' })
                }}
              >
                <LogOut size={14} /> Logout
              </button>
            )}
          </div>
        </div>
      </div>

      {!user && (
        <FullPortalAuthCard
          portalTag="AUS | Digital Services"
          portalTitle="Digital Services"
          portalDesc="Self-service portal for campus Wi-Fi, Knimbus E-Library, Digital ID cards, bonafide certificates, transcripts, and IT support."
          accentClass="is-digital"
          defaultRole="student"
          user={user}
          onBack={onBack}
          onNotify={onNotify}
        />
      )}

      <div className="portal-body-shell">
        <div className="page-heading">
          <h1>Service Catalog</h1>
          <span className="heading-accent-line" />
          <p className="page-heading-sub">Select any service below to raise a ticket directly into Supabase <code>digital_service_requests</code>.</p>
        </div>

        <div className="ds-catalog-grid">
          {DIGITAL_SERVICES_CATALOG.map(({ key, icon: Icon, desc }) => (
            <button
              key={key}
              type="button"
              className={`ds-service-card ${selectedService === key ? 'is-selected' : ''}`}
              onClick={() => {
                setSelectedService(key)
                setSavedRef('')
              }}
            >
              <Icon size={20} />
              <strong>{key}</strong>
              <span>{desc}</span>
            </button>
          ))}
        </div>

        <div className="cards-grid-2 ds-lower-grid">
          <div className="tricolor-card">
            <div className="tricolor-bar"><span className="tc-navy" /><span className="tc-orange" /><span className="tc-gold" /></div>
            <div className="tricolor-card-body">
              <h3 className="ds-form-title">Raise Request: {selectedService}</h3>
              {savedRef && (
                <div className="inline-saved-note" style={{ marginBottom: 14 }}>
                  <CheckCircle2 size={16} /> Ticket saved in Supabase: <strong>{savedRef}</strong>
                </div>
              )}
              <form className="au-form" onSubmit={submitTicket}>
                <div className="form-grid">
                  <div className="form-field"><label htmlFor="dss-n">Full Name *</label><input id="dss-n" type="text" required value={form.requester_name} onChange={(e) => setForm({ ...form, requester_name: e.target.value })} /></div>
                  <div className="form-field"><label htmlFor="dss-e">Email *</label><input id="dss-e" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
                  <div className="form-field"><label htmlFor="dss-r">Roll No / Employee ID</label><input id="dss-r" type="text" value={form.roll_or_emp_id} onChange={(e) => setForm({ ...form, roll_or_emp_id: e.target.value })} /></div>
                  <div className="form-field">
                    <label htmlFor="dss-p">Priority</label>
                    <select id="dss-p" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                      {['Low', 'Normal', 'High', 'Urgent'].map((pr) => <option key={pr} value={pr}>{pr}</option>)}
                    </select>
                  </div>
                  <div className="form-field form-span-2"><label htmlFor="dss-d">Details *</label><textarea id="dss-d" rows={3} required placeholder="Describe your request..." value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} /></div>
                </div>
                <div className="form-actions"><span /><button type="submit" className="btn-navy" disabled={submitting}>{submitting ? 'Submitting…' : 'Submit Ticket'}</button></div>
              </form>
            </div>
          </div>

          <div className="table-card">
            <div className="table-card-head"><FileCheck2 size={17} /><h3>{user ? `My Service Tickets (${tickets.length})` : 'Sign in above to track your tickets'}</h3></div>
            <div className="portal-card-pad">
              {user && tickets.length ? tickets.map((t) => (
                <div key={t.request_ref} className="portal-row">
                  <div><strong>{t.service_type}</strong><small>{t.request_ref} · {t.priority}</small></div>
                  <span className="status-pill">{t.status}</span>
                </div>
              )) : (
                <p className="empty-sm">{user ? 'No tickets raised under this account yet.' : 'You can still submit a ticket using the form on the left, or sign in with 24A91A0501 to view your ticket history.'}</p>
              )}
              <div className="ds-ext-links">
                <a href="https://adityauniversity.knimbus.com/portal/v2/default/landingPage" target="_blank" rel="noreferrer">Knimbus E-Library <ExternalLink size={12} /></a>
                <a href="https://apply.adityauniversity.in/" target="_blank" rel="noreferrer">Admissions Portal <ExternalLink size={12} /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* =====================================================================
   3. APPLICANT PORTAL SITE
   ===================================================================== */
export function ApplicantPortalSite({ user, onBack, onNotify, onNavigate, onOpenApply }) {
  const [data, setData] = useState({ apps: [], visits: [], scholarships: [], callbacks: [] })

  useEffect(() => {
    if (!user) return
    let active = true
    Promise.all([
      supabase.from('admission_applications').select('application_no, program_name, status, created_at').eq('user_id', user.id).order('created_at', { ascending: false }),
      supabase.from('campus_visit_bookings').select('booking_ref, visit_date, visit_time, status').eq('user_id', user.id).order('created_at', { ascending: false }),
      supabase.from('scholarship_checks').select('program_level, estimated_tier, estimated_waiver_pct, created_at').eq('user_id', user.id).order('created_at', { ascending: false }),
      supabase.from('callback_requests').select('program_interest, callback_date, preferred_language, status').eq('user_id', user.id).order('created_at', { ascending: false }),
    ]).then(([a, v, s, c]) => {
      if (!active) return
      setData({ apps: a.data || [], visits: v.data || [], scholarships: s.data || [], callbacks: c.data || [] })
    })
    return () => { active = false }
  }, [user])

  if (!user) {
    return (
      <FullPortalAuthCard
        portalTag="Admissions Portal"
        portalTitle="Applicant Portal"
        portalDesc="Track your submitted online admission applications, ASAT scholarship checks, campus tour bookings, and callback requests."
        accentClass="is-applicant"
        defaultRole="student"
        user={user}
        onBack={onBack}
        onNotify={onNotify}
      />
    )
  }

  return (
    <div className="portal-shell">
      <div className="portal-topbar">
        <div className="portal-topbar-inner">
          <div className="ptb-left">
            <button type="button" className="ptb-back" onClick={onBack}><ArrowLeft size={16} /> Main Site</button>
            <span className="ptb-sep" />
            <FileCheck2 size={18} />
            <strong>Applicant Portal</strong>
          </div>
          <div className="ptb-right">
            <span className="ptb-user">{user.email}</span>
            <button type="button" className="btn-gold btn-sm" onClick={onOpenApply}>New Application</button>
            <button type="button" className="btn-outline btn-sm" onClick={async () => { await supabase.auth.signOut() }}><LogOut size={14} /> Logout</button>
          </div>
        </div>
      </div>

      <div className="portal-body-shell">
        <div className="cards-grid-2">
          <div className="table-card">
            <div className="table-card-head"><FileCheck2 size={17} /><h3>Applications ({data.apps.length})</h3></div>
            <div className="portal-card-pad">
              {data.apps.length ? data.apps.map((a) => (
                <div key={a.application_no} className="portal-row">
                  <div><strong>{a.program_name}</strong><small>{a.application_no}</small></div>
                  <span className="status-pill">{a.status}</span>
                </div>
              )) : <p className="empty-sm">No applications linked yet.</p>}
            </div>
          </div>
          <div className="table-card">
            <div className="table-card-head"><Calendar size={17} /><h3>Campus Visits ({data.visits.length})</h3></div>
            <div className="portal-card-pad">
              {data.visits.length ? data.visits.map((v) => (
                <div key={v.booking_ref} className="portal-row">
                  <div><strong>{v.booking_ref}</strong><small>{v.visit_date} · {v.visit_time}</small></div>
                  <span className="status-pill">{v.status}</span>
                </div>
              )) : <p className="empty-sm">No visits booked. <button type="button" className="btn-link-gold" onClick={() => onNavigate('facilities', 'visit')}>Book a tour</button></p>}
            </div>
          </div>
          <div className="table-card">
            <div className="table-card-head"><Sparkles size={17} /><h3>Scholarship Checks ({data.scholarships.length})</h3></div>
            <div className="portal-card-pad">
              {data.scholarships.length ? data.scholarships.map((s, i) => (
                <div key={i} className="portal-row">
                  <div><strong>{s.estimated_tier}</strong><small>{s.program_level}</small></div>
                  <span className="status-pill is-green">{s.estimated_waiver_pct}%</span>
                </div>
              )) : <p className="empty-sm">No checks saved. <button type="button" className="btn-link-gold" onClick={() => onNavigate('admissions', 'scholarship')}>Check eligibility</button></p>}
            </div>
          </div>
          <div className="table-card">
            <div className="table-card-head"><Bell size={17} /><h3>Callback Requests ({data.callbacks.length})</h3></div>
            <div className="portal-card-pad">
              {data.callbacks.length ? data.callbacks.map((c, i) => (
                <div key={i} className="portal-row">
                  <div><strong>{c.program_interest || 'General'}</strong><small>{c.preferred_language} · {c.callback_date || 'Any date'}</small></div>
                  <span className="status-pill">{c.status}</span>
                </div>
              )) : <p className="empty-sm">No callback requests yet.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
