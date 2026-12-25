import { useState } from 'react'
import { supabase } from './lib/supabase'

const GENERAL_RULES = [
  'This is a racing event, so the fastest and most balanced robot will win.',
  'A team can consist of a maximum of 4 members and a minimum of 2 members.',
  'Robots must comply with the given specifications; any deviation will result in disqualification.',
  'Hand touches: Each team is allowed three hand touches during the race. After a hand touch, the robot must restart from the last checkpoint.',
  'No charging terminals will be provided at the venue; teams must bring charged batteries.',
  'The arena layout may be modified before any round begins.',
  'If a robot goes off track, it will be placed back at the previous checkpoint crossed.',
  "Judges' decisions are final and binding; arguments with judges may lead to disqualification.",
  'The robot must not damage the arena.',
]

const ROBOT_SPECS = [
  'Readymade toy cars are not allowed.',
  'The maximum dimensions: 250 mm x 250 mm x 250 mm (L x B x H).',
  'Maximum weight: 3 kg (with a 10% tolerance allowed).',
  'Power source must be onboard (mounted on the robot).',
  'Wireless robots are only allowed.',
  'If using an RF wireless controller, it must have dual frequency to prevent signal interference.',
  "The wired controller's cable must be at least 15 meters long and should remain slack during the race.",
  'The maximum voltage allowed for powering the robot is 24V.',
]

const GAMEPLAY_RULES = [
  'If a robot falls from the bridge, it will be placed back at the previous checkpoint, with a penalty.',
  'Open to all regular students with a valid student ID from their respective educational institutes.',
  'If a robot is damaged or dismantled during the race, the participant will get one timeout (with a penalty) to repair it. The next participant will play during this time.',
  'Only one timeout is allowed per participant, and repairs must be done without mentor assistance.',
  'Each participant gets 5 minutes of arena time.',
  'Maximum 3 attempts are allowed within these 5 minutes.',
  'The better score from two successful attempts will be considered.',
  'If the total race time exceeds 8 minutes, the participant will be disqualified.',
  'No adjustments to the robot are allowed once the race begins.',
]

const COORDINATORS = [
  { name: 'P. Ashok, ', role: 'Technical Mentor', sub: 'Faculty Coordinator Robot Race 2025', phone: '+91 6304881946' },
  { name: 'V. Govardhan, III ECE', role: 'Student Coordinator', sub: '', phone: '+91 7569106186' },
  { name: 'K. Durga Prasad, III ECE', role: 'Student Coordinator', sub: '', phone: '+91 837467622' },
  { name: 'G.Ashok, EEE', role: 'Assistant prof', sub: '', phone: '+91 9398096890' },
]

