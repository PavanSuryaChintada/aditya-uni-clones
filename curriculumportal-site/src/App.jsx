import './App.css'

function App() {
  const courses = [
    { code: 'CSE101', name: 'Programming in C', credits: 3, department: 'CSE' },
    { code: 'CSE102', name: 'Data Structures', credits: 4, department: 'CSE' },
    { code: 'ECE201', name: 'Digital Electronics', credits: 3, department: 'ECE' },
    { code: 'MEC301', name: 'Engineering Mechanics', credits: 4, department: 'MECH' },
    { code: 'MAT101', name: 'Mathematics I', credits: 4, department: 'MATH' }
  ]

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo">Curriculum Portal</div>
        <ul className="nav-links">
          <li><a href="#" className="active">Courses</a></li>
          <li><a href="#">Regulations</a></li>
          <li><a href="#">Syllabi</a></li>
          <li><a href="#">BoS Updates</a></li>
        </ul>
      </nav>

      <main className="main-content">
        <header className="header">
          <h1>Academic Curriculum</h1>
          <p>Course outcomes, syllabi, and regulations</p>
        </header>

        <div className="filters">
          <select className="filter-select">
            <option value="">All Departments</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="MECH">MECH</option>
          </select>
          <select className="filter-select">
            <option value="">All Regulations</option>
            <option value="R20">R20</option>
            <option value="R21">R21</option>
            <option value="R22">R22</option>
          </select>
        </div>

        <section className="courses-section">
          <h2>Course Catalog</h2>
          <div className="courses-table">
            <div className="table-header">
              <span>Code</span>
              <span>Course Name</span>
              <span>Credits</span>
              <span>Department</span>
              <span>Actions</span>
            </div>
            {courses.map((course, idx) => (
              <div key={idx} className="table-row">
                <span className="code">{course.code}</span>
                <span className="name">{course.name}</span>
                <span className="credits">{course.credits}</span>
                <span className="department">{course.department}</span>
                <span className="actions">
                  <button className="btn-view">View</button>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="regulations-section">
          <h2>Academic Regulations</h2>
          <div className="reg-cards">
            <div className="reg-card">
              <h3>R22 Regulation</h3>
              <p>Current academic regulation</p>
              <button className="btn-download">Download PDF</button>
            </div>
            <div className="reg-card">
              <h3>R21 Regulation</h3>
              <p>Previous academic regulation</p>
              <button className="btn-download">Download PDF</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
