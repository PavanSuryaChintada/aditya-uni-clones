import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const CURRENT_YEAR = new Date().getFullYear()

const VerifyOtp = () => {
  const [employeeId, setEmployeeId] = useState('')
  const [otp, setOtp] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title = 'Verify OTP | Aditya University'
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    if (!employeeId.trim() || !otp.trim()) {
      setError('Please enter both Employee Id and OTP.')
      return
    }
    setLoading(true)
    try {
      const { error: dbErr } = await supabase.from('payments_otp_requests').insert({
        employee_id: employeeId.trim(),
        request_type: 'verify_otp',
        status: 'pending_sms_provider',
      })
      if (dbErr) throw dbErr
      setMessage('OTP verification request logged. Live verification requires the SMS backend.')
    } catch (err) {
      setError(err.message || 'Could not log OTP verification request.')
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
              <h4 className="text-muted font-size-18 mb-3 text-center">Verify OTP</h4>

              <form className="form-horizontal mt-4" onSubmit={handleSubmit}>
                {error && <div className="alert alert-danger">{error}</div>}
                {message && <div className="alert alert-success">{message}</div>}

                <div className="mb-3">
                  <label htmlFor="verifyEmpId" className="form-label">
                    Employee Id
                  </label>
                  <input
                    id="verifyEmpId"
                    type="text"
                    className="form-control"
                    placeholder="Enter Employee Id"
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="verifyOtp" className="form-label">
                    OTP
                  </label>
                  <input
                    id="verifyOtp"
                    type="text"
                    className="form-control"
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                  />
                </div>

                <div className="col-12 text-end mt-3">
                  <button className="btn btn-primary w-md" type="submit" disabled={loading}>
                    {loading ? 'Verifying...' : 'Verify OTP'}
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

export default VerifyOtp