export default function App() {
  const [regOpen, setRegOpen] = useState(false)
  const [form, setForm] = useState({
    team_name: '',
    leader_name: '',
    leader_roll_no: '',
    leader_email: '',
    leader_mobile: '',
    college_name: 'AITAM, Tekkali',
    branch_year: 'ECE - III Year',
    team_size: 4,
    member_names: '',
    robot_name: '',
    control_type: 'RF Wireless (Dual Frequency)',
    battery_voltage: '12V LiPo',
    weight_kg: '',
    notes: '',
  })
  const [saving, setSaving] = useState(false)
  const [refCode, setRefCode] = useState('')
  const [err, setErr] = useState('')

  function openReg() {
    setErr('')
    setRefCode('')
    setRegOpen(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setErr('')
    if (!form.team_name.trim() || !form.leader_name.trim() || !form.leader_roll_no.trim() || !form.leader_email.includes('@')) {
      setErr('Please fill team name, leader name, roll number, and valid email.')
      return
    }
    setSaving(true)
    const ref = `ROBO-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      const { error } = await supabase.from('aitam_roborace_registrations').insert({
        team_ref: ref,
        team_name: form.team_name.trim(),
        leader_name: form.leader_name.trim(),
        leader_roll_no: form.leader_roll_no.trim().toUpperCase(),
        leader_email: form.leader_email.trim().toLowerCase(),
        leader_mobile: form.leader_mobile.trim(),
        college_name: form.college_name.trim() || 'AITAM, Tekkali',
        branch_year: form.branch_year.trim() || null,
        team_size: Number(form.team_size),
        member_names: form.member_names.trim() || null,
        robot_name: form.robot_name.trim() || null,
        control_type: form.control_type,
        battery_voltage: form.battery_voltage,
        weight_kg: form.weight_kg.trim() || null,
        notes: form.notes.trim() || null,
      })
      if (error) throw error
      setRefCode(ref)
    } catch (error) {
      setErr(error.message || 'Could not submit registration. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      {/* ================= HERO SECTION ================= */}
      <section className="rr-hero-section" id="home">
        <header className="rr-nav-wrap">
          <div className="rr-nav">
            <img
              src="/assets/icons/aitamT.jpg"
              alt="AITAM"
              style={{ width: 136, height: 'auto', borderRadius: 7 }}
            />
            <nav className="rr-nav-links" aria-label="Primary navigation">
              <a href="#home" className="is-home">Home</a>
              <a href="#about">About</a>
              <a href="#rules">Timeline</a>
              <a href="#rules">Rules?</a>
              <a href="#contact">Contact</a>
            </nav>
            <button type="button" className="rr-btn" onClick={openReg}>
              REGISTER
            </button>
          </div>
        </header>

        {/* Floating 4 corner robot mascots */}
        <div className="rr-hero-corner" aria-hidden="true">
          <img src="/assets/hero/herotl.png" alt="" className="rr-tl rr-float-l" />
          <img src="/assets/hero/herotr.png" alt="" className="rr-tr rr-float-r" />
          <img src="/assets/hero/lefthero.png" alt="" className="rr-bl rr-float-l" />
          <img src="/assets/hero/righthero.png" alt="" className="rr-br rr-float-r" />
        </div>

        {/* Center hero stack */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: '1.5rem 20px 0',
          }}
        >
          <div
            style={{
              boxShadow: '0 0 10px #20105b',
              background: '#000',
              border: '1px solid #fff',
              borderRadius: 45,
              padding: '8px 20px',
              marginBottom: '1.2rem',
            }}
          >
            <p style={{ margin: 0, fontSize: '0.95rem', letterSpacing: '0.03em' }}>
              Organized by ECE &amp; EEE
            </p>
          </div>

          <img
            src="/assets/hero/title-aitam-tech.png"
            alt="AITAM TECH"
            className="rr-glow"
            style={{ maxWidth: 'min(760px, 92vw)', height: 'auto', margin: '0.6rem auto' }}
          />
          <img
            src="/assets/hero/title-robot-race.png"
            alt="ROBOT RACE 2025"
            className="rr-glow"
            style={{ maxWidth: 'min(880px, 95vw)', height: 'auto', margin: '0.6rem auto 1.4rem' }}
          />

          <p
            style={{
              maxWidth: 780,
              margin: '0 auto 1.6rem',
              fontSize: '1.2rem',
              lineHeight: 1.6,
              fontWeight: 500,
              textShadow: '0 2px 10px rgba(0,0,0,0.7)',
            }}
          >
            AITAM Tech Robot Race 2025 is an exciting robotics competition that challenges
            participants to design, build, and race their manually controlled robots. The event
            tests the speed, agility, and stability of robots as they navigate a dynamic
            obstacle-filled track. It is an excellent opportunity for students to showcase their
            technical skills, problem-solving abilities, and teamwork in a highly competitive
            environment.
          </p>

          <button
            type="button"
            className="rr-btn"
            style={{ padding: '15px 32px', fontSize: 16 }}
            onClick={openReg}
          >
            REGISTER -&gt;
          </button>
        </div>
      </section>

      {/* ================= STARFIELD CONTENT SECTIONS ================= */}
      <main className="rr-starfield" id="about" style={{ textAlign: 'center' }}>
        <h2 className="rr-section-heading">OBJECTIVES</h2>
        <div className="rr-card">
          <img src="/assets/robotimg/objectives.png" alt="Objectives Robot" className="rr-card-img" />
          <div className="rr-card-body" style={{ textAlign: 'center', fontSize: '1.08rem', lineHeight: 1.85 }}>
            <span style={{ color: '#aa40fa' }}>[MISSION DIRECTIVE]:</span> The primary goal of the
            competition is to build a high-performance racing robot that can successfully complete
            the course in the shortest possible time while overcoming various obstacles. Teams must
            ensure their robots adhere to the given specifications and demonstrate precision, speed,
            and balance throughout the race.
          </div>
        </div>

        <h2 className="rr-section-heading">TASKS</h2>
        <div className="rr-card">
          <img src="/assets/robotimg/tasks.png" alt="Tasks" className="rr-card-img" />
          <div className="rr-card-body">
            <p><span style={{ color: '#aa40fa' }}>⚡</span> Only robots built as per the given specifications will be allowed to participate.</p>
            <p><span style={{ color: '#aa40fa' }}>⚡</span> The competition rounds will be determined based on the number of participating teams.</p>
            <p><span style={{ color: '#aa40fa' }}>⚡</span> The robot that scores the maximum points will be declared the winner.</p>
          </div>
        </div>

        <div id="rules" />
        <h2 className="rr-section-heading">GENERAL RULES</h2>
        <div className="rr-card">
          <img src="/assets/robotimg/rules.png" alt="Rules Robot" className="rr-card-img" />
          <div className="rr-card-body">
            {GENERAL_RULES.map((rule, idx) => (
              <p key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, margin: '0.85rem 0' }}>
                <img
                  src={`/assets/numbers/${idx + 1}.png`}
                  alt={`${idx + 1}`}
                  style={{ width: 20, height: 20, marginTop: 4, flexShrink: 0 }}
                />
                <span>{rule}</span>
              </p>
            ))}
          </div>
        </div>

        <h2 className="rr-section-heading">ROBOT SPECIFICATIONS</h2>
        <div className="rr-card">
          <img src="/assets/robotimg/robot.png" alt="Robot Specs" className="rr-card-img" />
          <div className="rr-card-body">
            {ROBOT_SPECS.map((spec, idx) => (
              <p key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, margin: '0.85rem 0' }}>
                <img
                  src="/assets/icons/setting.png"
                  alt=""
                  style={{ width: 20, height: 20, marginTop: 4, flexShrink: 0 }}
                />
                <span>{spec}</span>
              </p>
            ))}
          </div>
        </div>

        <h2 className="rr-section-heading">ARENA SPECIFICATIONS</h2>
        <div className="rr-card">
          <img src="/assets/robotimg/arena.png" alt="Arena" className="rr-card-img" />
          <div className="rr-card-body">
            <p>🏁 Track width: Minimum 30 cm, Maximum 60 cm.</p>
            <p>🏁 The track surface may be uneven.</p>
            <p>🏁 The arena may have abrupt angles (not exceeding 30°).</p>
            <p>🏁 The track will include obstacles such as:</p>
            <ul style={{ margin: '0.5rem 0 0', paddingLeft: 24 }}>
              <li>Switch gates</li>
              <li>Speed breakers</li>
              <li>Marble pit</li>
              <li>Rotating disk</li>
              <li>Seesaw</li>
            </ul>
          </div>
        </div>

        <h2 className="rr-section-heading">GAMEPLAY RULES</h2>
        <div className="rr-card">
          <img src="/assets/robotimg/rules (2).png" alt="Gameplay" className="rr-card-img" />
          <div className="rr-card-body">
            {GAMEPLAY_RULES.map((rule, idx) => (
              <p key={idx} style={{ margin: '0.8rem 0' }}>🎮 {rule}</p>
            ))}
          </div>
        </div>

        <h2 className="rr-section-heading">ELIGIBILITY</h2>
        <div className="rr-card">
          <div className="rr-card-body" style={{ textAlign: 'center' }}>
            Open to all regular students with a valid student ID from their respective educational institutes.
          </div>
        </div>

        <h2 className="rr-section-heading">PERKS</h2>
        <div style={{ maxWidth: 960, margin: '1rem auto', padding: '1rem', fontFamily: "'Courier New', monospace" }}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: '2rem', flexWrap: 'wrap' }}>
            <div className="rr-perk is-silver">
              <img src="/assets/robotimg/silver.png" alt="Second Prize" style={{ width: 96, marginBottom: 14, filter: 'drop-shadow(0 0 10px rgba(192,192,192,0.8))' }} />
              <p style={{ color: '#e0e0e0', fontSize: '1.15rem', fontWeight: 700, margin: '8px 0' }}>Second Prize</p>
              <p style={{ fontSize: '1.45rem', fontWeight: 700, color: 'silver', border: '1px solid silver', padding: '8px 16px', borderRadius: 10 }}>₹5,000</p>
            </div>

            <div className="rr-perk is-gold">
              <img src="/assets/robotimg/gold.png" alt="First Prize" style={{ width: 132, marginBottom: 14, filter: 'drop-shadow(0 0 14px rgba(255,215,0,0.85))' }} />
              <p style={{ color: '#ffd700', fontSize: '1.45rem', fontWeight: 700, margin: '8px 0' }}>First Prize</p>
              <p style={{ fontSize: '1.9rem', fontWeight: 700, color: '#FFD700', border: '1px solid #FFD700', padding: '10px 20px', borderRadius: 10, boxShadow: '0 0 18px rgba(255,215,0,0.35)' }}>₹8,000</p>
            </div>

            <div className="rr-perk is-bronze">
              <img src="/assets/robotimg/bronze.png" alt="Best Innovative Design" style={{ width: 96, marginBottom: 14, filter: 'drop-shadow(0 0 10px rgba(205,127,50,0.8))' }} />
              <p style={{ color: '#cd7f32', fontSize: '1.15rem', fontWeight: 700, margin: '8px 0' }}>Best Innovative Design</p>
              <p style={{ fontSize: '1.45rem', fontWeight: 700, color: '#CD7F32', border: '1px solid #CD7F32', padding: '8px 16px', borderRadius: 10 }}>₹2,000</p>
            </div>
          </div>

          <p
            style={{
              margin: '2rem auto 0',
              color: '#4caf50',
              fontSize: '1.15rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: 1,
              textShadow: '0 0 15px rgba(76,175,80,0.7)',
              background: 'rgba(74,20,140,0.2)',
              padding: '12px 18px',
              borderRadius: 10,
            }}
          >
            Certificate of Participation for all those who successfully participated
          </p>
        </div>

        <div id="contact" />
        <h2 className="rr-section-heading">CONTACT</h2>
        <div className="rr-card">
          <div className="rr-card-body">
            {COORDINATORS.map((c) => (
              <p key={c.phone} style={{ margin: '1.1rem 0' }}>
                <span style={{ color: '#aa40fa' }}>📞</span> {c.name}
                {c.sub ? (
                  <>
                    <strong style={{ color: '#ffeb3b' }}>{c.role}</strong>
                    <br />
                    {c.sub}
                  </>
                ) : (
                  <>
                    <br />
                    <strong style={{ color: '#ffeb3b' }}>{c.role}</strong>
                  </>
                )}
                <br />
                <strong style={{ color: '#4caf50' }}>{c.phone}</strong>
              </p>
            ))}
          </div>
        </div>
      </main>

      <footer style={{ background: '#000', color: '#fff', textAlign: 'center', padding: '1rem', fontSize: 14 }}>
        Designed &amp; Developed by Shareen @ Developers Club
      </footer>

      {/* ================= REGISTER MODAL (SUPABASE DB) ================= */}
      {regOpen && (
        <div
          className="rr-backdrop"
          onClick={() => setRegOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Robot Race 2025 Registration"
        >
          <div className="rr-modal" onClick={(e) => e.stopPropagation()}>
            <div className="rr-modal-head">
              <div>
                <div style={{ fontSize: 11, color: '#d8b4fe', letterSpacing: '0.14em' }}>
                  AITAM TECH · DEMO FORM
                </div>
                <strong style={{ fontSize: 18 }}>ROBOT RACE 2025 REGISTRATION</strong>
              </div>
              <button
                type="button"
                onClick={() => setRegOpen(false)}
                style={{ background: 'rgba(255,255,255,0.12)', border: 'none', color: '#fff', borderRadius: 6, padding: '6px 11px', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            <div className="rr-modal-body">
              {refCode ? (
                <div style={{ textAlign: 'center', padding: '18px 8px' }}>
                  <div style={{ fontSize: 44, marginBottom: 8 }}>🏆</div>
                  <h3 style={{ margin: '0 0 8px', color: '#4caf50' }}>TEAM REGISTERED!</h3>
                  <p style={{ color: '#e2e8f0' }}>
                    Reference ID: <strong style={{ color: '#aa40fa' }}>{refCode}</strong>
                  </p>
                  <p style={{ fontSize: 13, color: '#94a3b8' }}>
                    Team: {form.team_name} · Leader: {form.leader_name}
                  </p>
                  <button type="button" className="rr-btn" onClick={() => setRegOpen(false)}>
                    DONE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                  <div className="rr-grid">
                    <label className="rr-field">
                      Team Name *
                      <input type="text" required value={form.team_name} onChange={(e) => setForm({ ...form, team_name: e.target.value })} placeholder="e.g., CyberRacers" />
                    </label>
                    <label className="rr-field">
                      Robot Name
                      <input type="text" value={form.robot_name} onChange={(e) => setForm({ ...form, robot_name: e.target.value })} placeholder="e.g., VoltX" />
                    </label>
                    <label className="rr-field">
                      Leader Name *
                      <input type="text" required value={form.leader_name} onChange={(e) => setForm({ ...form, leader_name: e.target.value })} />
                    </label>
                    <label className="rr-field">
                      Leader Roll No *
                      <input type="text" required placeholder="e.g., 22A51A0401" value={form.leader_roll_no} onChange={(e) => setForm({ ...form, leader_roll_no: e.target.value })} />
                    </label>
                    <label className="rr-field">
                      Email *
                      <input type="email" required value={form.leader_email} onChange={(e) => setForm({ ...form, leader_email: e.target.value })} />
                    </label>
                    <label className="rr-field">
                      Mobile *
                      <input type="tel" required placeholder="+91 9876543210" value={form.leader_mobile} onChange={(e) => setForm({ ...form, leader_mobile: e.target.value })} />
                    </label>
                    <label className="rr-field">
                      College Name
                      <input type="text" value={form.college_name} onChange={(e) => setForm({ ...form, college_name: e.target.value })} />
                    </label>
                    <label className="rr-field">
                      Team Size (2–4)
                      <select value={form.team_size} onChange={(e) => setForm({ ...form, team_size: Number(e.target.value) })}>
                        <option value={2}>2 Members</option>
                        <option value={3}>3 Members</option>
                        <option value={4}>4 Members</option>
                      </select>
                    </label>
                    <label className="rr-field">
                      Control Type
                      <select value={form.control_type} onChange={(e) => setForm({ ...form, control_type: e.target.value })}>
                        <option>RF Wireless (Dual Frequency)</option>
                        <option>Bluetooth / Wi-Fi Wireless</option>
                        <option>Wired (15m slack cable)</option>
                      </select>
                    </label>
                    <label className="rr-field">
                      Battery Voltage (max 24V)
                      <input type="text" value={form.battery_voltage} onChange={(e) => setForm({ ...form, battery_voltage: e.target.value })} />
                    </label>
                  </div>

                  <label className="rr-field">
                    Other Team Members (comma separated)
                    <input type="text" value={form.member_names} onChange={(e) => setForm({ ...form, member_names: e.target.value })} placeholder="Member 2, Member 3, Member 4" />
                  </label>

                  {err && <div style={{ color: '#f87171', fontSize: 13 }}>{err}</div>}

                  <button type="submit" disabled={saving} className="rr-btn" style={{ width: '100%', padding: '13px', marginTop: 4 }}>
                    {saving ? 'TRANSMITTING...' : 'SUBMIT REGISTRATION ->'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
