import { useState } from 'react'

const svgProps = {
  width: 26,
  height: 26,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true
}

const icons = {
  chart: <svg {...svgProps}><path d="M3 3v18h18"/><path d="M7 15l4-6 4 3 5-8"/></svg>,
  pen: <svg {...svgProps}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>,
  calendar: <svg {...svgProps}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
  bell: <svg {...svgProps}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>,
  card: <svg {...svgProps}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
  book: <svg {...svgProps}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>,
  home: <svg {...svgProps}><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/></svg>,
  bus: <svg {...svgProps}><rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 10h16M8 21v-4M16 21v-4"/><circle cx="7.5" cy="13.5" r="0.5" fill="currentColor"/><circle cx="16.5" cy="13.5" r="0.5" fill="currentColor"/></svg>
}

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
    { name: 'Attendance', icon: icons.chart, desc: 'View attendance records' },
    { name: 'Marks', icon: icons.pen, desc: 'Academic performance' },
    { name: 'Timetable', icon: icons.calendar, desc: 'Class schedules' },
    { name: 'Circulars', icon: icons.bell, desc: 'Official announcements' },
    { name: 'Fee Payment', icon: icons.card, desc: 'Pay fees online' },
    { name: 'Library', icon: icons.book, desc: 'Library services' },
    { name: 'Hostel', icon: icons.home, desc: 'Hostel management' },
    { name: 'Transport', icon: icons.bus, desc: 'Bus routes' }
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
