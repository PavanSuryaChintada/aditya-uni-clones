function App() {
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

  const donors = [
    { name: 'John Doe', group: 'A+', phone: '9876543210', lastDonated: '2025-11-15' },
    { name: 'Jane Smith', group: 'B+', phone: '9876543211', lastDonated: '2025-10-20' },
    { name: 'Mike Johnson', group: 'O+', phone: '9876543212', lastDonated: '2025-12-01' }
  ]

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo" style={{display:'flex',alignItems:'center',gap:'0.5rem'}}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.7s6.5 7 6.5 11.3a6.5 6.5 0 1 1-13 0C5.5 9.7 12 2.7 12 2.7Z"/></svg> Blood Donation Portal</div>
        <ul className="nav-links">
          <li><a href="#" className="active">Home</a></li>
          <li><a href="#">Donors</a></li>
          <li><a href="#">Requests</a></li>
          <li><a href="#">Camps</a></li>
        </ul>
      </nav>

      <header className="hero">
        <h1>Save a Life Today</h1>
        <p>Join our blood donation community at Aditya University</p>
        <button className="btn-register">Register as Donor</button>
      </header>

      <section className="stats">
        <div className="stat">
          <h3>250+</h3>
          <p>Registered Donors</p>
        </div>
        <div className="stat">
          <h3>50+</h3>
          <p>Lives Saved</p>
        </div>
        <div className="stat">
          <h3>12</h3>
          <p>Donation Camps</p>
        </div>
        <div className="stat">
          <h3>8</h3>
          <p>Blood Groups</p>
        </div>
      </section>

      <section className="groups-section">
        <h2>Find Donors by Blood Group</h2>
        <div className="groups-grid">
          {bloodGroups.map(group => (
            <div key={group} className="group-card">
              <h3>{group}</h3>
              <p>Available Donors</p>
              <button className="btn-search">Search</button>
            </div>
          ))}
        </div>
      </section>

      <section className="request-section">
        <h2>Emergency Blood Request</h2>
        <div className="request-card">
          <input type="text" placeholder="Patient Name" />
          <input type="text" placeholder="Required Blood Group" />
          <input type="tel" placeholder="Contact Number" />
          <input type="text" placeholder="Hospital Name" />
          <textarea placeholder="Additional Details" rows="3"></textarea>
          <button className="btn-submit">Submit Request</button>
        </div>
      </section>

      <section className="recent-donors">
        <h2>Recent Donors</h2>
        <div className="donors-table">
          <div className="table-header">
            <span>Name</span>
            <span>Group</span>
            <span>Phone</span>
            <span>Last Donated</span>
          </div>
          {donors.map((donor, idx) => (
            <div key={idx} className="table-row">
              <span>{donor.name}</span>
              <span className="blood-group">{donor.group}</span>
              <span>{donor.phone}</span>
              <span>{donor.lastDonated}</span>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>Blood Donation Portal | Aditya University NSS Unit</p>
      </footer>
    </div>
  )
}

export default App
