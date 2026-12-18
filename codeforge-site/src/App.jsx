import { useState } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('themes')

  const teams = [
    { id: 'CF001', name: 'Team Alpha', members: 4, status: 'Shortlisted' },
    { id: 'CF002', name: 'Team Beta', members: 3, status: 'Shortlisted' },
    { id: 'CF003', name: 'Team Gamma', members: 4, status: 'Shortlisted' },
    { id: 'CF004', name: 'Team Delta', members: 3, status: 'Shortlisted' },
    { id: 'CF005', name: 'Team Epsilon', members: 4, status: 'Shortlisted' }
  ]

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo">CodeForge 2026</div>
        <ul className="nav-links">
          <li><a href="#" onClick={() => setActiveTab('themes')} className={activeTab === 'themes' ? 'active' : ''}>Themes</a></li>
          <li><a href="#" onClick={() => setActiveTab('timeline')} className={activeTab === 'timeline' ? 'active' : ''}>Timeline</a></li>
          <li><a href="#" onClick={() => setActiveTab('schedule')} className={activeTab === 'schedule' ? 'active' : ''}>Schedule</a></li>
          <li><a href="#" onClick={() => setActiveTab('rules')} className={activeTab === 'rules' ? 'active' : ''}>Rules</a></li>
          <li><a href="#" onClick={() => setActiveTab('shortlisted')} className={activeTab === 'shortlisted' ? 'active' : ''}>Shortlisted</a></li>
          <li><a href="#" onClick={() => setActiveTab('faq')} className={activeTab === 'faq' ? 'active' : ''}>FAQ</a></li>
        </ul>
      </nav>

      <header className="hero">
        <h1>HackWithAditya 2026</h1>
        <p>24-Hour Innovation Challenge</p>
      </header>

      {activeTab === 'themes' && (
        <section className="content">
          <h2>Problem Themes</h2>
          <div className="theme-grid">
            <div className="theme-card">
              <h3>AI/ML</h3>
              <p>Build intelligent solutions</p>
            </div>
            <div className="theme-card">
              <h3>Blockchain</h3>
              <p>Decentralized applications</p>
            </div>
            <div className="theme-card">
              <h3>IoT</h3>
              <p>Connected devices</p>
            </div>
            <div className="theme-card">
              <h3>Fintech</h3>
              <p>Financial innovation</p>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'timeline' && (
        <section className="content">
          <h2>Event Timeline</h2>
          <div className="timeline">
            <div className="timeline-item">
              <span className="date">Jan 15</span>
              <span className="event">Registration Opens</span>
            </div>
            <div className="timeline-item">
              <span className="date">Jan 25</span>
              <span className="event">Shortlist Announcement</span>
            </div>
            <div className="timeline-item">
              <span className="date">Feb 1-2</span>
              <span className="event">Hackathon Days</span>
            </div>
            <div className="timeline-item">
              <span className="date">Feb 3</span>
              <span className="event">Awards Ceremony</span>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'shortlisted' && (
        <section className="content">
          <h2>Shortlisted Teams ({teams.length})</h2>
          <div className="teams-table">
            <div className="table-header">
              <span>Team ID</span>
              <span>Team Name</span>
              <span>Members</span>
              <span>Status</span>
            </div>
            {teams.map(team => (
              <div key={team.id} className="table-row">
                <span>{team.id}</span>
                <span>{team.name}</span>
                <span>{team.members}</span>
                <span className="status shortlisted">{team.status}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'faq' && (
        <section className="content">
          <h2>FAQ</h2>
          <div className="faq-item">
            <h3>Who can participate?</h3>
            <p>All Aditya University students can participate in teams of 3-4.</p>
          </div>
          <div className="faq-item">
            <h3>What should I bring?</h3>
            <p>Laptop, charger, and any hardware needed for your project.</p>
          </div>
          <div className="faq-item">
            <h3>Is food provided?</h3>
            <p>Yes, all meals will be provided during the hackathon.</p>
          </div>
        </section>
      )}

      <footer className="footer">
        <p>CodeForge 2026 | Aditya University</p>
      </footer>
    </div>
  )
}

export default App
