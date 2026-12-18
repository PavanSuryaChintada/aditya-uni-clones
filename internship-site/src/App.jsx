import { useState } from 'react'
import './App.css'

function App() {
  const [applications] = useState([
    { id: 1, company: 'Tech Corp', role: 'Software Intern', status: 'Pending', date: '2026-01-15' },
    { id: 2, company: 'Data Systems', role: 'Data Analyst', status: 'Approved', date: '2026-01-10' },
    { id: 3, company: 'Cloud Services', role: 'DevOps Intern', status: 'Completed', date: '2026-01-05' }
  ])

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo">Internship Portal</div>
        <ul className="nav-links">
          <li><a href="#" className="active">My Applications</a></li>
          <li><a href="#">Browse Opportunities</a></li>
          <li><a href="#">Mentor Approval</a></li>
          <li><a href="#">Credits</a></li>
        </ul>
      </nav>

      <main className="main-content">
        <header className="header">
          <h1>Internship Management</h1>
          <p>Track your internship applications and credits</p>
        </header>

        <div className="action-bar">
          <button className="btn-primary">+ New Application</button>
          <button className="btn-secondary">Upload Offer Letter</button>
        </div>

        <section className="applications-section">
          <h2>My Applications</h2>
          <div className="applications-table">
            <div className="table-header">
              <span>Company</span>
              <span>Role</span>
              <span>Date</span>
              <span>Status</span>
              <span>Actions</span>
            </div>
            {applications.map(app => (
              <div key={app.id} className="table-row">
                <span className="company">{app.company}</span>
                <span className="role">{app.role}</span>
                <span className="date">{app.date}</span>
                <span className={`status ${app.status.toLowerCase()}`}>{app.status}</span>
                <span className="actions">
                  <button className="btn-view">View</button>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="credits-section">
          <h2>Internship Credits</h2>
          <div className="credits-grid">
            <div className="credit-card">
              <h3>Total Credits Required</h3>
              <p className="credit-value">6 Credits</p>
            </div>
            <div className="credit-card">
              <h3>Credits Earned</h3>
              <p className="credit-value">2 Credits</p>
            </div>
            <div className="credit-card">
              <h3>Current Status</h3>
              <p className="credit-value pending">In Progress</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
