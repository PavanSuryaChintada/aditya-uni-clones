import { useEffect, useRef, useState } from 'react'
import { supabase } from './lib/supabase'

const ROTATE_MS = 6000

const APPS = [
  {
    slug: 'aura',
    name: 'Aura',
    tag: 'Productivity',
    role: 'AI Assistant',
    accent: '#0C3E7E',
    icon: 'auto_awesome',
    logo: '/images/aura.png',
    play: 'https://play.google.com/store/apps/details?id=com.adityauniversity.aura',
    appstore: '',
    blurb:
      'AI assistant for learning, research, presentations, and everyday productivity. Built to help students, faculty, and professionals get answers faster.',
    rows: [
      ['auto_awesome', 'Ask anything'],
      ['mic', 'Voice input'],
      ['history', 'Chat history'],
    ],
    type: 'chat',
    meText: 'Summarise unit 3 for me',
    aiText: 'Sure — here are the four key ideas…',
    feats: [
      'AI-powered conversations and instant answers',
      'Create presentations from simple prompts',
      'Voice input with on-device speech recognition',
    ],
  },
  {
    slug: 'techtrack',
    name: 'TechTrack',
    tag: 'Tracking',
    role: 'Student Monitoring',
    accent: '#263238',
    icon: 'insights',
    logo: '/images/techtrack.png',
    play: 'https://play.google.com/store/apps/details?id=com.adityauniversity.techtrack',
    appstore: '',
    blurb:
      'Attendance, coding progress and contest performance in one place — so you always know where you stand.',
    rows: [
      ['fact_check', 'Attendance 86%'],
      ['code', '142 problems'],
      ['trophy', 'Contest rank'],
    ],
    type: 'bars',
    bars: [
      { label: 'Attendance', value: '86%', width: '86%' },
      { label: 'Problems', value: '142', width: '64%' },
      { label: 'Contests', value: '7', width: '38%' },
    ],
    feats: [
      'Attendance and session history',
      'Coding problem progress by difficulty',
      'Contest results and rankings',
    ],
  },
  {
    slug: 'echo',
    name: 'ECHO',
    tag: 'Communication',
    role: 'Communication Improvement',
    accent: '#B8912F',
    icon: 'headphones',
    logo: '/images/echo.png',
    play: 'https://play.google.com/store/apps/details?id=com.adityauniversity.echo',
    appstore: '',
    blurb:
      'Listening, speaking, reading and writing practice with structured levels and instant feedback on every attempt.',
    rows: [
      ['headphones', 'Listening drill'],
      ['mic', 'Speaking test'],
      ['menu_book', 'Reading set'],
    ],
    type: 'wave',
    heights: [26, 44, 18, 52, 32, 58, 24, 40, 14, 48, 30, 20],
    feats: [
      'Guided practice across all four skills',
      'Instant scoring on speaking tasks',
      'Level-wise progress tracking',
    ],
  },
  {
    slug: 'dotlens',
    name: 'DoT Lens',
    tag: 'Student Insights',
    role: 'Student Monitoring',
    accent: '#8d6e63',
    icon: 'auto_awesome',
    logo: '/images/dotlens-icon.png',
    play: 'https://play.google.com/store/apps/details?id=com.adityauniversity.dotlens',
    appstore: '',
    blurb:
      'A smart student monitoring app that helps teachers and parents understand student progress, performance, attendance, and overall academic activity.',
    rows: [
      ['school', 'Teacher Insights'],
      ['family_restroom', 'Parent Updates'],
      ['insights', 'Student Progress'],
    ],
    type: 'chat',
    meText: 'How is the student doing?',
    aiText:
      'Here’s the latest student update — attendance, academic progress, and activity are all looking good.',
    feats: [
      "Keeps parents informed about their child's attendance and performance",
      'View student progress, activity, and important updates in one place',
    ],
  },
  {
    slug: 'pathchecker',
    name: 'Path Checker',
    tag: 'Bus Tracking',
    role: 'Student Bus Tracking',
    accent: '#607d8b',
    icon: 'directions_bus',
    logo: '/images/path_checker.png',
    play: '',
    appstore: '',
    blurb:
      'Track student buses in real time and stay updated on bus routes, locations, and student transportation.',
    rows: [
      ['directions_bus', 'Bus Tracking'],
      ['location_on', 'Live Location'],
      ['route', 'Bus Route'],
    ],
    type: 'bars',
    bars: [
      { label: 'Bus Location', value: 'Live', width: '86%' },
      { label: 'Route Progress', value: '64%', width: '64%' },
      { label: 'Students', value: 'On Bus', width: '78%' },
    ],
    feats: [
      'Real-time student bus tracking',
      'View bus locations and routes',
      'Monitor student transportation status',
    ],
  },
  {
    slug: 'hostel',
    name: 'Hostel',
    tag: 'Attendance Tracking',
    role: 'Student Attendance Tracking',
    accent: '#424242',
    icon: 'apartment',
    logo: '',
    play: '',
    appstore: '',
    blurb:
      'Track student hostel attendance and monitor daily attendance records in one place.',
    rows: [
      ['fact_check', 'Attendance'],
      ['groups', 'Students'],
      ['calendar_month', 'Daily Records'],
    ],
    type: 'bars',
    bars: [
      { label: 'Morning Attendance', value: '92%', width: '92%' },
      { label: 'Evening Attendance', value: '88%', width: '88%' },
      { label: 'Records Updated', value: 'Daily', width: '74%' },
    ],
    feats: [
      'Track daily student hostel attendance',
      'View attendance records and student status',
      'Monitor morning and evening attendance',
    ],
  },
]

