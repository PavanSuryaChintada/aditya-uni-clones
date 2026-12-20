function App() {
  const roles = ['Student', 'Faculty', 'HOD', 'Dean', 'Admin']

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>SABL - College Event Management</h1>
          <p>NAAC A++ Accredited Institution</p>
        </div>
      </header>

      <section className="stats">
        <div className="stat">
          <h3>156</h3>
          <p>Events This Year</p>
        </div>
        <div className="stat">
          <h3>89%</h3>
          <p>Approval Rate</p>
        </div>
        <div className="stat">
          <h3>45</h3>
          <p>Active Clubs</p>
        </div>
        <div className="stat">
          <h3>12</h3>
          <p>Departments</p>
        </div>
      </section>

      <section className="roles">
        <h2>Select Your Role</h2>
        <div className="role-grid">
          {roles.map(role => (
            <div key={role} className="role-card">
              <div className="role-icon">{role[0]}</div>
              <h3>{role}</h3>
              <button className="btn-login">Login as {role}</button>
            </div>
          ))}
        </div>
      </section>

      <section className="features">
        <h2>System Features</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Event Proposal</h3>
            <p>Submit event proposals with details</p>
          </div>
          <div className="feature-card">
            <h3>Approval Workflow</h3>
            <p>Multi-level approval process</p>
          </div>
          <div className="feature-card">
            <h3>Budget Management</h3>
            <p>Track and approve budgets</p>
          </div>
          <div className="feature-card">
            <h3>Schedule</h3>
            <p>Event scheduling calendar</p>
          </div>
          <div className="feature-card">
            <h3>Reports</h3>
            <p>Completion reports & analytics</p>
          </div>
          <div className="feature-card">
            <h3>Notifications</h3>
            <p>Real-time status updates</p>
          </div>
        </div>
      </section>

      <section className="workflow">
        <h2>Approval Workflow</h2>
        <div className="workflow-steps">
          <div className="workflow-step">
            <span className="step-num">1</span>
            <h3>Student Proposal</h3>
            <p>Submit event details</p>
          </div>
          <svg className="workflow-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          <div className="workflow-step">
            <span className="step-num">2</span>
            <h3>Faculty Review</h3>
            <p>Initial approval</p>
          </div>
          <svg className="workflow-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          <div className="workflow-step">
            <span className="step-num">3</span>
            <h3>HOD Approval</h3>
            <p>Department clearance</p>
          </div>
          <svg className="workflow-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          <div className="workflow-step">
            <span className="step-num">4</span>
            <h3>Dean Final</h3>
            <p>Final authorization</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>SABL - College Event Management System | Aditya University</p>
      </footer>
    </div>
  )
}

export default App
