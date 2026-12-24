import { useState } from 'react'
import { supabase } from './lib/supabase'

function EyeIcon({ visible }) {
  if (visible) {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-2.16 3.19" />
        <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    )
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function App() {
  const [employeeId, setEmployeeId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [forgotOpen, setForgotOpen] = useState(false)
  const [resetEmpId, setResetEmpId] = useState('')
  const [resetStatus, setResetStatus] = useState({ text: '', isError: false })
  const [resetLoading, setResetLoading] = useState(false)

  const handleSignIn = async (e) => {
    e.preventDefault()
    setError('')

    if (!employeeId.trim() || !password) {
      setError('Please enter both Employee ID and Password.')
      return
    }

    setLoading(true)
    try {
      // Log sign-in attempt metadata to Supabase (never store plaintext passwords)
      await supabase.from('myhub_login_attempts').insert({
        employee_id: employeeId.trim(),
        status: 'pending_auth_backend',
      })
      setError('Invalid credentials. Please verify your Employee ID and password.')
    } catch {
      setError('Unable to reach server. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  const handleForgotSubmit = async (e) => {
    e.preventDefault()
    setResetStatus({ text: '', isError: false })

    if (!resetEmpId.trim()) {
      setResetStatus({ text: 'Please enter your Employee ID.', isError: true })
      return
    }

    setResetLoading(true)
    try {
      const { error: dbErr } = await supabase.from('myhub_password_reset_requests').insert({
        employee_id: resetEmpId.trim(),
        status: 'pending_auth_backend',
      })
      if (dbErr) throw dbErr
      setResetStatus({
        text: 'Password reset request logged. Final reset requires the live IT Applications backend.',
        isError: false,
      })
      setResetEmpId('')
    } catch (err) {
      setResetStatus({
        text: err.message || 'Could not submit reset request.',
        isError: true,
      })
    } finally {
      setResetLoading(false)
    }
  }

  return (
    <div className="ds-page">
      <section className="ds-left">
        <div className="ds-left-main">
          <div className="ds-form-wrap">
            <h1 className="ds-title">Sign In</h1>

            <form className="ds-form" onSubmit={handleSignIn} noValidate>
              {error && <div className="ds-alert ds-alert-error">{error}</div>}

              <div className="ds-field">
                <input
                  type="text"
                  className="ds-input"
                  placeholder="Employee ID"
                  aria-label="Employee ID"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  autoComplete="username"
                />
              </div>

              <div className="ds-field">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="ds-input ds-input-password"
                  placeholder="Password"
                  aria-label="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="ds-eye-btn"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  <EyeIcon visible={showPassword} />
                </button>
              </div>

              <div className="ds-forgot-row">
                <button
                  type="button"
                  className="ds-forgot-btn"
                  onClick={() => {
                    setResetStatus({ text: '', isError: false })
                    setForgotOpen(true)
                  }}
                >
                  Forgot your password?
                </button>
              </div>

              <button type="submit" className="ds-submit-btn" disabled={loading}>
                {loading ? 'SIGNING IN...' : 'SIGN IN'}
              </button>
            </form>
          </div>
        </div>

        <footer className="ds-left-footer">
          <div className="ds-footer-title">Digital Services</div>
          <div className="ds-footer-dev">
            Developed by <strong>IT Applications</strong>
          </div>
        </footer>
      </section>

      <section className="ds-right">
        <div className="ds-brand-lockup">
          <img
            src="/Circle_logo_White.png"
            alt="Aditya University emblem"
            className="ds-brand-emblem"
          />
          <div className="ds-brand-text">
            <span className="ds-brand-aditya">ADITYA</span>
            <span className="ds-brand-university">UNIVERSITY</span>
          </div>
        </div>

        <h2 className="ds-welcome-title">Welcome to Digital Services</h2>
        <p className="ds-welcome-sub">Access all your academic resources in one place.</p>
      </section>

      {forgotOpen && (
        <div
          className="ds-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ds-forgot-heading"
          onClick={() => setForgotOpen(false)}
        >
          <div className="ds-modal" onClick={(e) => e.stopPropagation()}>
            <h3 id="ds-forgot-heading" className="ds-modal-title">
              Reset Password
            </h3>
            <p className="ds-modal-sub">
              Enter your Employee ID to submit a password reset request.
            </p>
            <form onSubmit={handleForgotSubmit}>
              {resetStatus.text && (
                <div
                  className={`ds-alert mb-3 ${
                    resetStatus.isError ? 'ds-alert-error' : 'ds-alert-success'
                  }`}
                  style={{ marginBottom: '0.9rem' }}
                >
                  {resetStatus.text}
                </div>
              )}
              <input
                type="text"
                className="ds-input"
                placeholder="Employee ID"
                aria-label="Employee ID for reset"
                value={resetEmpId}
                onChange={(e) => setResetEmpId(e.target.value)}
              />
              <div className="ds-modal-actions">
                <button
                  type="button"
                  className="ds-btn-cancel"
                  onClick={() => setForgotOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="ds-submit-btn" disabled={resetLoading}>
                  {resetLoading ? 'SUBMITTING...' : 'SUBMIT'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
