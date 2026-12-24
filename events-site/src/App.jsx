import { useEffect, useMemo, useState } from 'react'
import { supabase } from './lib/supabase'

const FALLBACK_EVENTS = [
  {
    id: 'evt-veda',
    title: 'VEDA - National Level Tech Fest',
    tagline: 'Think. Create. Present. Innovate. Inspire.',
    category: 'Technology',
    event_date: '2026-09-11',
    location: 'Aditya University Campus, Surampalem, Andhra Pradesh',
    location_type: 'In-person',
    portal_url: 'https://veda.adityauniversity.in/',
    image_url:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    price: 'Free',
  },
  {
    id: 'evt-colours-2027',
    title: 'Colours 2027 - National Youth Festival',
    tagline: 'The Grand Annual Youth, Cultural & Sports Extravaganza.',
    category: 'Culture',
    event_date: '2027-01-09',
    location: 'Aditya University Stadium & Grounds, Surampalem',
    location_type: 'In-person',
    portal_url: 'https://colours.adityauniversity.in/',
    image_url:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    price: 'Free',
  },
  {
    id: 'evt-forensithon',
    title: 'Forensithon - Forensic Science & Cyber Forensics Hackathon',
    tagline: 'Decode Clues. Analyze Evidence. Solve the Investigation.',
    category: 'Technology',
    event_date: '2026-12-10',
    location: 'School of Forensic Sciences, Aditya University, Surampalem',
    location_type: 'In-person',
    portal_url: 'https://events.adityauniversity.in/forensithon/',
    image_url:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    price: 'Free',
  },
]

function formatEventDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(`${String(dateStr).slice(0, 10)}T00:00:00`)
  if (Number.isNaN(d.getTime())) return String(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function CalendarIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

function HeartIcon({ filled = false, size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FF5500"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0 }}
      aria-hidden="true"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function App() {
  const [events, setEvents] = useState(FALLBACK_EVENTS)
  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('eventpulse_saved') || '[]')
    } catch {
      return []
    }
  })
  const [savedOpen, setSavedOpen] = useState(false)

  useEffect(() => {
    let active = true
    supabase
      .from('events_catalog')
      .select('id, title, tagline, category, event_date, location, location_type, portal_url, image_url, price')
      .order('sort_order', { ascending: true })
      .then(({ data }) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setEvents(data)
        }
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [])

  const toggleSave = async (eventId, e) => {
    if (e) e.stopPropagation()
    const exists = savedIds.includes(eventId)
    const next = exists ? savedIds.filter((id) => id !== eventId) : [...savedIds, eventId]
    setSavedIds(next)
    try {
      localStorage.setItem('eventpulse_saved', JSON.stringify(next))
    } catch {
      // ignore storage errors
    }
    try {
      await supabase.from('events_saved_logs').insert({
        event_id: eventId,
        action: exists ? 'removed' : 'saved',
      })
    } catch {
      // best-effort analytics log
    }
  }

  const savedEvents = useMemo(
    () => events.filter((ev) => savedIds.includes(ev.id)),
    [events, savedIds]
  )

  return (
    <div className="ep-page">
      <header className="ep-header">
        <div className="ep-header-inner">
          <div className="ep-brand">
            <div className="ep-logo-box">
              <CalendarIcon size={20} />
            </div>
            <div>
              <div className="ep-brand-top">
                <span className="ep-brand-name">
                  Event<span>Pulse</span>
                </span>
                <span className="ep-live-badge">LIVE</span>
              </div>
              <div className="ep-brand-sub">Events Management &amp; Discovery</div>
            </div>
          </div>

          <button
            type="button"
            className="ep-saved-btn"
            onClick={() => setSavedOpen(true)}
          >
            <span style={{ color: '#FF5500', display: 'inline-flex' }}>
              <HeartIcon filled={savedIds.length > 0} size={15} />
            </span>
            <span>SAVED</span>
            {savedIds.length > 0 && (
              <span className="ep-saved-count">{savedIds.length}</span>
            )}
          </button>
        </div>
      </header>

      <main className="ep-main">
        <div className="ep-top-row">
          <div>
            <h1 className="ep-title">ALL UPCOMING EVENTS</h1>
            <p className="ep-sub">
              Click on any event card or <span>&quot;Visit Event Portal&quot;</span> to
              directly open the official link.
            </p>
          </div>
          <div className="ep-count-pill">
            <span className="ep-pulse-dot" />
            <span>{events.length} EVENTS AVAILABLE</span>
          </div>
        </div>

        <div className="ep-grid">
          {events.map((ev) => {
            const isSaved = savedIds.includes(ev.id)
            return (
              <article
                className="ep-card"
                key={ev.id}
                onClick={() =>
                  window.open(ev.portal_url, '_blank', 'noopener,noreferrer')
                }
              >
                <div className="ep-media">
                  <img src={ev.image_url} alt={ev.title} />
                  <div className="ep-media-shade" />

                  <div className="ep-badges-top">
                    <div className="ep-badge-group">
                      <span className="ep-badge-cat">{ev.category}</span>
                      <span className="ep-badge-type">{ev.location_type}</span>
                    </div>
                    <button
                      type="button"
                      className={`ep-heart-btn ${isSaved ? 'is-saved' : ''}`}
                      aria-label={isSaved ? 'Remove from saved' : 'Save event'}
                      onClick={(e) => toggleSave(ev.id, e)}
                    >
                      <HeartIcon filled={isSaved} size={16} />
                    </button>
                  </div>

                  <div className="ep-badges-bottom">
                    <span className="ep-date-label">
                      <span style={{ color: '#FF5500', display: 'inline-flex' }}>
                        <CalendarIcon size={14} />
                      </span>
                      {formatEventDate(ev.event_date)}
                    </span>
                    <span className="ep-price-badge">{ev.price}</span>
                  </div>
                </div>

                <div className="ep-card-body">
                  <h2 className="ep-card-title">{ev.title}</h2>
                  <p className="ep-card-tagline">{ev.tagline}</p>
                  <div className="ep-card-location">
                    <PinIcon />
                    <span>{ev.location}</span>
                  </div>
                  <a
                    href={ev.portal_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ep-card-cta"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>VISIT EVENT PORTAL</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </main>

      <footer className="ep-footer">
        <div className="ep-footer-inner">
          <div className="ep-brand">
            <div className="ep-logo-box">
              <CalendarIcon size={20} />
            </div>
            <div>
              <div className="ep-brand-name">
                Event<span>Pulse</span>
              </div>
              <div className="ep-brand-sub">Events Management System · React &amp; Vite</div>
            </div>
          </div>

          <div className="ep-footer-links">
            <span className="is-orange">Engineered Theme UI</span>
            <span>Direct Event Links</span>
            <span>Official Portals</span>
          </div>

          <p className="ep-footer-copy">
            Designed with <span style={{ color: '#FF5500' }}>❤</span> for seamless event
            discovery.
          </p>
        </div>
      </footer>

      {savedOpen && (
        <div className="ep-modal-backdrop" onClick={() => setSavedOpen(false)}>
          <div className="ep-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ep-modal-head">
              <h3>Saved Events ({savedEvents.length})</h3>
              <button
                type="button"
                className="ep-modal-close"
                aria-label="Close saved events"
                onClick={() => setSavedOpen(false)}
              >
                ×
              </button>
            </div>
            {savedEvents.length === 0 ? (
              <div className="ep-modal-empty">
                No saved events yet. Click the heart icon on any event card to bookmark it.
              </div>
            ) : (
              savedEvents.map((ev) => (
                <div className="ep-saved-item" key={ev.id}>
                  <div>
                    <h4>{ev.title}</h4>
                    <p>{formatEventDate(ev.event_date)}</p>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <a
                      href={ev.portal_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ep-card-cta"
                      style={{ width: 'auto', padding: '7px 12px', fontSize: 11 }}
                    >
                      Open ↗
                    </a>
                    <button
                      type="button"
                      className="ep-saved-btn"
                      style={{ padding: '7px 10px' }}
                      onClick={() => toggleSave(ev.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
