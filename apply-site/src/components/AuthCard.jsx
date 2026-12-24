import { useState } from 'react'
import { CheckCircle2, AlertCircle, Loader2, X, MailCheck, ShieldCheck } from 'lucide-react'
import { CaptchaCanvas } from './CaptchaCanvas'
import { createCaptchaCode } from '../lib/captcha'
import { supabase, generateApplicationNo, generateOtpCode } from '../lib/supabase'

const COUNTRY_CODES = [
  { code: '+91', label: '+91', maxLen: 10 },
  { code: '+1', label: '+1', maxLen: 10 },
  { code: '+44', label: '+44', maxLen: 10 },
  { code: '+971', label: '+971', maxLen: 9 },
  { code: '+61', label: '+61', maxLen: 9 },
  { code: '+65', label: '+65', maxLen: 8 },
  { code: '+977', label: '+977', maxLen: 10 },
  { code: '+880', label: '+880', maxLen: 10 },
]

export function AuthCard({
  states,
  cities,
  programs,
  specializations,
  selectedProgramPreset,
  onAuthSuccess,
}) {
  const [activeTab, setActiveTab] = useState('register')

  // Register state
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [countryCode, setCountryCode] = useState('+91')
  const [mobile, setMobile] = useState('')
  const [otpInput, setOtpInput] = useState('')
  const [otpSentCode, setOtpSentCode] = useState('')
  const [otpSending, setOtpSending] = useState(false)
  const [otpVerified, setOtpVerified] = useState(false)
  const [stateId, setStateId] = useState('')
  const [cityId, setCityId] = useState('')
  const [programId, setProgramId] = useState(() => (selectedProgramPreset ? String(selectedProgramPreset) : ''))
  const [specializationId, setSpecializationId] = useState('')
  const [captchaCode, setCaptchaCode] = useState(() => createCaptchaCode(6))
  const [captchaInput, setCaptchaInput] = useState('')
  const [consentAgreed, setConsentAgreed] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // Login state
  const [loginIdentifier, setLoginIdentifier] = useState('')
  const [loginMobile, setLoginMobile] = useState('')
  const [loginOtp, setLoginOtp] = useState('')
  const [loginOtpSentCode, setLoginOtpSentCode] = useState('')
  const [loginSending, setLoginSending] = useState(false)
  const [loginLoading, setLoginLoading] = useState(false)

  // Feedback & Resend modal
  const [feedback, setFeedback] = useState(null) // { type: 'error' | 'success' | 'info', text: string }
  const [showResendModal, setShowResendModal] = useState(false)
  const [resendEmail, setResendEmail] = useState('')
  const [resendLoading, setResendLoading] = useState(false)
  const [resendMsg, setResendMsg] = useState(null)

  const filteredCities = cities.filter((c) => String(c.state_id) === String(stateId))
  const filteredSpecs = specializations.filter((s) => String(s.program_id) === String(programId))

  const refreshCaptcha = () => {
    setCaptchaCode(createCaptchaCode(6))
    setCaptchaInput('')
  }

  const handleStateChange = (val) => {
    setStateId(val)
    setCityId('')
  }

  const handleProgramChange = (val) => {
    setProgramId(val)
    setSpecializationId('')
  }

  const handleMobileChange = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 12)
    setMobile(digits)
    if (otpVerified) {
      setOtpVerified(false)
      setOtpSentCode('')
      setOtpInput('')
    }
  }

  const handleSendOtp = async () => {
    setFeedback(null)
    if (mobile.length < 8) {
      setFeedback({ type: 'error', text: 'Enter a valid mobile number before requesting OTP.' })
      return
    }
    if (!supabase) {
      setFeedback({ type: 'error', text: 'Database connection is not configured.' })
      return
    }

    setOtpSending(true)
    try {
      const code = generateOtpCode()
      const { error } = await supabase.from('apply_otp_verifications').insert({
        country_code: countryCode,
        mobile_number: mobile,
        email: email.trim() || null,
        otp_code: code,
        purpose: 'registration',
      })
      if (error) throw error

      setOtpSentCode(code)
      setOtpVerified(false)
      setFeedback({
        type: 'info',
        text: `OTP generated and logged in DB: ${code} (Demo SMS preview)`,
      })
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Could not send OTP.' })
    } finally {
      setOtpSending(false)
    }
  }

  const handleVerifyOtp = async () => {
    setFeedback(null)
    if (!otpInput.trim()) {
      setFeedback({ type: 'error', text: 'Enter the 6-digit OTP to verify.' })
      return
    }
    if (!supabase) return

    try {
      const { data, error } = await supabase.rpc('apply_verify_mobile_otp', {
        p_mobile: mobile,
        p_otp: otpInput.trim(),
        p_purpose: 'registration',
      })
      if (error) throw error
      if (data === true) {
        setOtpVerified(true)
        setFeedback({ type: 'success', text: 'Mobile OTP verified successfully!' })
      } else {
        setFeedback({ type: 'error', text: 'Invalid or expired OTP. Please try again.' })
      }
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'OTP verification failed.' })
    }
  }

  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    setFeedback(null)

    const cleanName = fullName.trim().toUpperCase()
    const cleanEmail = email.trim().toLowerCase()

    if (!cleanName || cleanName.length < 3) {
      setFeedback({ type: 'error', text: 'Please enter your full name in block letters.' })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' })
      return
    }
    if (mobile.length < 8) {
      setFeedback({ type: 'error', text: 'Please enter a valid mobile number.' })
      return
    }
    if (!stateId || !cityId) {
      setFeedback({ type: 'error', text: 'Please select both State and City.' })
      return
    }
    if (!programId || !specializationId) {
      setFeedback({ type: 'error', text: 'Please select both Program and Specialization.' })
      return
    }
    if (captchaInput.trim().toLowerCase() !== captchaCode.toLowerCase()) {
      setFeedback({ type: 'error', text: 'Captcha does not match. Please try again.' })
      refreshCaptcha()
      return
    }
    if (!consentAgreed) {
      setFeedback({ type: 'error', text: 'Please agree to receive information by signing up.' })
      return
    }
    if (!supabase) {
      setFeedback({ type: 'error', text: 'Database is not configured. Check .env settings.' })
      return
    }

    setSubmitting(true)
    try {
      // If user typed OTP without clicking Verify, verify automatically now
      let isOtpVerified = otpVerified
      if (!isOtpVerified && otpInput.trim().length === 6) {
        const { data: verified } = await supabase.rpc('apply_verify_mobile_otp', {
          p_mobile: mobile,
          p_otp: otpInput.trim(),
          p_purpose: 'registration',
        })
        if (verified === true) isOtpVerified = true
      }

      const selectedState = states.find((s) => String(s.id) === String(stateId))
      const selectedCity = cities.find((c) => String(c.id) === String(cityId))
      const selectedProgram = programs.find((p) => String(p.id) === String(programId))
      const selectedSpec = specializations.find((sp) => String(sp.id) === String(specializationId))
      const applicationNo = generateApplicationNo()

      const { data: reg, error: regError } = await supabase
        .from('apply_registrations')
        .insert({
          application_no: applicationNo,
          full_name: cleanName,
          email: cleanEmail,
          country_code: countryCode,
          mobile_number: mobile,
          otp_verified: isOtpVerified,
          state_id: Number(stateId),
          state_name: selectedState?.name || null,
          city_id: Number(cityId),
          city_name: selectedCity?.name || null,
          program_id: Number(programId),
          program_name: selectedProgram?.name || null,
          specialization_id: Number(specializationId),
          specialization_name: selectedSpec?.name || null,
          captcha_verified: true,
          consent_agreed: true,
          status: 'Registered',
        })
        .select()
        .single()

      if (regError) throw regError

      // Initialize linked full application draft
      const parts = cleanName.split(/\s+/)
      const firstName = parts[0] || ''
      const lastName = parts.length > 1 ? parts[parts.length - 1] : ''
      const middleName = parts.length > 2 ? parts.slice(1, -1).join(' ') : ''

      const { data: appDraft, error: appError } = await supabase
        .from('apply_applications')
        .insert({
          registration_id: reg.id,
          application_no: reg.application_no,
          first_name: firstName,
          middle_name: middleName,
          last_name: lastName,
          correspondence_state: selectedState?.name || '',
          correspondence_city: selectedCity?.name || '',
          current_step: 1,
          completion_percent: 20,
          status: 'Draft',
        })
        .select()
        .single()

      if (appError) throw appError

      setFeedback({
        type: 'success',
        text: `Registered! Application ID: ${reg.application_no}`,
      })
      refreshCaptcha()
      onAuthSuccess(reg, appDraft)
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Registration failed. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  const handleSendLoginOtp = async () => {
    setFeedback(null)
    if (!loginIdentifier.trim()) {
      setFeedback({ type: 'error', text: 'Enter your registered Email or Application ID first.' })
      return
    }
    if (!supabase) return
    setLoginSending(true)
    try {
      const id = loginIdentifier.trim()
      const query = id.toUpperCase().startsWith('AU2026-')
        ? supabase.from('apply_registrations').select('*').eq('application_no', id.toUpperCase()).limit(1)
        : supabase.from('apply_registrations').select('*').ilike('email', id.toLowerCase()).order('created_at', { ascending: false }).limit(1)

      const { data: rows, error } = await query
      if (error) throw error
      if (!rows || rows.length === 0) {
        setFeedback({ type: 'error', text: 'No registration found with that Email or Application ID.' })
        return
      }

      const found = rows[0]
      const code = generateOtpCode()
      const { error: otpErr } = await supabase.from('apply_otp_verifications').insert({
        country_code: found.country_code,
        mobile_number: found.mobile_number,
        email: found.email,
        otp_code: code,
        purpose: 'login',
      })
      if (otpErr) throw otpErr

      setLoginMobile(found.mobile_number)
      setLoginOtpSentCode(code)
      setFeedback({
        type: 'info',
        text: `Login OTP for ${found.country_code} ****${found.mobile_number.slice(-4)}: ${code}`,
      })
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Failed to send login OTP.' })
    } finally {
      setLoginSending(false)
    }
  }

  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    setFeedback(null)
    if (!loginIdentifier.trim()) {
      setFeedback({ type: 'error', text: 'Please enter your registered Email or Application ID.' })
      return
    }
    if (!supabase) return

    setLoginLoading(true)
    try {
      const id = loginIdentifier.trim()
      const query = id.toUpperCase().startsWith('AU2026-')
        ? supabase.from('apply_registrations').select('*').eq('application_no', id.toUpperCase()).limit(1)
        : supabase.from('apply_registrations').select('*').ilike('email', id.toLowerCase()).order('created_at', { ascending: false }).limit(1)

      const { data: rows, error } = await query
      if (error) throw error
      if (!rows || rows.length === 0) {
        setFeedback({ type: 'error', text: 'Account not found. Please register first.' })
        return
      }

      const reg = rows[0]

      // If OTP was sent, validate it via RPC; otherwise allow quick mobile number check
      if (loginOtpSentCode) {
        const { data: ok, error: rpcErr } = await supabase.rpc('apply_verify_mobile_otp', {
          p_mobile: loginMobile || reg.mobile_number,
          p_otp: loginOtp.trim(),
          p_purpose: 'login',
        })
        if (rpcErr) throw rpcErr
        if (!ok) {
          setFeedback({ type: 'error', text: 'Invalid or expired OTP.' })
          return
        }
      } else if (loginMobile && loginMobile.replace(/\D/g, '') !== reg.mobile_number) {
        setFeedback({ type: 'error', text: 'Mobile number does not match this registration.' })
        return
      }

      await supabase
        .from('apply_registrations')
        .update({ last_login_at: new Date().toISOString() })
        .eq('id', reg.id)

      const { data: appRow } = await supabase
        .from('apply_applications')
        .select('*')
        .eq('registration_id', reg.id)
        .maybeSingle()

      setFeedback({ type: 'success', text: `Welcome back, ${reg.full_name}!` })
      onAuthSuccess(reg, appRow)
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Login failed.' })
    } finally {
      setLoginLoading(false)
    }
  }

  const handleResendVerification = async (e) => {
    e.preventDefault()
    setResendMsg(null)
    const clean = resendEmail.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setResendMsg({ type: 'error', text: 'Please enter a valid email address.' })
      return
    }
    if (!supabase) return

    setResendLoading(true)
    try {
      const { data: reg } = await supabase
        .from('apply_registrations')
        .select('id, application_no')
        .ilike('email', clean)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()

      await supabase.from('apply_verification_email_logs').insert({
        email: clean,
        registration_id: reg?.id || null,
        status: reg ? 'Dispatched' : 'Recorded',
      })

      setResendMsg({
        type: 'success',
        text: reg
          ? `Verification link request logged for ${clean} (${reg.application_no}). Please check your inbox.`
          : `Request recorded for ${clean}. If registered, a verification email will be sent.`,
      })
    } catch (err) {
      setResendMsg({ type: 'error', text: err.message || 'Unable to resend verification email.' })
    } finally {
      setResendLoading(false)
    }
  }

  return (
    <>
      <div className="auth-card" id="apply-form">
        {/* Tabs */}
        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'register'}
            className={`auth-tab ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('register')
              setFeedback(null)
            }}
          >
            <span>Register</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'login'}
            className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('login')
              setFeedback(null)
            }}
          >
            <span>Login</span>
          </button>
        </div>

        {feedback && (
          <div className={`auth-feedback ${feedback.type}`} role="alert">
            {feedback.type === 'success' ? (
              <CheckCircle2 size={14} />
            ) : feedback.type === 'info' ? (
              <ShieldCheck size={14} />
            ) : (
              <AlertCircle size={14} />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {activeTab === 'register' ? (
          <form className="auth-form" onSubmit={handleRegisterSubmit} noValidate>
            <input
              type="text"
              className="au-input uppercase-input"
              placeholder="Enter Name In Block Letters *"
              value={fullName}
              onChange={(e) => setFullName(e.target.value.toUpperCase())}
              autoComplete="name"
              required
            />

            <input
              type="email"
              className="au-input"
              placeholder="Enter Email Address *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />

            <div className="au-phone-row">
              <select
                className="au-input au-country-select"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                aria-label="Country Code"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
              <input
                type="tel"
                className="au-input au-mobile-input"
                placeholder="Enter Mobile Number *"
                value={mobile}
                onChange={(e) => handleMobileChange(e.target.value)}
                inputMode="numeric"
                autoComplete="tel-national"
                required
              />
            </div>

            <div className="au-otp-row">
              <input
                type="text"
                className="au-input au-otp-input"
                placeholder="Enter OTP"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                inputMode="numeric"
                maxLength={6}
                disabled={otpVerified}
              />
              {otpVerified ? (
                <span className="otp-verified-tag">
                  <CheckCircle2 size={13} /> Verified
                </span>
              ) : otpSentCode ? (
                <button type="button" className="otp-inline-btn" onClick={handleVerifyOtp}>
                  Verify
                </button>
              ) : (
                <button
                  type="button"
                  className="otp-inline-btn"
                  onClick={handleSendOtp}
                  disabled={otpSending || mobile.length < 8}
                >
                  {otpSending ? 'Sending…' : 'Send OTP'}
                </button>
              )}
            </div>

            <div className="au-grid-2">
              <select
                className="au-input au-select"
                value={stateId}
                onChange={(e) => handleStateChange(e.target.value)}
                required
              >
                <option value="">Select State *</option>
                {states.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.name}
                  </option>
                ))}
              </select>

              <select
                className="au-input au-select"
                value={cityId}
                onChange={(e) => setCityId(e.target.value)}
                disabled={!stateId}
                required
              >
                <option value="">Select City *</option>
                {filteredCities.map((ct) => (
                  <option key={ct.id} value={ct.id}>
                    {ct.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="au-grid-2">
              <select
                className="au-input au-select"
                value={programId}
                onChange={(e) => handleProgramChange(e.target.value)}
                required
              >
                <option value="">Select Program *</option>
                {programs.map((pg) => (
                  <option key={pg.id} value={pg.id}>
                    {pg.name}
                  </option>
                ))}
              </select>

              <select
                className="au-input au-select"
                value={specializationId}
                onChange={(e) => setSpecializationId(e.target.value)}
                disabled={!programId}
                required
              >
                <option value="">Select Specialization *</option>
                {filteredSpecs.map((sp) => (
                  <option key={sp.id} value={sp.id}>
                    {sp.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="au-grid-2 captcha-row">
              <CaptchaCanvas code={captchaCode} onRefresh={refreshCaptcha} />
              <input
                type="text"
                className="au-input captcha-input"
                placeholder="Enter Captcha"
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value)}
                required
              />
            </div>

            <label className="au-checkbox-row">
              <input
                type="checkbox"
                checked={consentAgreed}
                onChange={(e) => setConsentAgreed(e.target.checked)}
                required
              />
              <span>I agree to receive information by signing up on Aditya University. *</span>
            </label>

            <button type="submit" className="au-submit-btn" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 size={16} className="spin" /> SUBMITTING...
                </>
              ) : (
                'APPLY NOW'
              )}
            </button>

            <div className="auth-links">
              <button
                type="button"
                className="auth-text-link"
                onClick={() => {
                  setActiveTab('login')
                  setFeedback(null)
                }}
              >
                Already have an Account? Login
              </button>
              <button
                type="button"
                className="auth-text-link"
                onClick={() => {
                  setResendEmail(email)
                  setResendMsg(null)
                  setShowResendModal(true)
                }}
              >
                Resend Verification Email
              </button>
            </div>
          </form>
        ) : (
          <form className="auth-form auth-login-form" onSubmit={handleLoginSubmit} noValidate>
            <input
              type="text"
              className="au-input"
              placeholder="Registered Email or Application ID (AU2026-...) *"
              value={loginIdentifier}
              onChange={(e) => setLoginIdentifier(e.target.value)}
              required
            />

            <input
              type="tel"
              className="au-input"
              placeholder="Registered Mobile Number (optional if using OTP)"
              value={loginMobile}
              onChange={(e) => setLoginMobile(e.target.value.replace(/\D/g, '').slice(0, 12))}
              inputMode="numeric"
            />

            <div className="au-otp-row">
              <input
                type="text"
                className="au-input au-otp-input"
                placeholder="Enter Login OTP"
                value={loginOtp}
                onChange={(e) => setLoginOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                inputMode="numeric"
                maxLength={6}
              />
              <button
                type="button"
                className="otp-inline-btn"
                onClick={handleSendLoginOtp}
                disabled={loginSending}
              >
                {loginSending ? 'Sending…' : 'Send OTP'}
              </button>
            </div>

            <button type="submit" className="au-submit-btn" disabled={loginLoading}>
              {loginLoading ? (
                <>
                  <Loader2 size={16} className="spin" /> SIGNING IN...
                </>
              ) : (
                'LOGIN TO PORTAL'
              )}
            </button>

            <div className="auth-links">
              <button
                type="button"
                className="auth-text-link"
                onClick={() => {
                  setActiveTab('register')
                  setFeedback(null)
                }}
              >
                New Applicant? Register Now
              </button>
              <button
                type="button"
                className="auth-text-link"
                onClick={() => {
                  setResendEmail(loginIdentifier.includes('@') ? loginIdentifier : '')
                  setResendMsg(null)
                  setShowResendModal(true)
                }}
              >
                Resend Verification Email
              </button>
            </div>
          </form>
        )}
      </div>

      {showResendModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="resend-title">
          <div className="modal-card">
            <button
              type="button"
              className="modal-close"
              onClick={() => setShowResendModal(false)}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
            <div className="modal-icon-badge">
              <MailCheck size={22} />
            </div>
            <h3 id="resend-title">Resend Verification Email</h3>
            <p className="modal-desc">
              Enter your registered email address and we will log and dispatch a fresh verification link.
            </p>
            <form onSubmit={handleResendVerification} className="modal-form">
              <input
                type="email"
                className="au-input"
                placeholder="Enter Registered Email Address *"
                value={resendEmail}
                onChange={(e) => setResendEmail(e.target.value)}
                required
              />
              {resendMsg && (
                <div className={`auth-feedback ${resendMsg.type}`}>
                  <span>{resendMsg.text}</span>
                </div>
              )}
              <button type="submit" className="au-submit-btn" disabled={resendLoading}>
                {resendLoading ? 'SENDING...' : 'SEND VERIFICATION EMAIL'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
