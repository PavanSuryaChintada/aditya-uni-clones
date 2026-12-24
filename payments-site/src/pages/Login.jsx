import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const CURRENT_YEAR = new Date().getFullYear()

const Login = () => {
  const [rollNo, setRollNo] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title = 'Login | Aditya University'
  }, [])

  const validate = () => {
    const next = {}
    if (!rollNo.trim()) next.roll_no = 'Please Enter Your User Id'
    if (!password) next.password = 'Please Enter Your Password'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!validate()) return

    setLoading(true)
    try {
      // Log sign-in attempt metadata to Supabase (never store plaintext passwords)
      await supabase.from('payments_login_attempts').insert({
        user_id_input: rollNo.trim(),
        remember_me: rememberMe,
        status: 'pending_auth_backend',
      })
      setError('Invalid login credentials. Please try again.')
    } catch {
      setError('Invalid login credentials. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="account-pages">
      <div className="auth-col">
        <div className="card overflow-hidden">
          <div className="card-body pt-0">
            <h3 className="text-center mt-5 mb-2">
              <Link to="/" className="d-block auth-logo">
                <img src="/media/Aditya.png" alt="Aditya University" height="50" />
              </Link>
            </h3>

            <div className="p-3 pt-2">
              <h4 className="welcome-heading font-size-18 mb-1 text-center">Welcome Back !</h4>
              <p className="text-muted text-center mb-4">Sign in to continue to Payment Portal.</p>

              <form className="form-horizontal mt-4" onSubmit={handleSubmit} noValidate>
                {error && <div className="alert alert-danger">{error}</div>}

                <div className="mb-3">
                  <label htmlFor="username" className="form-label">
                    User Id
                  </label>
                  <input
                    id="username"
                    name="roll_no"
                    type="text"
                    className={`form-control ${errors.roll_no ? 'is-invalid' : ''}`}
                    placeholder="Enter user Id"
                    value={rollNo}
                    onChange={(e) => {
                      setRollNo(e.target.value)
                      if (errors.roll_no) setErrors((prev) => ({ ...prev, roll_no: '' }))
                    }}
                  />
                  {errors.roll_no && (
                    <div className="invalid-feedback-text">{errors.roll_no}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="userpassword" className="form-label">
                    Password
                  </label>
                  <input
                    id="userpassword"
                    name="password"
                    type="password"
                    className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (errors.password) setErrors((prev) => ({ ...prev, password: '' }))
                    }}
                  />
                  {errors.password && (
                    <div className="invalid-feedback-text">{errors.password}</div>
                  )}
                </div>

                <div className="mb-3 mt-4 row align-items-center">
                  <div className="col-6">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="customControlInline"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                      <label className="form-check-label" htmlFor="customControlInline">
                        Remember me
                      </label>
                    </div>
                  </div>
                  <div className="col-6 text-end">
                    <button
                      className="btn btn-primary w-md"
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? (
                        <span className="d-inline-flex align-items-center gap-2">
                          <span
                            className="spinner-border spinner-border-sm"
                            role="status"
                            aria-hidden="true"
                          />
                          <span>Loading...</span>
                        </span>
                      ) : (
                        'Log In'
                      )}
                    </button>
                  </div>
                </div>

                <div className="form-group mb-0">
                  <div className="col-12 mt-4">
                    <Link to="/send-otp" className="forgot-link">
                      <i className="mdi mdi-lock" aria-hidden="true" /> Forgot your password?
                    </Link>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="auth-footer">
          &copy; {CURRENT_YEAR} Reserved to Aditya University
        </div>
      </div>
    </div>
  )
}

export default Login
