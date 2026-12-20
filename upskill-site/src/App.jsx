function App() {
  const modules = [
    { id: 1, title: 'Module 1: Introduction', completed: true },
    { id: 2, title: 'Module 2: Fundamentals', completed: true },
    { id: 3, title: 'Module 3: Advanced Concepts', completed: false },
    { id: 4, title: 'Module 4: Practical Projects', completed: false },
    { id: 5, title: 'Module 5: Assessment', completed: false }
  ]

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo">Upskill Platform</div>
        <ul className="nav-links">
          <li><a href="#" className="active">Dashboard</a></li>
          <li><a href="#">Courses</a></li>
          <li><a href="#">Quizzes</a></li>
          <li><a href="#">Progress</a></li>
        </ul>
      </nav>

      <div className="layout">
        <aside className="sidebar">
          <h3>Current Course</h3>
          <p>Full Stack Development</p>
          <div className="progress-summary">
            <div className="progress-bar">
              <div className="progress" style={{width: '40%'}}></div>
            </div>
            <p>40% Complete</p>
          </div>
          <h4>Modules</h4>
          <ul className="module-list">
            {modules.map((module, idx) => (
              <li key={module.id} className={module.completed ? 'completed' : ''}>
                <span className="check">
                  {module.completed ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : idx + 1}
                </span>
                <span>{module.title}</span>
              </li>
            ))}
          </ul>
        </aside>

        <main className="main-content">
          <header className="header">
            <h1>Continue Learning</h1>
            <p>Module 3: Advanced Concepts</p>
          </header>

          <div className="content-card">
            <h2>Lesson 1: React Hooks Deep Dive</h2>
            <div className="video-placeholder">
              <span>Video Content</span>
            </div>
            <div className="lesson-info">
              <div className="info-item">
                <strong>Duration:</strong> 45 mins
              </div>
              <div className="info-item">
                <strong>Difficulty:</strong> Intermediate
              </div>
            </div>
            <div className="action-buttons">
              <button className="btn-primary">Start Lesson</button>
              <button className="btn-secondary">Download Notes</button>
            </div>
          </div>

          <div className="quiz-section">
            <h2>Quick Quiz</h2>
            <div className="quiz-card">
              <p>What is the purpose of useEffect hook?</p>
              <div className="quiz-options">
                <label><input type="radio" name="q1" /> Component state</label>
                <label><input type="radio" name="q1" /> Side effects</label>
                <label><input type="radio" name="q1" /> Context API</label>
              </div>
              <button className="btn-submit">Submit Answer</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
