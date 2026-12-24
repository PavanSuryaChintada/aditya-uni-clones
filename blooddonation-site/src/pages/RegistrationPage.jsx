import { useState } from 'react'
import Header from '../components/Header'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import Scrollbar from '../components/Scrollbar'

const RegistrationPage = () => {
  const [role, setRole] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    rollNo: '',
    college: '',
    phone: '',
    bloodGroup: '',
    otp: '',
  })
  const [toast, setToast] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setToast('Registration submitted successfully!')
    setFormData({ name: '', rollNo: '', college: '', phone: '', bloodGroup: '', otp: '' })
    setTimeout(() => setToast(''), 3500)
  }

  return (
    <>
      <Header solid />
      {toast && <div className="bd-toast">{toast}</div>}
      <main className="bd-form-scope">
        <PageTitle pageTitle="Register as Donor" pagesub="Register" />
        <div className="container py-4">
          {!role ? (
            <div className="role-selection-container">
              <h2>Select Donor Category</h2>
              <div className="role-cards">
                <div
                  className="role-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => setRole('student')}
                  onKeyDown={(e) => e.key === 'Enter' && setRole('student')}
                >
                  <i className="fa-solid fa-user-graduate role-icon" />
                  <h3>Student</h3>
                  <p>Register as a student donor</p>
                </div>
                <div
                  className="role-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => setRole('staff')}
                  onKeyDown={(e) => e.key === 'Enter' && setRole('staff')}
                >
                  <i className="fa-solid fa-chalkboard-user role-icon" />
                  <h3>Staff</h3>
                  <p>Register as a staff donor</p>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="text-center mt-4">
                <button type="button" className="back-text-btn" onClick={() => setRole('')}>
                  <i className="fa-solid fa-arrow-left" /> Back to Role Selection
                </button>
              </div>
              <div className="form-container">
                <h2>{role === 'student' ? 'Student Donor Registration' : 'Staff Donor Registration'}</h2>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="r-name">Name</label>
                    <input
                      id="r-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="r-roll">{role === 'student' ? 'Roll Number' : 'Employee ID'}</label>
                    <input
                      id="r-roll"
                      type="text"
                      name="rollNo"
                      value={formData.rollNo}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="r-college">College</label>
                    <select
                      id="r-college"
                      name="college"
                      value={formData.college}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select College</option>
                      <option value="AUS">Aditya University</option>
                      <option value="ACET">Aditya College of Engineering &amp; Technology</option>
                      <option value="ACOP">Aditya College of Pharmacy</option>
                      <option value="Poly">Aditya Polytechnic College</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="r-bg">Blood Group</label>
                    <select
                      id="r-bg"
                      name="bloodGroup"
                      value={formData.bloodGroup}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Blood Group</option>
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="r-phone">Phone Number</label>
                    <div className="d-flex gap-2">
                      <input
                        id="r-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                      <button
                        type="button"
                        className="otp-button"
                        onClick={() => setToast('OTP feature requires the live SMS backend.')}
                      >
                        Send OTP
                      </button>
                    </div>
                  </div>
                  <button type="submit" className="bd-submit-btn">
                    Submit
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
      <Scrollbar />
    </>
  )
}

export default RegistrationPage
