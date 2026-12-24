import { useEffect, useRef, useState } from 'react'
import { supabase } from './lib/supabase'

function ConstellationCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let rafId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const count = 42
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.72,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.8 + 0.8,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Subtle translucent orbit circle top-right matching screenshot
      ctx.beginPath()
      ctx.arc(canvas.width * 0.64, canvas.height * 0.08, 175, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.035)'
      ctx.fill()

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        a.x += a.vx
        a.y += a.vy
        if (a.x < 0 || a.x > canvas.width) a.vx *= -1
        if (a.y < 0 || a.y > canvas.height * 0.8) a.vy *= -1

        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(212, 175, 55, 0.28)'
        ctx.fill()

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist < 145) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / 145) * 0.08})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="obcp-constellation" aria-hidden="true" />
}

function formatClock(date) {
  const day = String(date.getDate()).padStart(2, '0')
  const month = date.toLocaleString('en-GB', { month: 'short' })
  const year = date.getFullYear()
  let hours = date.getHours()
  const ampm = hours >= 12 ? 'pm' : 'am'
  hours = hours % 12 || 12
  const hh = String(hours).padStart(2, '0')
  const mm = String(date.getMinutes()).padStart(2, '0')
  const ss = String(date.getSeconds()).padStart(2, '0')
  return `${day} ${month} ${year} ${hh}:${mm}:${ss} ${ampm}`
}

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [emailFocused, setEmailFocused] = useState(false)
  const [passFocused, setPassFocused] = useState(false)
  const [capsLock, setCapsLock] = useState(false)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const [clock, setClock] = useState('')

  useEffect(() => {
    const update = () => setClock(formatClock(new Date()))
    update()
    const timer = setInterval(update, 1000)
    return () => clearInterval(timer)
  }, [])

  const handleKey = (e) => {
    if (e.getModifierState) {
      setCapsLock(e.getModifierState('CapsLock'))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')
    const next = {}
    if (!email.trim()) {
      next.email = 'University email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid university email address'
    }
    if (!password) {
      next.password = 'Password is required'
    }
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setLoading(true)
    try {
      // Log sign-in attempt metadata to Supabase (never store plaintext passwords)
      await supabase.from('curriculum_login_attempts').insert({
        university_email: email.trim().toLowerCase(),
        status: 'pending_auth_backend',
      })
      setServerError('Invalid credentials. Access is restricted to authorized faculty accounts.')
    } catch {
      setServerError('Unable to reach server. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="obcp-page">
      <div className="obcp-bg" />
      <div className="obcp-overlay" />
      <ConstellationCanvas />

      <div className="obcp-logo-wrap">
        <img
          src="/media/aditya-logo-gold.png"
          alt="Aditya University"
          className="obcp-logo"
        />
      </div>

      {clock && <div className="obcp-clock">{clock}</div>}

      <div className="obcp-content">
        <div className="obcp-left">
          <h1 className="obcp-heading">
            Outcome Based
            <br />
            <span className="obcp-heading-gold">Curriculum Planning</span>
            <br />
            <span className="obcp-heading-sub">&amp; Mapping Portal</span>
          </h1>
          <p className="obcp-desc">
            A unified platform for Outcome Based Curriculum Design, CO-PO Mapping,
            Syllabus Governance, and NBA Accreditation.
          </p>
        </div>

        <div className="obcp-right">
          <div className="obcp-card">
            <div className="obcp-card-topline" />
            <div className="obcp-card-glow" />

            <h2 className="obcp-card-title">Sign In</h2>
            <p className="obcp-card-sub">
              Access your academic workspace and manage curriculum activities.
            </p>

            {serverError && (
              <div className="obcp-alert obcp-alert-error" role="alert">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f87171"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flexShrink: 0 }}
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{serverError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="obcp-field">
                <label htmlFor="login-email" className="obcp-label">
                  University Email
                </label>
                <div
                  className={`obcp-input-box ${emailFocused ? 'is-focused' : ''} ${
                    errors.email ? 'is-error' : ''
                  }`}
                >
                  <svg
                    className="obcp-input-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <input
                    id="login-email"
                    type="email"
                    className="obcp-input"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }))
                    }}
                    onFocus={() => setEmailFocused(true)}
                    onBlur={() => setEmailFocused(false)}
                    autoComplete="email"
                  />
                </div>
                {errors.email && <p className="obcp-error-msg">{errors.email}</p>}
              </div>

              <div className="obcp-field">
                <label htmlFor="login-password" className="obcp-label">
                  Password
                </label>
                <div
                  className={`obcp-input-box ${passFocused ? 'is-focused' : ''} ${
                    errors.password ? 'is-error' : ''
                  }`}
                >
                  <svg
                    className="obcp-input-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    className="obcp-input"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (errors.password) setErrors((prev) => ({ ...prev, password: '' }))
                    }}
                    onKeyUp={handleKey}
                    onKeyDown={handleKey}
                    onFocus={() => setPassFocused(true)}
                    onBlur={() => setPassFocused(false)}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="obcp-eye-btn"
                    tabIndex={-1}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? (
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-2.16 3.19" />
                        <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
                {capsLock && passFocused && (
                  <div className="obcp-capslock">Caps Lock is ON</div>
                )}
                {errors.password && <p className="obcp-error-msg">{errors.password}</p>}
              </div>

              <button type="submit" id="login-submit" className="obcp-submit" disabled={loading}>
                <span className="obcp-submit-shine" aria-hidden="true" />
                <span style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 8 }}>
                  {loading ? 'Authenticating…' : (
                    <>
                      <span>Access OBCP Portal</span>
                      <span className="obcp-arrow" aria-hidden="true">
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </span>
                    </>
                  )}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
