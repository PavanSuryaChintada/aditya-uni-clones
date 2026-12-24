import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const CURRENT_YEAR = new Date().getFullYear()

const SendOtp = () => {
  const [employeeId, setEmployeeId] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Send OTP | Forget Password'
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    if (!employeeId.trim()) {
      setError('Please enter your Employee Id.')
      return
    }
    setLoading(true)
    try {
      const { error: dbErr } = await supabase.from('payments_otp_requests').insert({
        employee_id: employeeId.trim(),
        request_type: 'send_otp',
        status: 'pending_sms_provider',
      })
      if (dbErr) throw dbErr
      setMessage('OTP request saved to database. SMS delivery requires the live backend.')
    } catch (err) {
      setError(err.message || 'Could not save OTP request.')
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
              <h4 className="text-muted font-size-18 mb-3 text-center">OTP Verification</h4>

              <form className="form-horizontal mt-4" onSubmit={handleSubmit}>
                {error && <div className="alert alert-danger">{error}</div>}
                {message && <div className="alert alert-success">{message}</div>}

                <div className="mb-3">
                  <label htmlFor="empId" className="form-label">
                    Enter Your Employee Id
                  </label>
                  <input
                    id="empId"
                    type="text"
                    className="form-control"
                    placeholder="Enter Employee Id"
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value)}
                  />
                </div>

                <div className="col-12 text-end mt-3">
                  <button className="btn btn-primary w-md" type="submit" disabled={loading}>
                    {loading ? 'Sending...' : 'Send OTP'}
                  </button>
                </div>

                <div className="mt-4 d-flex justify-content-between">
                  <Link to="/login" className="forgot-link">
                    <i className="mdi mdi-arrow-left" aria-hidden="true" /> Back to Login
                  </Link>
                  <button
                    type="button"
                    className="btn btn-link p-0 forgot-link"
                    onClick={() => navigate('/verify-otp')}
                  >
                    Already have OTP?
                  </button>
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

export default SendOtp
