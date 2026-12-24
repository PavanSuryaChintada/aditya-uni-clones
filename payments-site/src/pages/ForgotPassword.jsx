import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const CURRENT_YEAR = new Date().getFullYear()

const ForgotPassword = () => {
  const [employeeId, setEmployeeId] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title = 'Reset Password | Aditya University'
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    if (!employeeId.trim()) {
      setError('Please enter your Employee Id.')
      return
    }
    if (!newPassword || newPassword !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    try {
      // Log reset request metadata only (never store plaintext passwords)
      const { error: dbErr } = await supabase.from('payments_password_reset_requests').insert({
        employee_id: employeeId.trim(),
        status: 'pending_auth_backend',
      })
      if (dbErr) throw dbErr
      setMessage('Password reset request logged. Final reset requires the live backend.')
      setNewPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(err.message || 'Could not log password reset request.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="account-pages">
      <div className="auth-col">
        <div className="card overflow-hidden">
          <div className="card-body pt-0">
            <h3 className="text-center mt-5 mb-4">
              <Link to="/" className="d-block auth-logo">
                <img src="/media/Aditya.png" alt="Aditya University" height="50" />
              </Link>
            </h3>

            <div className="p-3">
              <h4 className="text-muted font-size-18 mb-3 text-center">Reset Your Password</h4>

              <form className="form-horizontal mt-4" onSubmit={handleSubmit}>
                {error && <div className="alert alert-danger">{error}</div>}
                {message && <div className="alert alert-success">{message}</div>}

                <div className="mb-3">
                  <label htmlFor="resetEmpId" className="form-label">
                    Employee Id
                  </label>
                  <input
                    id="resetEmpId"
                    type="text"
                    className="form-control"
                    placeholder="Enter Employee Id"
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="newPassword" className="form-label">
                    New Password
                  </label>
                  <input
                    id="newPassword"
                    type="password"
                    className="form-control"
                    placeholder="Enter New Password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="confirmPassword" className="form-label">
                    Confirm Password
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    className="form-control"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>

                <div className="col-12 text-end mt-3">
                  <button className="btn btn-primary w-md" type="submit" disabled={loading}>
                    {loading ? 'Submitting...' : 'Reset Password'}
                  </button>
                </div>

                <div className="mt-4 text-center">
                  <Link to="/login" className="forgot-link">
                    <i className="mdi mdi-arrow-left" aria-hidden="true" /> Back to Login
                  </Link>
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

export default ForgotPassword
