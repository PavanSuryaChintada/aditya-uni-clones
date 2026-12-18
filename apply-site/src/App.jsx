import { useState } from 'react'
import './App.css'

function App() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    program: '',
    education: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Application submitted successfully!')
  }

  return (
    <div className="app">
      <div className="header">
        <h1>Aditya University Admissions</h1>
        <p>Apply for UG/PG Programs</p>
      </div>

      <div className="progress-bar">
        <div className={`step ${step >= 1 ? 'active' : ''}`}>1</div>
        <div className={`step ${step >= 2 ? 'active' : ''}`}>2</div>
        <div className={`step ${step >= 3 ? 'active' : ''}`}>3</div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="form-step">
              <h2>Personal Information</h2>
              <input
                type="text"
                placeholder="First Name"
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
              <button type="button" onClick={() => setStep(2)} className="btn-next">Next</button>
            </div>
          )}

          {step === 2 && (
            <div className="form-step">
              <h2>Academic Details</h2>
              <select
                value={formData.program}
                onChange={(e) => setFormData({...formData, program: e.target.value})}
                required
              >
                <option value="">Select Program</option>
                <option value="btech">B.Tech</option>
                <option value="mtech">M.Tech</option>
                <option value="mba">MBA</option>
                <option value="phd">PhD</option>
              </select>
              <select
                value={formData.education}
                onChange={(e) => setFormData({...formData, education: e.target.value})}
                required
              >
                <option value="">Highest Qualification</option>
                <option value="10th">10th Class</option>
                <option value="12th">12th Class</option>
                <option value="degree">Bachelor's Degree</option>
                <option value="master">Master's Degree</option>
              </select>
              <div className="button-group">
                <button type="button" onClick={() => setStep(1)} className="btn-back">Back</button>
                <button type="button" onClick={() => setStep(3)} className="btn-next">Next</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="form-step">
              <h2>Review & Submit</h2>
              <div className="review">
                <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                <p><strong>Email:</strong> {formData.email}</p>
                <p><strong>Phone:</strong> {formData.phone}</p>
                <p><strong>Program:</strong> {formData.program}</p>
                <p><strong>Education:</strong> {formData.education}</p>
              </div>
              <div className="button-group">
                <button type="button" onClick={() => setStep(2)} className="btn-back">Back</button>
                <button type="submit" className="btn-submit">Submit Application</button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default App
