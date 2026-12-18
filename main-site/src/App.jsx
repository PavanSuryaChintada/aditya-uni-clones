import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo">Aditya University</div>
        <ul className="nav-links">
          <li><a href="#">Programs</a></li>
          <li><a href="#">Admissions</a></li>
          <li><a href="#">Campus</a></li>
          <li><a href="#">Placements</a></li>
          <li><a href="#">Research</a></li>
          <li><a href="#" className="btn-apply">Apply Now</a></li>
        </ul>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <h1>Aditya University</h1>
          <p>NAAC A++ Accredited | NIRF Ranked | 180 Acre Campus</p>
          <div className="hero-buttons">
            <button className="btn-primary">Apply Now</button>
            <button className="btn-secondary">Explore Programs</button>
          </div>
        </div>
      </header>

      <section className="stats">
        <div className="stat">
          <h3>NAAC A++</h3>
          <p>Accredited</p>
        </div>
        <div className="stat">
          <h3>180+</h3>
          <p>Acre Campus</p>
        </div>
        <div className="stat">
          <h3>95%</h3>
          <p>Placements</p>
        </div>
        <div className="stat">
          <h3>50+</h3>
          <p>Programs</p>
        </div>
      </section>

      <section className="programs">
        <h2>Our Programs</h2>
        <div className="program-grid">
          <div className="program-card">
            <h3>B.Tech</h3>
            <p>Engineering & Technology</p>
          </div>
          <div className="program-card">
            <h3>M.Tech</h3>
            <p>Postgraduate Engineering</p>
          </div>
          <div className="program-card">
            <h3>MBA</h3>
            <p>Business Administration</p>
          </div>
          <div className="program-card">
            <h3>PhD</h3>
            <p>Research Programs</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Aditya University</h4>
            <p>Surampalem, Andhra Pradesh</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Admissions</a></li>
              <li><a href="#">Programs</a></li>
              <li><a href="#">Campus Life</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>info@adityauniversity.in</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
