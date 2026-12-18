import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo">Aditya Global</div>
        <ul className="nav-links">
          <li><a href="#">Programs</a></li>
          <li><a href="#">Partners</a></li>
          <li><a href="#">Admissions</a></li>
          <li><a href="#">Visa</a></li>
          <li><a href="#" className="btn-apply">Apply Now</a></li>
        </ul>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <h1>Global Programs at Aditya</h1>
          <p>International Partnerships • Dual Degrees • Exchange Programs</p>
          <button className="btn-primary">Explore Global Opportunities</button>
        </div>
      </header>

      <section className="partners">
        <h2>Partner Universities</h2>
        <div className="partner-grid">
          <div className="partner-card">
            <h3>USA Partnership</h3>
            <p>Dual Degree B.Tech + MS</p>
          </div>
          <div className="partner-card">
            <h3>UK Partnership</h3>
            <p>Engineering Exchange</p>
          </div>
          <div className="partner-card">
            <h3>Australia</h3>
            <p>Research Collaboration</p>
          </div>
          <div className="partner-card">
            <h3>Germany</h3>
            <p>Technical Programs</p>
          </div>
        </div>
      </section>

      <section className="steps">
        <h2>International Admission Process</h2>
        <div className="step-grid">
          <div className="step-card">
            <span className="step-num">01</span>
            <h3>Apply Online</h3>
            <p>Submit application with documents</p>
          </div>
          <div className="step-card">
            <span className="step-num">02</span>
            <h3>Eligibility Check</h3>
            <p>Review academic credentials</p>
          </div>
          <div className="step-card">
            <span className="step-num">03</span>
            <h3>Interview</h3>
            <p>Virtual interview session</p>
          </div>
          <div className="step-card">
            <span className="step-num">04</span>
            <h3>Visa Support</h3>
            <p>Assistance with visa process</p>
          </div>
        </div>
      </section>

      <section className="inquiry">
        <h2>Get in Touch</h2>
        <div className="inquiry-card">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Email Address" />
          <input type="tel" placeholder="Phone Number" />
          <button className="btn-submit">Request Callback</button>
        </div>
      </section>

      <footer className="footer">
        <p>Aditya University Global Programs | © 2026</p>
      </footer>
    </div>
  )
}

export default App