function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.99 1.02-3.15-.98.04-2.17.65-2.87 1.48-.63.73-1.18 1.91-1.03 3.04 1.1.08 2.2-.55 2.88-1.37z" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35m13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27m3.35-4.31c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31M6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z" />
    </svg>
  )
}

function App() {
  const [current, setCurrent] = useState(0)
  const [clock, setClock] = useState('11:35')
  const [tickKey, setTickKey] = useState(0)
  const [modal, setModal] = useState(null) // { type: 'privacy'|'terms'|'delete', app }
  const [delId, setDelId] = useState('')
  const [delReason, setDelReason] = useState('')
  const [delStatus, setDelStatus] = useState({ text: '', isError: false })
  const [delLoading, setDelLoading] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    const updateClock = () => {
      const d = new Date()
      const h = d.getHours() % 12 || 12
      setClock(`${h}:${String(d.getMinutes()).padStart(2, '0')}`)
    }
    updateClock()
    const id = setInterval(updateClock, 30000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const restart = () => {
      clearInterval(timerRef.current)
      timerRef.current = setInterval(() => {
        setCurrent((prev) => (prev + 1) % APPS.length)
        setTickKey((k) => k + 1)
      }, ROTATE_MS)
    }
    restart()

    const onVis = () => {
      if (document.hidden) clearInterval(timerRef.current)
      else restart()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      clearInterval(timerRef.current)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const el = e.target
          const sibs = [...el.parentElement.querySelectorAll('.rise')]
          el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 5) * 70}ms`
          el.classList.add('seen')
          io.unobserve(el)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    )
    document.querySelectorAll('.rise').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const selectApp = (idx) => {
    setCurrent(idx)
    setTickKey((k) => k + 1)
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % APPS.length)
      setTickKey((k) => k + 1)
    }, ROTATE_MS)
  }

  const handleDeleteSubmit = async (e) => {
    e.preventDefault()
    setDelStatus({ text: '', isError: false })
    if (!delId.trim()) {
      setDelStatus({ text: 'Please enter your Roll Number or University Email.', isError: true })
      return
    }
    setDelLoading(true)
    try {
      const { error } = await supabase.from('apps_delete_requests').insert({
        app_slug: modal.app.slug,
        app_name: modal.app.name,
        identifier: delId.trim(),
        reason: delReason.trim() || null,
      })
      if (error) throw error
      setDelStatus({
        text: `Your ${modal.app.name} account deletion request has been logged.`,
        isError: false,
      })
      setDelId('')
      setDelReason('')
    } catch (err) {
      setDelStatus({
        text: err.message || 'Could not submit request. Please try again.',
        isError: true,
      })
    } finally {
      setDelLoading(false)
    }
  }

  const activeApp = APPS[current]

  return (
    <>
      <div className="brandrule" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <header>
        <div className="shell navrow">
          <a className="brand" href="#top" aria-label="Aditya University — home">
            <img src="/images/AUS.png" alt="Aditya University" className="logo" />
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="shell herogrid">
            <div>
              <p className="eyebrow rise seen">One campus</p>
              <h1>
                <span className="reveal">
                  <span style={{ animationDelay: '.05s' }}>Your</span>
                </span>{' '}
                <span className="reveal">
                  <span style={{ animationDelay: '.17s' }}>campus,</span>
                </span>
                <br />
                <span className="reveal">
                  <span style={{ animationDelay: '.29s' }}>in</span>
                </span>{' '}
                <span className="reveal">
                  <span style={{ animationDelay: '.41s' }}>your</span>
                </span>{' '}
                <span className="reveal">
                  <span style={{ animationDelay: '.53s' }}>
                    <em>pocket</em>.
                  </span>
                </span>
                <span className="caret" />
              </h1>
              <p className="lede rise seen">
                Timetables, deadlines, wellbeing check-ins and the gym schedule — built by
                Aditya for Aditya students, and connected to the same portal you already
                log in to.
              </p>

              <div className="statline rise seen">
                <div>
                  <b>12,400+</b>
                  <span>Active students</span>
                </div>
                <div>
                  <b>4.7</b>
                  <span>Average rating</span>
                </div>
                <div>
                  <b>iOS · Android</b>
                  <span>Available on</span>
                </div>
              </div>
            </div>

            <div className="stage rise seen">
              <div className="glow" style={{ background: activeApp.accent }} />
              <div className="phone">
                <div className="screen">
                  <div className="statusbar">
                    <span>{clock}</span>
                    <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <span className="sigs">
                        <i />
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="batt">
                        <i />
                      </span>
                    </span>
                  </div>

                  {APPS.map((a, idx) => (
                    <div
                      key={a.slug}
                      className={`card-face ${idx === current ? 'on' : ''}`}
                      style={{ '--accent': a.accent }}
                    >
                      <div
                        className="face-icon"
                        style={{
                          background: a.logo ? '#fff' : a.accent,
                          border: a.logo ? '1px solid var(--line)' : 'none',
                        }}
                      >
                        {a.logo ? (
                          <img src={a.logo} alt="" />
                        ) : (
                          <span className="material-symbols-outlined">{a.icon}</span>
                        )}
                      </div>
                      <h4>{a.name}</h4>
                      <p className="role">{a.role}</p>
                      {a.rows.map(([icon, label]) => (
                        <div className="rowline" key={label}>
                          <span className="material-symbols-outlined">{icon}</span>
                          <span>{label}</span>
                        </div>
                      ))}
                      <div className="live">
                        {a.type === 'chat' && (
                          <>
                            <div className="bubble me">{a.meText}</div>
                            <div className="bubble ai">{a.aiText}</div>
                            <div className="typing">
                              <i />
                              <i />
                              <i />
                            </div>
                          </>
                        )}
                        {a.type === 'bars' && (
                          <div className="bars">
                            {a.bars.map((b) => (
                              <div className="bar" key={b.label}>
                                <b>
                                  {b.label}
                                  <span>{b.value}</span>
                                </b>
                                <div className="tr">
                                  <i style={{ '--w': b.width }} />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                        {a.type === 'wave' && (
                          <>
                            <div className="wave">
                              {a.heights.map((h, i) => (
                                <i
                                  key={i}
                                  style={{ '--h': `${h}px`, animationDelay: `${i * 70}ms` }}
                                />
                              ))}
                            </div>
                            <p className="wavecap">Listening · 00:12</p>
                          </>
                        )}
                      </div>
                    </div>
                  ))}

                  <div className="tabbar" style={{ '--tabc': activeApp.accent }}>
                    <span className="material-symbols-outlined act">home</span>
                    <span className="material-symbols-outlined">search</span>
                    <span className="material-symbols-outlined">bookmark</span>
                    <span className="material-symbols-outlined">person</span>
                    <span className="dot" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="shell">
            <div className="selector">
              <div className="seltrack" role="tablist" aria-label="Choose an app">
                {APPS.map((a, idx) => (
                  <button
                    key={idx === current ? `${a.slug}-${tickKey}` : a.slug}
                    type="button"
                    role="tab"
                    aria-label={a.name}
                    aria-selected={idx === current}
                    data-state={idx < current ? 'done' : idx === current ? 'run' : 'idle'}
                    style={{ '--seg': a.accent }}
                    onClick={() => selectApp(idx)}
                  />
                ))}
              </div>
              <div className="sellabels" aria-hidden="true">
                {APPS.map((a, idx) => (
                  <span key={a.slug} className={idx === current ? 'on' : ''}>
                    {a.tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="apps" id="apps">
          <div className="shell">
            <div className="sechead rise">
              <p className="eyebrow">The suite</p>
              <h2>Built for the way you actually study.</h2>
              <p>
                Each app does one job properly. Use one, or use all three — they share the
                same login.
              </p>
            </div>
            <div className="grid">
              {APPS.map((a) => (
                <article
                  key={a.slug}
                  className="app rise"
                  style={{ '--accent': a.accent }}
                >
                  <div className="crown">
                    {a.logo ? (
                      <img className="mark" src={a.logo} alt="" aria-hidden="true" />
                    ) : (
                      <span className="material-symbols-outlined mark" aria-hidden="true">
                        {a.icon}
                      </span>
                    )}
                    <div className={`ico ${a.logo ? 'haslogo' : ''}`}>
                      {a.logo ? (
                        <img src={a.logo} alt={`${a.name} logo`} />
                      ) : (
                        <span className="material-symbols-outlined">{a.icon}</span>
                      )}
                    </div>
                    <h3>{a.name}</h3>
                    <p className="role">{a.role}</p>
                  </div>

                  <div className="body">
                    <p>{a.blurb}</p>
                    <ul className="feat">
                      {a.feats.map((f) => (
                        <li key={f}>
                          <span className="material-symbols-outlined">circle</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="applinks">
                    <button
                      type="button"
                      className="applink"
                      onClick={() => setModal({ type: 'privacy', app: a })}
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        shield
                      </span>
                      Privacy Policy
                    </button>
                    <button
                      type="button"
                      className="applink"
                      onClick={() => setModal({ type: 'terms', app: a })}
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        description
                      </span>
                      Terms of Service
                    </button>
                    <button
                      type="button"
                      className="applink danger"
                      onClick={() => {
                        setDelStatus({ text: '', isError: false })
                        setModal({ type: 'delete', app: a })
                      }}
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        person_remove
                      </span>
                      Delete Account
                    </button>
                  </div>

                  <div className="stores">
                    <span className="store soon" aria-disabled="true">
                      <AppleIcon />
                      <span className="txt">
                        <small>Coming soon</small>
                        <b>App Store</b>
                      </span>
                    </span>
                    {a.play ? (
                      <a
                        className="store"
                        href={a.play}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Get ${a.name} on Google Play`}
                      >
                        <PlayIcon />
                        <span className="txt">
                          <small>Get it on</small>
                          <b>Google Play</b>
                        </span>
                      </a>
                    ) : (
                      <span className="store soon" aria-disabled="true">
                        <PlayIcon />
                        <span className="txt">
                          <small>Coming soon</small>
                          <b>Google Play</b>
                        </span>
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="brandrule" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="shell footinner">
          <p className="fnote">&copy; 2026 Aditya University. Surampalem, Andhra Pradesh.</p>
        </div>
      </footer>

      {modal && (
        <div className="apps-modal-backdrop" onClick={() => setModal(null)}>
          <div className="apps-modal" onClick={(e) => e.stopPropagation()}>
            <div className="apps-modal-head">
              <h3>
                {modal.app.name} —{' '}
                {modal.type === 'privacy'
                  ? 'Privacy Policy'
                  : modal.type === 'terms'
                  ? 'Terms of Service'
                  : 'Delete Account'}
              </h3>
              <button
                type="button"
                className="apps-modal-close"
                onClick={() => setModal(null)}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            {modal.type === 'privacy' && (
              <p className="apps-modal-text">
                {modal.app.name} collects only the academic and profile data required to
                provide campus services for Aditya University students and staff. Data is
                never sold or shared with third-party advertisers.
              </p>
            )}

            {modal.type === 'terms' && (
              <p className="apps-modal-text">
                Access to {modal.app.name} is restricted to authorized Aditya University
                students, faculty, and staff. Users must comply with the university IT and
                academic integrity policies.
              </p>
            )}

            {modal.type === 'delete' && (
              <form onSubmit={handleDeleteSubmit}>
                <p className="apps-modal-text">
                  Submit your Roll Number or University Email to request deletion of your{' '}
                  {modal.app.name} account.
                </p>
                {delStatus.text && (
                  <div
                    className={`apps-modal-alert ${
                      delStatus.isError ? 'is-error' : 'is-success'
                    }`}
                  >
                    {delStatus.text}
                  </div>
                )}
                <input
                  type="text"
                  className="apps-modal-input"
                  placeholder="Roll Number or University Email"
                  value={delId}
                  onChange={(e) => setDelId(e.target.value)}
                  required
                />
                <textarea
                  className="apps-modal-input"
                  rows="3"
                  placeholder="Reason (Optional)"
                  value={delReason}
                  onChange={(e) => setDelReason(e.target.value)}
                />
                <button
                  type="submit"
                  className="apps-modal-submit"
                  disabled={delLoading}
                >
                  {delLoading ? 'Submitting...' : 'Submit Deletion Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default App
