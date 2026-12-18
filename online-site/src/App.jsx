import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Counseling request submitted!')
  }

  return (
    <div className="app">
      <div className="announcement-bar">
        Admissions Open for 2026 Batch | Get Free Counseling
      </div>

      <nav className="navbar">
        <div className="nav-logo">Aditya Online</div>
        <ul className="nav-links">
          <li><a href="#">Programs</a></li>
          <li><a href="#">Eligibility</a></li>
          <li><a href="#">Curriculum</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <h1>Executive MBA & Online Programs</h1>
          <p>Advance your career with Aditya University's world-class online programs. Designed for working professionals.</p>
          <div className="hero-buttons">
            <button className="btn-primary">Get Free Counseling</button>
            <button className="btn-whatsapp">WhatsApp Us</button>
          </div>
        </div>
        <div className="hero-form">
          <h3>Request Counseling</h3>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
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
            <select
              value={formData.program}
              onChange={(e) => setFormData({...formData, program: e.target.value})}
              required
            >
              <option value="">Select Program</option>
              <option value="emba">Executive MBA</option>
              <option value="bba-online">Online BBA</option>
              <option value="mba-online">Online MBA</option>
            </select>
            <button type="submit" className="btn-submit">Submit</button>
          </form>
        </div>
      </header>

      <section className="programs">
        <h2>Our Programs</h2>
        <div className="program-grid">
          <div className="program-card">
            <h3>Executive MBA</h3>
            <p>2-Year Program</p>
            <ul>
              <li>Dual Credential Track</li>
              <li>Weekend Classes</li>
              <li>Industry Projects</li>
            </ul>
            <button className="btn-learn">Learn More</button>
          </div>
          <div className="program-card">
            <h3>Online MBA</h3>
            <p>Flexible Duration</p>
            <ul>
              <li>Self-Paced Learning</li>
              <li>Live Sessions</li>
              <li>Career Support</li>
            </ul>
            <button className="btn-learn">Learn More</button>
          </div>
          <div className="program-card">
            <h3>Online BBA</h3>
            <p>3-Year Program</p>
            <ul>
              <li>Foundation in Business</li>
              <li>Specializations</li>
              <li>Internship Support</li>
            </ul>
            <button className="btn-learn">Learn More</button>
          </div>
        </div>
      </section>

      <section className="faq">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-item">
          <h3>What is the eligibility for Executive MBA?</h3>
          <p>Bachelor's degree with 2+ years of work experience.</p>
        </div>
        <div className="faq-item">
          <h3>Are the programs UGC approved?</h3>
          <p>Yes, all our online programs are UGC-DEB approved.</p>
        </div>
        <div className="faq-item">
          <h3>What is the fee structure?</h3>
          <p>Contact our counselors for detailed fee information and EMI options.</p>
        </div>
      </section>

      <footer className="footer">
        <p>Aditya University Online | © 2026 All Rights Reserved</p>
      </footer>
    </div>
  )
}

export default App
