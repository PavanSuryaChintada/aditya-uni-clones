import { useState } from 'react'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-text">Aditya University</span>
          </div>
          <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            <li className="dropdown">
              <a href="#">About Us</a>
            </li>
            <li className="dropdown">
              <a href="#">Academics</a>
            </li>
            <li className="dropdown">
              <a href="#">Programs</a>
            </li>
            <li><a href="#">Research</a></li>
            <li><a href="#">Facilities</a></li>
            <li><a href="#" className="btn-admissions">Admissions</a></li>
            <li><a href="#" className="btn-login">Login</a></li>
          </ul>
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            ☰
          </button>
        </div>
      </nav>

      <section className="announcement-bar">
        <span className="announcement-item">ASAT 2027 – Revised Schedule for Phase I</span>
        <span className="separator">|</span>
        <span className="announcement-item">Colours - 2027</span>
        <span className="separator">|</span>
        <span className="announcement-item">Ph.D. Admission – January 2027</span>
      </section>

      <header className="hero">
        <div className="hero-content">
          <p className="hero-tagline">Shaping Futures. Empowering Minds</p>
          <h1>Aditya University is committed to nurturing innovation, leadership, and excellence through future-ready education</h1>
          <div className="hero-buttons">
            <button className="btn-primary">Apply Now</button>
            <button className="btn-secondary">Explore Programs</button>
          </div>
        </div>
      </header>

      <section className="stats-section">
        <h2>Built on values. Driven by excellence</h2>
        <p className="stats-subtitle">Aditya University is a multidisciplinary institution dedicated to academic excellence, innovation, and holistic development.</p>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>151-200</h3>
            <p>Rank Band in University (NIRF)</p>
          </div>
          <div className="stat-card">
            <h3>Tier - 1</h3>
            <p>Accredited CE, EEE, ME, ECE, CSE, IT</p>
          </div>
          <div className="stat-card">
            <h3>4th</h3>
            <p>Rank in South India</p>
          </div>
          <div className="stat-card">
            <h3>27th</h3>
            <p>Rank in Academic Insights Top 50 Engineering Colleges</p>
          </div>
          <div className="stat-card">
            <h3>14th</h3>
            <p>Among Private Institutions across India</p>
          </div>
          <div className="stat-card">
            <h3>36th</h3>
            <p>The Week - Hansa Research Survey (Technical Universities in India)</p>
          </div>
        </div>
      </section>

      <section className="programs-section">
        <h2>Programs</h2>
        <p className="section-subtitle">Future-focused education across disciplines</p>
        <div className="programs-grid">
          <div className="program-card">
            <h3>UG Programs</h3>
            <p>B.Tech, BBA, B.Sc, B.Pharm, BCA</p>
          </div>
          <div className="program-card">
            <h3>PG Programs</h3>
            <p>M.Tech, MBA, M.Sc, M.Pharmacy, MCA</p>
          </div>
          <div className="program-card">
            <h3>Ph.D Programs</h3>
            <p>Doctoral programs across all disciplines</p>
          </div>
          <div className="program-card">
            <h3>Corporate PG Diploma</h3>
            <p>Specialized diploma programs</p>
          </div>
          <div className="program-card">
            <h3>Executive Education</h3>
            <p>Programs for working professionals</p>
          </div>
          <div className="program-card">
            <h3>View by Discipline</h3>
            <p>Browse programs by field of study</p>
          </div>
        </div>
        <button className="btn-view-all">View All Programs</button>
      </section>

      <section className="schools-section">
        <h2>Schools at Aditya University</h2>
        <div className="schools-grid">
          <div className="school-card">
            <h3>School of Engineering</h3>
            <button className="btn-view">View</button>
          </div>
          <div className="school-card">
            <h3>School of Computing</h3>
            <button className="btn-view">View</button>
          </div>
          <div className="school-card">
            <h3>School of Business</h3>
            <button className="btn-view">View</button>
          </div>
          <div className="school-card">
            <h3>School of Sciences</h3>
            <button className="btn-view">View</button>
          </div>
          <div className="school-card">
            <h3>School of Pharmacy</h3>
            <button className="btn-view">View</button>
          </div>
        </div>
      </section>

      <section className="placement-section">
        <h2>Top Placement for the Academic Year 2025-2026</h2>
        <div className="placement-grid">
          <div className="placement-card">
            <h3>D. Veera Venkata Durga Bhan Raju</h3>
            <p className="package">₹39.60 LPA</p>
          </div>
          <div className="placement-card">
            <h3>Y. Ramya</h3>
            <p className="package">₹31.62 LPA</p>
          </div>
          <div className="placement-card">
            <h3>N Sai Raghavendra Nithin</h3>
            <p className="package">₹31.62 LPA</p>
          </div>
          <div className="placement-card">
            <h3>P. Srinivas</h3>
            <p className="package">₹29.87 LPA</p>
          </div>
        </div>
      </section>

      <section className="news-section">
        <h2>Happenings</h2>
        <div className="news-grid">
          <div className="news-card">
            <span className="news-date">12-Dec-2026</span>
            <h3>MEGA MEDICAL CAMP ORGANIZED BY NSS UNIT 2 & 7 AT ADITYA UNIVERSITY</h3>
            <button className="btn-view">View</button>
          </div>
          <div className="news-card">
            <span className="news-date">12-Dec-2026</span>
            <h3>KNOWLEDGE SHARING SESSION WITH INTER STUDENTS ORGANIZED BY ADMISSION CELL TEAM</h3>
            <button className="btn-view">View</button>
          </div>
          <div className="news-card">
            <span className="news-date">12-Dec-2026</span>
            <h3>FRESHERS DAY ORGANIZED BY ASSO.DEAN FORENSIC SCIENCE AT ADITYA UNIVERSITY</h3>
            <button className="btn-view">View</button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h4>Contact Us</h4>
            <p>Aditya Nagar, ADB Road, Surampalem, Kakinada, District, Andhra Pradesh, India - 533437</p>
            <p>+91 9989 776661</p>
            <p>info@adityauniversity.in</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Why Us?</a></li>
              <li><a href="#">Schools</a></li>
              <li><a href="#">Programs</a></li>
              <li><a href="#">Placements</a></li>
              <li><a href="#">Admissions</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Other Links</h4>
            <ul>
              <li><a href="#">IQAC</a></li>
              <li><a href="#">NIRF</a></li>
              <li><a href="#">Sustainability</a></li>
              <li><a href="#">Community Activities</a></li>
              <li><a href="#">University Magazine</a></li>
              <li><a href="#">Grievances</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Mandatory Disclosure</h4>
            <ul>
              <li><a href="#">Information to UGC under Section 13</a></li>
              <li><a href="#">Public Self-Disclosure</a></li>
              <li><a href="#">UGC e-samadhaan portal</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© Copyright 2026 - Aditya University. All Rights Reserved.</p>
          <p>Website Design and Development by Sterco Digitex</p>
        </div>
      </footer>
    </div>
  )
}

export default App
