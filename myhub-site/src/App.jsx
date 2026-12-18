import { useState } from 'react'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  if (!isLoggedIn) {
    return (
      <div className="app">
        <div className="login-container">
          <div className="login-card">
            <div className="logo-section">
              <h1>MyHub</h1>
              <p>Aditya University Student Portal</p>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true) }}>
              <input type="text" placeholder="Roll Number" required />
              <input type="password" placeholder="Password" required />
              <button type="submit" className="btn-login">Login</button>
            </form>
            <div className="login-footer">
              <a href="#">Forgot Password?</a>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const modules = [
    { name: 'Attendance', icon: '📊', desc: 'View attendance records' },
    { name: 'Marks', icon: '📝', desc: 'Academic performance' },
    { name: 'Timetable', icon: '📅', desc: 'Class schedules' },
    { name: 'Circulars', icon: '📢', desc: 'Official announcements' },
    { name: 'Fee Payment', icon: '💳', desc: 'Pay fees online' },
    { name: 'Library', icon: '📚', desc: 'Library services' },
    { name: 'Hostel', icon: '🏠', desc: 'Hostel management' },
    { name: 'Transport', icon: '🚌', desc: 'Bus routes' }
  ]

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo">MyHub</div>
        <ul className="nav-links">
          <li><a href="#" className="active">Dashboard</a></li>
          <li><a href="#">Profile</a></li>
          <li><a href="#" onClick={() => setIsLoggedIn(false)}>Logout</a></li>
        </ul>
      </nav>

      <main className="main-content">
        <header className="header">
          <h1>Welcome to MyHub</h1>
          <p>Your centralized campus portal</p>
        </header>

        <section className="modules-section">
          <h2>Quick Access</h2>
          <div className="modules-grid">
            {modules.map((module, idx) => (
              <div key={idx} className="module-card">
                <div className="module-icon">{module.icon}</div>
                <h3>{module.name}</h3>
                <p>{module.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="alerts-section">
          <h2>Recent Alerts</h2>
          <div className="alerts-list">
            <div className="alert-item">
              <span className="alert-type urgent">Urgent</span>
              <p>Exam schedule released - Check timetable section</p>
            </div>
            <div className="alert-item">
              <span className="alert-type info">Info</span>
              <p>Library book return deadline extended</p>
            </div>
            <div className="alert-item">
              <span className="alert-type info">Info</span>
              <p>Sports day registration open</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
