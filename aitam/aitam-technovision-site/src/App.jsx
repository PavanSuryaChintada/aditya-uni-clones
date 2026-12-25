import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'

const TEAM_CARDS = [
  { name: 'Kuna Pranav Sai', roll: '22A51A0599', role: 'Student Convener' },
  { name: 'Tangudu Sai Sanjana', roll: '22A51A0558', role: 'Student Co-Convener' },
  { name: 'Muddada Tejaswani', roll: '22A51A0537', role: 'Data Analyst' },
  { name: 'Tirilingi Deepthi', roll: '22A51A0560', role: 'Data Analyst' },
  { name: 'Lingudu Bharath Varma', roll: '23A55A0509', role: 'VFX & Digital Content Creator' },
  { name: 'Kolli Chaithra Jyotshna', roll: '22A51A0594', role: 'Data Analyst' },
  { name: 'Rayala Durgarao', roll: '22A51A05B8', role: 'Content Designer' },
  { name: 'Sasanpuri Harish', roll: '22A51A05C2', role: 'Non-Technical Lead' },
  { name: 'Tankala Charishma', roll: '22A51A05C4', role: 'Technical Lead' },
  { name: 'Yedla Yaswanth', roll: '22A51A05D2', role: 'Travel & Outreach' },
  { name: 'Thonangi Prasanth Kumar', roll: '22A51A05J2', role: 'Web-Designer' },
  { name: 'Katakam Lokesh', roll: '22A51A05F0', role: 'Content Designer' },
]

const CONTESTS = [
  { id: 'popup-1', label: 'Debugging Challenge', src: '/pdf/DebugChallenge.html' },
  { id: 'popup-2', label: 'Code War', src: '/pdf/CodeWar.html' },
  { id: 'popup-3', label: 'Innovate Now', src: '/pdf/InnovateNow.html' },
  { id: 'popup-4', label: 'Mind Matrix', src: '/pdf/MindMaster.html' },
]

const FAQS = [
  {
    id: 'faq1',
    q: 'What is Techno-Vision?',
    a: "Techno-Vision is an event organized to showcase tech-based competitions, workshops, and activities to enhance students' technical skills.",
  },
  {
    id: 'faq2',
    q: 'How can I register?',
    a: 'You can register online by visiting our registration page and filling out the required details.',
  },
  {
    id: 'faq3',
    q: 'Should the payment be done individually or as a team?',
    a: 'Each individual should pay their own fee amount as given in the registration details in the registration form QR.',
  },
  {
    id: 'faq4',
    q: 'What if I make a mistake?',
    a: 'Contact our team: phone - 9704347240, 9490891479',
  },
]

