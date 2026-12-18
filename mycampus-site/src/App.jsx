import './App.css'

function App() {
  const services = [
    { name: 'Attendance', icon: '📊', color: '#3b82f6' },
    { name: 'Timetable', icon: '📅', color: '#10b981' },
    { name: 'Marks', icon: '📝', color: '#f59e0b' },
    { name: 'Library', icon: '📚', color: '#8b5cf6' },
    { name: 'Hostel', icon: '🏠', color: '#ef4444' },
    { name: 'Transport', icon: '🚌', color: '#06b6d4' },
    { name: 'Notices', icon: '📢', color: '#ec4899' },
    { name: 'Outpass', icon: '🎫', color: '#6366f1' }
  ]

  const notices = [
    { title: 'Exam Schedule Released', date: 'Jan 15, 2026', type: 'Academic' },
    { title: 'Holiday Announcement', date: 'Jan 20, 2026', type: 'General' },
    { title: 'Placement Drive Alert', date: 'Jan 22, 2026', type: 'Placement' }
  ]

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo">MyCampus</div>
        <div className="user-profile">
          <span>Welcome, Student</span>
        </div>
      </nav>

      <main className="main-content">
        <header className="header">
          <h1>Campus Dashboard</h1>
          <p>Access all campus services in one place</p>
        </header>

        <section className="notices-section">
          <h2>Recent Notices</h2>
          <div className="notices-list">
            {notices.map((notice, idx) => (
              <div key={idx} className="notice-card">
                <div className="notice-info">
                  <h3>{notice.title}</h3>
                  <p>{notice.date}</p>
                </div>
                <span className="notice-type">{notice.type}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="services-section">
          <h2>Quick Services</h2>
          <div className="services-grid">
            {services.map((service, idx) => (
              <div key={idx} className="service-card" style={{borderColor: service.color}}>
                <div className="service-icon" style={{background: service.color}}>
                  {service.icon}
                </div>
                <h3>{service.name}</h3>
              </div>
            ))}
          </div>
        </section>

        <section className="stats-section">
          <h2>Quick Stats</h2>
          <div className="stats-grid">
            <div className="stat-box">
              <h3>Attendance</h3>
              <p className="stat-value">85%</p>
            </div>
            <div className="stat-box">
              <h3>CGPA</h3>
              <p className="stat-value">8.2</p>
            </div>
            <div className="stat-box">
              <h3>Credits</h3>
              <p className="stat-value">120</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
