import { useState } from 'react'
import './App.css'

function App() {
  const [readiness] = useState([
    { name: 'Aptitude', progress: 85, status: 'Ready' },
    { name: 'Technical', progress: 70, status: 'In Progress' },
    { name: 'Communication', progress: 90, status: 'Ready' },
    { name: 'Coding', progress: 65, status: 'Needs Work' }
  ])

  const [upcoming] = useState([
    { company: 'Google', date: 'Feb 15', type: 'Technical' },
    { company: 'Microsoft', date: 'Feb 20', type: 'HR Round' },
    { company: 'Amazon', date: 'Feb 25', type: 'Aptitude' }
  ])

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo">DriveReady</div>
        <ul className="nav-links">
          <li><a href="#" className="active">Dashboard</a></li>
          <li><a href="#">Mock Tests</a></li>
          <li><a href="#">Companies</a></li>
          <li><a href="#">Profile</a></li>
        </ul>
      </nav>

      <main className="main-content">
        <header className="header">
          <h1>Placement Readiness</h1>
          <p>Track your preparation for upcoming drives</p>
        </header>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Overall Readiness</h3>
            <p className="stat-value">77%</p>
            <span className="status">Good</span>
          </div>
          <div className="stat-card">
            <h3>Tests Completed</h3>
            <p className="stat-value">12</p>
            <span className="status">On Track</span>
          </div>
          <div className="stat-card">
            <h3>Upcoming Drives</h3>
            <p className="stat-value">3</p>
            <span className="status">Action Required</span>
          </div>
          <div className="stat-card">
            <h3>Mock Score Avg</h3>
            <p className="stat-value">78/100</p>
            <span className="status">Good</span>
          </div>
        </div>

        <section className="readiness-section">
          <h2>Skill Readiness</h2>
          <div className="readiness-grid">
            {readiness.map((item, idx) => (
              <div key={idx} className="readiness-card">
                <h3>{item.name}</h3>
                <div className="progress-bar">
                  <div className="progress" style={{width: `${item.progress}%`}}></div>
                </div>
                <div className="progress-info">
                  <span>{item.progress}%</span>
                  <span className={`status ${item.status === 'Ready' ? 'ready' : item.status === 'In Progress' ? 'progress' : 'work'}`}>{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="upcoming-section">
          <h2>Upcoming Placement Drives</h2>
          <div className="drives-list">
            {upcoming.map((drive, idx) => (
              <div key={idx} className="drive-card">
                <div className="drive-info">
                  <h3>{drive.company}</h3>
                  <p>{drive.type}</p>
                </div>
                <div className="drive-date">
                  <span>{drive.date}</span>
                  <button className="btn-prepare">Prepare</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