function computeCountdown() {
  const eventDate = new Date('2025-02-03T00:00:00').getTime()
  const diff = eventDate - Date.now()
  if (diff <= 0) return 'Event Done!'
  const d = Math.floor(diff / 86400000)
  const h = Math.floor((diff % 86400000) / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  return `${d}d ${h}h ${m}m ${s}s`
}

export default function App() {
  const [timer, setTimer] = useState(computeCountdown)
  const [activeTab, setActiveTab] = useState('date')
  const [openFaq, setOpenFaq] = useState('faq1')
  const [carouselIdx, setCarouselIdx] = useState(0)
  const [activePopup, setActivePopup] = useState(null)
  const [regOpen, setRegOpen] = useState(false)
  const [regForm, setRegForm] = useState({
    full_name: '',
    roll_no: '',
    email: '',
    mobile: '',
    college_name: 'AITAM, Tekkali',
    branch_year: 'CSE - III Year',
    team_name: '',
    membership_type: 'NON-CSI Member (₹300)',
    contests: ['Debugging Challenge', 'Code War'],
    dietary: 'Vegetarian',
    notes: '',
  })
  const [regSaving, setRegSaving] = useState(false)
  const [regRef, setRegRef] = useState('')
  const [regErr, setRegErr] = useState('')

  function toggleContest(label) {
    setRegForm((prev) => ({
      ...prev,
      contests: prev.contests.includes(label)
        ? prev.contests.filter((c) => c !== label)
        : [...prev.contests, label],
    }))
  }

  async function handleRegisterSubmit(e) {
    e.preventDefault()
    setRegErr('')
    if (!regForm.full_name.trim() || !regForm.roll_no.trim() || !regForm.email.includes('@') || !regForm.team_name.trim()) {
      setRegErr('Please enter your name, roll number, valid email, and team name.')
      return
    }
    setRegSaving(true)
    const ref = `TV25-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      const { error } = await supabase.from('aitam_technovision_registrations').insert({
        reg_ref: ref,
        full_name: regForm.full_name.trim(),
        roll_no: regForm.roll_no.trim().toUpperCase(),
        email: regForm.email.trim().toLowerCase(),
        mobile: regForm.mobile.trim(),
        college_name: regForm.college_name.trim() || 'AITAM, Tekkali',
        branch_year: regForm.branch_year.trim() || null,
        team_name: regForm.team_name.trim(),
        membership_type: regForm.membership_type,
        contests: regForm.contests,
        dietary: regForm.dietary,
        notes: regForm.notes.trim() || null,
      })
      if (error) throw error
      setRegRef(ref)
    } catch (err) {
      setRegErr(err.message || 'Could not submit registration. Please try again.')
    } finally {
      setRegSaving(false)
    }
  }

  useEffect(() => {
    const id = setInterval(() => setTimer(computeCountdown()), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setCarouselIdx((i) => (i + 1) % TEAM_CARDS.length)
    }, 2200)
    return () => clearInterval(id)
  }, [])

  return (
    <>
      {/* Ribbon */}
      <div className="ribbon">
        <span>
          Registration closes on: <strong>1st Feb 2025</strong>
        </span>
        <div className="social-icons">
          <a href="tel:+919704347240">
            <i className="fas fa-phone me-2" />
            +91 97043 47240
          </a>
          <a href="tel:+919490891479">
            <i className="fas fa-phone me-2" />
            +91 94908 91479
          </a>
          <a
            href="https://www.instagram.com/csi.technovision?igsh=MXE2am1vcXFvdTRiZw=="
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-instagram" />
          </a>
          <a
            href="https://whatsapp.com/channel/0029VayjdJ3H5JLpHm7bkz1n"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-whatsapp" />
          </a>
          <a
            href="https://youtube.com/@csitechnovision?si=1EICmvglRQULrkf2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-youtube" />
          </a>
          <a href="mailto:csitechnovision@gmail.com">
            <i className="fas fa-envelope" />
          </a>
        </div>
      </div>

      {/* Fixed Navbar */}
      <nav className="navbar navbar-expand-lg navbar-primary bg-primary fixed-top">
        <div className="container-fluid">
          <div className="nbm">
            <a className="navbar-brand d-flex align-items-center" href="#">
              <img src="/images/aitam-1.png" alt="AITAM" height="40" className="brand_images aitam" />
              <img src="/images/logo-2.png" alt="Techno Vision" height="40" className="brand_images" />
            </a>
            <button
              className="navbar-toggler bg-light"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon" />
            </button>
          </div>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><b><a className="nav-link" href="#">Home</a></b></li>
              <li className="nav-item"><b><a className="nav-link" href="#about">About</a></b></li>
              <li className="nav-item"><b><a className="nav-link" href="#event">Event</a></b></li>
              <li className="nav-item"><b><a className="nav-link" href="#contest">Contest</a></b></li>
              <li className="nav-item"><b><a className="nav-link" href="#faq">FAQ</a></b></li>
              <li className="nav-item"><b><a className="nav-link" href="#team">Team</a></b></li>
              <li className="nav-item"><b><a className="nav-link" href="#contact">Contact</a></b></li>
              <li className="nav-item">
                <button
                  type="button"
                  className="btn btn-light text-primary fw-bold"
                  onClick={() => { setRegRef(''); setRegErr(''); setRegOpen(true) }}
                >
                  Register
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Video Banner */}
      <section className="header">
        <div className="container-fluid p-0 vi">
          <div className="top-video-container">
            <video className="video-fluid" autoPlay muted loop playsInline>
              <source src="/images/header.mp4" type="video/mp4" />
            </video>
            <div className="gradient-overlay" />
          </div>
        </div>
      </section>

      {/* Highlighted About + Countdown Section */}
      <div className="section-highlight">
        <div id="about" />
        <section className="section-2 py-5 animate">
          <header>
            <div className="container">
              <div className="row align-items-center delay">
                <div className="col-md-4 text-center text-md-start mb-4 mb-md-0 delay">
                  <img src="/images/logo-2.png" alt="Techno-Vision Logo" className="img-fluid mb-3" />
                  <div className="d-flex justify-content-center justify-content-md-start delay">
                    <img
                      className="both-logos me-3"
                      src="/images/csi.png"
                      alt="CSI Logo"
                      style={{ width: 80, height: 'auto' }}
                    />
                    <img
                      className="both-logos"
                      src="/images/aitam.png"
                      alt="AITAM Logo"
                      style={{ width: 80, height: 'auto' }}
                    />
                  </div>
                </div>
                <div className="col-md-8 text">
                  <h1>Organized By - Department of CSE</h1>
                  <h2><b>Aditya Institute of Technology and Management</b></h2>
                  <h2>In Collaboration with</h2>
                  <h2><b>CSI Hyderabad Chapter</b></h2>
                </div>
              </div>
            </div>
          </header>
        </section>

        <section className="section-1">
          <div className="container">
            <div className="row">
              <div className="col-12 col-md-8 mb-4">
                <div className="card p-4 side-animate-right">
                  <h1>Techno-vision</h1>
                  <p>
                    The <span className="fw-bold">Techno-vision</span> event is a dynamic,
                    action-packed contest that offers an exciting platform for students to showcase
                    their talents in various fields. Participants will engage in stimulating
                    contests such as the <span className="fw-bold">Debugging Challenge</span>,{' '}
                    <span className="fw-bold">Code War</span>,{' '}
                    <span className="fw-bold">Mind Matrix</span>, and{' '}
                    <span className="fw-bold">Innovate Now</span>, each designed to test your skills
                    and ignite your creativity.
                  </p>
                  <p>
                    This thrilling event spans over two days, providing plenty of opportunities to
                    compete, collaborate, and learn. With a variety of engaging contests,
                    there&apos;s something for everyone. Plus, each contest offers{' '}
                    <span className="fw-bold">exciting prizes</span> that will motivate you to give
                    your best.
                  </p>
                  <p>
                    Every registered student is free to participate in any and all contests, making
                    it a truly inclusive event. There will also be{' '}
                    <span className="fw-bold">exciting surprises</span> along the way to keep you
                    entertained and make sure you never feel bored!
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => { setRegRef(''); setRegErr(''); setRegOpen(true) }}
                  >
                    Register Now
                  </button>
                </div>
              </div>
              <div className="countdown-container col-12 col-md-4 text-center">
                <div className="p-4 border">
                  <h3>Event Starts In:</h3>
                  <p id="timer" className="fs-4 fw-bold">
                    {timer}
                  </p>
                  <div id="event" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Event Details Card */}
      <section className="section-3 animate">
        <div className="container shadow" style={{ height: 'fit-content', background: 'white' }}>
          <div className="row">
            <div className="col-sm left-card">
              <h1>Techno-vision</h1>
              <img
                style={{ maxWidth: '80%', maxHeight: '80%' }}
                className="img-fluid"
                src="/images/qr-1.png"
                alt="Techno-vision QR"
              />
            </div>

            <div className="col-sm right-card" style={{ height: 'fit-content' }}>
              <ul className="nav nav-tabs d-flex justify-content-between list-unstyled" role="tablist">
                {[
                  { id: 'date', label: 'Date' },
                  { id: 'venue', label: 'Venue' },
                  { id: 'registration', label: 'Registration' },
                  { id: 'participants', label: 'Participants' },
                ].map((t) => (
                  <li key={t.id} className="nav-item" role="presentation">
                    <button
                      type="button"
                      className={`nav-link ${activeTab === t.id ? 'active' : ''}`}
                      onClick={() => setActiveTab(t.id)}
                    >
                      {t.label}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="tab-content mt-3">
                {activeTab === 'date' && (
                  <div className="tab-pane fade show active">
                    <div className="event-card">
                      <div>
                        <h2 className="matrix-text">3rd February</h2>
                        <p>
                          Engage in the <span className="bright">Level-1</span>, the{' '}
                          <span className="bright">Elimination level</span>, to qualify for the next
                          stage.
                        </p>
                      </div>
                      <hr />
                      <div>
                        <h2 className="matrix-text">4th February</h2>
                        <p>
                          Compete in <span className="bright">Level-2</span>, the{' '}
                          <span className="bright">Award-winning level</span>, and secure a
                          top-three position to win.
                        </p>
                      </div>
                    </div>
                    <a
                      href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Techno-Vision&dates=20250203T000000Z/20250204T000000Z&details=Event%20to%20be%20conducted%20in%20the%20AITAM%20clg%20by%20CSE&sf=true&output=xml"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary mt-2"
                    >
                      Save to Calendar
                    </a>
                  </div>
                )}

                {activeTab === 'venue' && (
                  <div className="tab-pane fade show active">
                    <iframe
                      title="AITAM Map"
                      className="w-100"
                      height="350"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.198719766578!2d84.19332522507544!3d18.565077632537125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3c522ff727489b%3A0x7b3a160927cac1e!2sAditya%20Institute%20of%20Technology%20and%20Management!5e0!3m2!1sen!2sin!4v1737393334385!5m2!1sen!2sin"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                )}

                {activeTab === 'registration' && (
                  <div className="tab-pane fade show active">
                    <h2>Registration Fee</h2>
                    <p><strong>CSI Members:</strong> ₹250</p>
                    <p><strong>NON-CSI Members:</strong> ₹300</p>
                    <p>(Includes Participation kit, certificate &amp; lunch)</p>
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={() => { setRegRef(''); setRegErr(''); setRegOpen(true) }}
                    >
                      Register Now
                    </button>
                  </div>
                )}

                {activeTab === 'participants' && (
                  <div className="tab-pane fade show active">
                    <p>Each team can have <strong>2-4 Members</strong>.</p>
                    <p>Each individual should register using the same <strong>Team name</strong>.</p>
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={() => { setRegRef(''); setRegErr(''); setRegOpen(true) }}
                    >
                      Register Now
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contests */}
      <div id="contest" />
      <section className="animate">
        <div className="container shadow" style={{ height: 'fit-content', background: 'white' }}>
          <div className="row">
            <div className="col-sm qr-section">
              <h3>Scan the QR Code</h3>
              <img style={{ maxWidth: '80%', maxHeight: '80%' }} src="/images/qr.png" alt="QR Code" />
            </div>
            <div className="col-sm links-section">
              <h3>Join the Contests</h3>
              {CONTESTS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="btn"
                  onClick={() => setActivePopup(c)}
                >
                  {c.label}
                  <i className="fas fa-arrow-right" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Event Registration Modal (Supabase DB) */}
      {regOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(0,0,0,0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
          onClick={() => setRegOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Techno Vision 2K25 Registration"
        >
          <div
            style={{
              width: 'min(620px, 100%)',
              maxHeight: '92vh',
              overflowY: 'auto',
              background: '#ffffff',
              borderRadius: 10,
              boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex justify-content-between align-items-center px-4 py-3 bg-primary text-white">
              <div>
                <small className="text-white-50 text-uppercase fw-bold">Techno Vision 2K25 · Demo Form</small>
                <h5 className="mb-0 fw-bold">Participant Registration</h5>
              </div>
              <button type="button" className="btn btn-sm btn-light" onClick={() => setRegOpen(false)}>
                Close
              </button>
            </div>
            <div className="p-4">
              {regRef ? (
                <div className="text-center py-3">
                  <div className="text-success fs-1 mb-2"><i className="fas fa-check-circle" /></div>
                  <h4 className="fw-bold">Registration Confirmed</h4>
                  <p className="text-muted">Reference ID: <strong className="text-primary">{regRef}</strong></p>
                  <p className="small text-muted">Team: <strong>{regForm.team_name}</strong> · {regForm.contests.join(', ')}</p>
                  <button type="button" className="btn btn-primary px-4" onClick={() => { setRegRef(''); setRegOpen(false) }}>
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Full Name *</label>
                      <input type="text" className="form-control" required value={regForm.full_name} onChange={(e) => setRegForm({ ...regForm, full_name: e.target.value })} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Roll Number *</label>
                      <input type="text" className="form-control" placeholder="e.g., 22A51A0501" required value={regForm.roll_no} onChange={(e) => setRegForm({ ...regForm, roll_no: e.target.value })} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Email *</label>
                      <input type="email" className="form-control" required value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Mobile *</label>
                      <input type="tel" className="form-control" required value={regForm.mobile} onChange={(e) => setRegForm({ ...regForm, mobile: e.target.value })} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">College Name</label>
                      <input type="text" className="form-control" value={regForm.college_name} onChange={(e) => setRegForm({ ...regForm, college_name: e.target.value })} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Team Name *</label>
                      <input type="text" className="form-control" placeholder="Same name for teammates" required value={regForm.team_name} onChange={(e) => setRegForm({ ...regForm, team_name: e.target.value })} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Membership Type</label>
                      <select className="form-select" value={regForm.membership_type} onChange={(e) => setRegForm({ ...regForm, membership_type: e.target.value })}>
                        <option>CSI Member (₹250)</option>
                        <option>NON-CSI Member (₹300)</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Lunch Preference</label>
                      <select className="form-select" value={regForm.dietary} onChange={(e) => setRegForm({ ...regForm, dietary: e.target.value })}>
                        <option>Vegetarian</option>
                        <option>Non-Vegetarian</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold small d-block">Select Contests</label>
                      <div className="d-flex flex-wrap gap-2">
                        {CONTESTS.map((c) => {
                          const on = regForm.contests.includes(c.label)
                          return (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => toggleContest(c.label)}
                              className={`btn btn-sm ${on ? 'btn-primary' : 'btn-outline-secondary'}`}
                            >
                              {c.label}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                  {regErr && <div className="text-danger small mt-3">{regErr}</div>}
                  <button type="submit" disabled={regSaving} className="btn btn-primary w-100 mt-4 fw-bold">
                    {regSaving ? 'Submitting...' : 'Submit Registration'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Contest Popup Modal */}
      {activePopup && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(0,0,0,0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
          onClick={() => setActivePopup(null)}
        >
          <div
            style={{
              width: 'min(920px, 100%)',
              height: '85vh',
              background: '#ffffff',
              borderRadius: 10,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 16px',
                background: '#0d6efd',
                color: '#fff',
              }}
            >
              <strong>{activePopup.label}</strong>
              <button
                type="button"
                className="btn btn-sm btn-light"
                onClick={() => setActivePopup(null)}
              >
                Close
              </button>
            </div>
            <iframe
              title={activePopup.label}
              src={activePopup.src}
              style={{ flex: 1, width: '100%', border: 0 }}
            />
          </div>
        </div>
      )}

      {/* Prizes & FAQ */}
      <div id="faq" />
      <section className="section-5 animate">
        <div style={{ minWidth: '70%' }} className="faq-section">
          <h3 className="text-center mb-4">Frequently Asked Questions</h3>
          <div className="container text-center mt-5">
            <div className="prize p-4 text-white rounded side-animate-left">
              <h1>Win Upto ₹50,000 in Prizes!</h1>
              <p className="mt-3">Participate in our Coding Contest and seize the glory!</p>
              <a
                href="https://drive.google.com/drive/folders/11T_FbTuO9LWOv5xtbQa6vSUxgcv0LpY_"
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-3 btn-primary"
              >
                More Details
              </a>
            </div>
          </div>

          <div className="container mt-5 side-animate-left">
            <div className="accordion mx-auto" style={{ maxWidth: 800 }}>
              {FAQS.map((f) => {
                const open = openFaq === f.id
                return (
                  <div key={f.id} className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        type="button"
                        className={`accordion-button ${open ? '' : 'collapsed'}`}
                        aria-expanded={open}
                        onClick={() => setOpenFaq(open ? '' : f.id)}
                      >
                        {f.q}
                      </button>
                    </h2>
                    {open && (
                      <div className="accordion-collapse collapse show">
                        <div className="accordion-body">
                          <p>{f.a}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <div id="team" />
      <section className="animate">
        <div className="container containerr text-center">
          <h2 className="text-center mb-4">Team</h2>
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-4 text-center mb-4">
              <div className="card-1 p-3 co-block">
                <img
                  src="/images/pranav.jpg"
                  alt="Kuna Pranav Sai"
                  className="cordinaters img-fluid rounded-circle mx-auto d-block"
                  style={{ width: 200, height: 200, objectFit: 'cover' }}
                />
                <h5 className="mt-3">
                  <a
                    href="https://www.linkedin.com/in/pranav-sai-8a1b71281/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Kuna Pranav Sai
                  </a>
                </h5>
                <p>Student Convenor</p>
                <p><a href="tel:+919704347240">Phone: 97043 47240</a></p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4 text-center mb-4">
              <div className="card-1 p-3 co-block">
                <img
                  src="/images/sanjana.jpg"
                  alt="Tangudu Sai Sanjana"
                  className="cordinaters img-fluid rounded-circle mx-auto d-block"
                  style={{ width: 200, height: 200, objectFit: 'cover' }}
                />
                <h5 className="mt-3">
                  <a
                    href="https://www.linkedin.com/in/sai-sanjana-tangudu-21a0072a3/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Tangudu Sai Sanjana
                  </a>
                </h5>
                <p>Student Co-Convenor</p>
                <p><a href="tel:+919490891479">Phone: 94908 91479</a></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Auto Carousel */}
      <div data-carousel style={{ overflow: 'hidden' }}>
        <div
          data-carousel-track
          style={{
            display: 'flex',
            transition: 'transform 0.55s ease',
            transform: `translateX(-${carouselIdx * 280}px)`,
          }}
        >
          {TEAM_CARDS.map((m) => (
            <div key={m.roll} data-carousel-item style={{ flex: '0 0 280px' }}>
              <div data-card>
                <h5 data-card-title>{m.name}</h5>
                <p data-card-text>Roll No: {m.roll}</p>
                <p data-card-text>{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer id="contact">
        <div className="container lopala">
          <div className="d-flex flex-column flex-md-row" style={{ justifyContent: 'space-between' }}>
            <div className="container col-12 col-md-4 mb-4 mb-md-0 foot sb">
              <img src="/images/aitam-1.png" alt="aitam" className="foot-logo" />
              <div className="logokinda">
                <p>Tekkali - 532 201, Srikakulam Dist., A.P.</p>
                <p><a href="tel:+919704347240">Phone: 97043 47240</a></p>
                <p><a href="tel:+919490891479">Phone: 94908 91479</a></p>
                <p><a href="tel:+919059518937">Phone: 90595 18937</a></p>
                <p>Email: csitechnovision@gmail.com</p>
                <p>Website: <a href="http://adityatekkali.edu.in">adityatekkali.edu.in</a></p>
              </div>
            </div>

            <div className="container col-12 col-md-4 mb-4 mb-md-0 foot">
              <p>Prof. V V Nageswara Rao</p>
              <p>Director, AITAM</p><br />
              <p>Dr AS Srinivasa Rao</p>
              <p>Principal, AITAM</p><br />
              <p>Dr Y Ramesh</p>
              <p>Convener, HOD-CSE, AITAM</p><br />
              <p>Dr T Ravi Kumar</p>
              <p>Coordinator, AITAM</p><br />
              <p>Dr G Nageshwar Rao</p>
              <p>CSI student coordinator, AITAM</p>
            </div>

            <div className="container col-12 col-md-4 foot">
              <p>Shri Budhakar Challapalil</p>
              <p>Chairman</p>
              <p>CSI Hyderabad Chapter</p><br />
              <p>Dr Krishna Prasad</p>
              <p>Vice Chairman</p>
              <p>CSI Hyderabad Chapter</p><br />
              <p>Dr DV Ramana</p>
              <p>Secretary</p>
              <p>CSI Hyderabad Chapter</p><br />
              <p>Dr Srikanth Chintakindi</p>
              <p>CSI Hyderabad Chapter Student Coordinator</p>
            </div>
          </div>

          <div className="geetha">
            <p style={{ color: 'white' }}>
              Developed By{' '}
              <a
                href="https://www.linkedin.com/in/prasanth-kumar-thonangi/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Thonangi Prasanth Kumar
              </a>{' '}
              &apos;CSE&apos; [ 22A51A05J2 ]
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
