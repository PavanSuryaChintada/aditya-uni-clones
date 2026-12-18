import { useState } from 'react'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    setIsLoggedIn(true)
  }

  if (!isLoggedIn) {
    return (
      <div className="app">
        <div className="login-container">
          <div className="login-card">
            <div className="login-header">
              <h1>Aditya ERP</h1>
              <p>Campus Management System</p>
            </div>
            <form onSubmit={handleLogin}>
              <input
                type="text"
                placeholder="Employee/Student ID"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit" className="btn-login">Login</button>
            </form>
            <div className="login-footer">
              <a href="#">Forgot Password?</a>
              <a href="#">Help</a>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <nav className="sidebar">
        <div className="sidebar-header">
          <h2>ERP Portal</h2>
        </div>
        <ul className="sidebar-menu">
          <li className="active">Dashboard</li>
          <li>Attendance</li>
          <li>Timetable</li>
          <li>Marks</li>
          <li>Examinations</li>
          <li>Library</li>
          <li>Hostel</li>
          <li>Transport</li>
          <li>Profile</li>
          <li onClick={() => setIsLoggedIn(false)}>Logout</li>
        </ul>
      </nav>

      <main className="main-content">
        <header className="top-bar">
          <h1>Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {username}</span>
          </div>
        </header>

        <div className="stats-grid">
          <div className="stat-card present">
            <h3>Attendance</h3>
            <p className="stat-value">85%</p>
            <span className="status">Good</span>
          </div>
          <div className="stat-card marks">
            <h3>Current GPA</h3>
            <p className="stat-value">8.5</p>
            <span className="status">Excellent</span>
          </div>
          <div className="stat-card pending">
            <h3>Pending Tasks</h3>
            <p className="stat-value">3</p>
            <span className="status">Action Required</span>
          </div>
          <div className="stat-card fees">
            <h3>Fee Status</h3>
            <p className="stat-value">Paid</p>
            <span className="status">Clear</span>
          </div>
        </div>

        <div className="content-section">
          <h2>Today's Schedule</h2>
          <div className="schedule-item">
            <span className="time">9:00 AM</span>
            <span className="subject">Data Structures</span>
            <span className="room">Room 101</span>
          </div>
          <div className="schedule-item">
            <span className="time">10:30 AM</span>
            <span className="subject">Database Systems</span>
            <span className="room">Lab 203</span>
          </div>
          <div className="schedule-item">
            <span className="time">2:00 PM</span>
            <span className="subject">Operating Systems</span>
            <span className="room">Room 105</span>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
