import './App.css'

function App() {
  const courses = [
    { title: 'Python Programming', progress: 75, enrolled: true },
    { title: 'Web Development', progress: 45, enrolled: true },
    { title: 'Data Science', progress: 0, enrolled: false },
    { title: 'Machine Learning', progress: 0, enrolled: false },
    { title: 'Cloud Computing', progress: 0, enrolled: false }
  ]

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo">SkillUp</div>
        <ul className="nav-links">
          <li><a href="#" className="active">My Courses</a></li>
          <li><a href="#">Browse</a></li>
          <li><a href="#">Assessments</a></li>
          <li><a href="#">Profile</a></li>
        </ul>
      </nav>

      <main className="main-content">
        <header className="header">
          <h1>Skill Training Portal</h1>
          <p>Enhance your skills with industry-relevant courses</p>
        </header>

        <section className="courses-section">
          <h2>My Enrolled Courses</h2>
          <div className="courses-grid">
            {courses.filter(c => c.enrolled).map((course, idx) => (
              <div key={idx} className="course-card enrolled">
                <h3>{course.title}</h3>
                <div className="progress-bar">
                  <div className="progress" style={{width: `${course.progress}%`}}></div>
                </div>
                <p>{course.progress}% Complete</p>
                <button className="btn-continue">Continue</button>
              </div>
            ))}
          </div>
        </section>

        <section className="courses-section">
          <h2>Available Courses</h2>
          <div className="courses-grid">
            {courses.filter(c => !c.enrolled).map((course, idx) => (
              <div key={idx} className="course-card">
                <h3>{course.title}</h3>
                <p>Industry-aligned curriculum</p>
                <button className="btn-enroll">Enroll Now</button>
              </div>
            ))}
          </div>
        </section>

        <section className="stats-section">
          <h2>Your Progress</h2>
          <div className="stats-grid">
            <div className="stat-box">
              <h3>Courses Completed</h3>
              <p className="stat-value">0</p>
            </div>
            <div className="stat-box">
              <h3>In Progress</h3>
              <p className="stat-value">2</p>
            </div>
            <div className="stat-box">
              <h3>Certificates Earned</h3>
              <p className="stat-value">0</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
