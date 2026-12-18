import './App.css'

function App() {
  const tracks = [
    { id: 1, name: 'Learn', desc: 'Interactive courses' },
    { id: 2, name: 'Practice', desc: 'Coding challenges' },
    { id: 3, name: 'Assess', desc: 'Skill assessments' },
    { id: 4, name: 'Compete', desc: 'Hackathons & contests' },
    { id: 5, name: 'Communicate', desc: 'English modules' },
    { id: 6, name: 'Build', desc: 'Project based learning' },
    { id: 7, name: 'Certify', desc: 'Global certifications' },
    { id: 8, name: 'Career', desc: 'Placement prep' }
  ]

  const skills = [
    { name: 'Full Stack', color: '#10b981' },
    { name: 'Python AI', color: '#3b82f6' },
    { name: 'Cyber Security', color: '#ef4444' },
    { name: 'AWS', color: '#f59e0b' },
    { name: 'Flutter', color: '#8b5cf6' }
  ]

  const leaderboard = [
    { rank: 1, name: 'Student A', xp: 9500 },
    { rank: 2, name: 'Student B', xp: 8900 },
    { rank: 3, name: 'Student C', xp: 8200 },
    { rank: 4, name: 'Student D', xp: 7800 },
    { rank: 5, name: 'Student E', xp: 7500 }
  ]

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo">MAYA</div>
        <ul className="nav-links">
          <li><a href="#">Dashboard</a></li>
          <li><a href="#">Tracks</a></li>
          <li><a href="#">Leaderboard</a></li>
          <li><a href="#">Certifications</a></li>
        </ul>
      </nav>

      <header className="hero">
        <h1>Learn. Build. Launch.</h1>
        <p>Your all-in-one student development platform</p>
      </header>

      <section className="tracks">
        <h2>8 Growth Tracks</h2>
        <div className="track-grid">
          {tracks.map(track => (
            <div key={track.id} className="track-card">
              <span className="track-num">0{track.id}</span>
              <h3>{track.name}</h3>
              <p>{track.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="skills">
        <h2>Skill Tracks</h2>
        <div className="skill-grid">
          {skills.map((skill, idx) => (
            <div key={idx} className="skill-card" style={{borderColor: skill.color}}>
              <h3>{skill.name}</h3>
              <div className="progress-bar">
                <div className="progress" style={{width: `${60 + idx * 8}%`, background: skill.color}}></div>
              </div>
              <p>{60 + idx * 8}% Complete</p>
            </div>
          ))}
        </div>
      </section>

      <section className="leaderboard">
        <h2>Leaderboard</h2>
        <div className="leaderboard-table">
          <div className="lb-header">
            <span>Rank</span>
            <span>Student</span>
            <span>XP</span>
          </div>
          {leaderboard.map((entry, idx) => (
            <div key={idx} className={`lb-row ${idx < 3 ? 'top' : ''}`}>
              <span className="rank">#{entry.rank}</span>
              <span className="name">{entry.name}</span>
              <span className="xp">{entry.xp} XP</span>
            </div>
          ))}
        </div>
      </section>

      <section className="certifications">
        <h2>Global Certifications</h2>
        <div className="cert-grid">
          <div className="cert-card">Pega</div>
          <div className="cert-card">Red Hat</div>
          <div className="cert-card">CompTIA</div>
          <div className="cert-card">Intel</div>
          <div className="cert-card">Automation Anywhere</div>
        </div>
      </section>

      <footer className="footer">
        <p>MAYA - Student Development Platform | © 2026 Aditya University</p>
      </footer>
    </div>
  )
}

export default App
