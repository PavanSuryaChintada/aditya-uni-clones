import { useState } from 'react'
import './App.css'

function App() {
  const [ratings, setRatings] = useState({
    leadership: 0,
    communication: 0,
    decision: 0,
    vision: 0
  })

  const handleRating = (category, value) => {
    setRatings({...ratings, [category]: value})
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>360° Leadership Feedback</h1>
          <p>Anonymous evaluation system for university leadership</p>
        </header>

        <div className="form-card">
          <div className="form-section">
            <h2>Evaluation Criteria</h2>
            <p className="subtitle">Rate on a scale of 1-5 (1 = Poor, 5 = Excellent)</p>

            <div className="rating-item">
              <h3>Leadership Skills</h3>
              <div className="rating-scale">
                {[1,2,3,4,5].map(val => (
                  <button
                    key={val}
                    className={`rating-btn ${ratings.leadership === val ? 'active' : ''}`}
                    onClick={() => handleRating('leadership', val)}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            <div className="rating-item">
              <h3>Communication</h3>
              <div className="rating-scale">
                {[1,2,3,4,5].map(val => (
                  <button
                    key={val}
                    className={`rating-btn ${ratings.communication === val ? 'active' : ''}`}
                    onClick={() => handleRating('communication', val)}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            <div className="rating-item">
              <h3>Decision Making</h3>
              <div className="rating-scale">
                {[1,2,3,4,5].map(val => (
                  <button
                    key={val}
                    className={`rating-btn ${ratings.decision === val ? 'active' : ''}`}
                    onClick={() => handleRating('decision', val)}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            <div className="rating-item">
              <h3>Vision & Strategy</h3>
              <div className="rating-scale">
                {[1,2,3,4,5].map(val => (
                  <button
                    key={val}
                    className={`rating-btn ${ratings.vision === val ? 'active' : ''}`}
                    onClick={() => handleRating('vision', val)}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Additional Comments</h2>
            <textarea
              placeholder="Share your thoughts and suggestions (optional)"
              rows="4"
            ></textarea>
          </div>

          <div className="form-section">
            <button className="btn-submit">Submit Feedback</button>
            <p className="note">Your responses are anonymous and confidential.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
