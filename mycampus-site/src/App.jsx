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
  calendar: <svg {...svgProps}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
  pen: <svg {...svgProps}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>,
  book: <svg {...svgProps}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>,
  home: <svg {...svgProps}><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/></svg>,
  bus: <svg {...svgProps}><rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 10h16M8 21v-4M16 21v-4"/><circle cx="7.5" cy="13.5" r="0.5" fill="currentColor"/><circle cx="16.5" cy="13.5" r="0.5" fill="currentColor"/></svg>,
  bell: <svg {...svgProps}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>,
  ticket: <svg {...svgProps}><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg>
}

function App() {
  const services = [
    { name: 'Attendance', icon: icons.chart, color: '#0B5299' },
    { name: 'Timetable', icon: icons.calendar, color: '#0B233B' },
    { name: 'Marks', icon: icons.pen, color: '#BE9337' },
    { name: 'Library', icon: icons.book, color: '#CF6C38' },
    { name: 'Hostel', icon: icons.home, color: '#16A34A' },
    { name: 'Transport', icon: icons.bus, color: '#0B5299' },
    { name: 'Notices', icon: icons.bell, color: '#BE9337' },
    { name: 'Outpass', icon: icons.ticket, color: '#CF6C38' }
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
