import { useState } from 'react'
import './App.css'

function App() {
  const [step, setStep] = useState(1)
  const [rollNumber, setRollNumber] = useState('')

  const handleNext = () => {
    if (step < 3) setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  return (
    <div className="app">
      <div className="stepper">
        <div className={`step ${step >= 1 ? 'active' : ''}`}>1</div>
        <div className={`step ${step >= 2 ? 'active' : ''}`}>2</div>
        <div className={`step ${step >= 3 ? 'active' : ''}`}>3</div>
      </div>

      <div className="card">
        <div className="card-header">
          <h1>Ignite Coder Registration</h1>
          <p>Step {step} of 3</p>
        </div>

        {step === 1 && (
          <div className="card-content">
            <h2>Student Details</h2>
            <input
              type="text"
              placeholder="Enter Roll Number"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
            />
            <button onClick={handleNext} className="btn-primary">Next</button>
          </div>
        )}

        {step === 2 && (
          <div className="card-content">
            <h2>Verify Details</h2>
            <div className="verify-info">
              <p><strong>Roll Number:</strong> {rollNumber}</p>
              <p><strong>Name:</strong> Student Name</p>
              <p><strong>Department:</strong> CSE</p>
              <p><strong>Year:</strong> 3rd Year</p>
            </div>
            <div className="button-group">
              <button onClick={handleBack} className="btn-secondary">Back</button>
              <button onClick={handleNext} className="btn-primary">Next</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="card-content">
            <h2>Complete Registration</h2>
            <div className="success-icon">✓</div>
            <p>Registration successful!</p>
            <p>You will receive a confirmation email shortly.</p>
            <button onClick={() => setStep(1)} className="btn-primary">Register Another</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
