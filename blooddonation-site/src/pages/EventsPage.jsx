import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import Header from '../components/Header'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import Scrollbar from '../components/Scrollbar'

const fallbackEvents = [
  { id: '1', image_url: '/media/event1.png', event_name: 'Campus Blood Donation Camp', venue: 'Aditya University Main Block', event_date: '2026-02-14' },
  { id: '2', image_url: '/media/event2.jpg', event_name: 'Annual NSS Blood Drive', venue: 'Aditya University Auditorium', event_date: '2026-03-08' },
  { id: '3', image_url: '/media/event5.jpg', event_name: 'Aditya Blood Heroes Drive', venue: 'Surampalem Campus', event_date: '2026-04-22' },
]

const EventsPage = () => {
  const [events, setEvents] = useState(fallbackEvents)

  useEffect(() => {
    let active = true
    supabase
      .from('bd_events')
      .select('id, event_name, venue, event_date, image_url')
      .order('event_date', { ascending: false })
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

  return (
    <>
      <Header solid />
      <main>
        <PageTitle pageTitle="Events" pagesub="Events" />
        <section className="py-5">
          <div className="container py-4 text-center">
            <span className="sectionTitle__small justify-content-center">
              <i className="fa-solid fa-heart btn__icon" />
              Blood Donation Drives
            </span>
            <h2 className="sectionTitle__big mb-4">Our Events</h2>
            <p className="text-muted mb-5 mx-auto" style={{ maxWidth: 640 }}>
              Highlights from Aditya University blood donation drives synced with Supabase.
            </p>
            <div className="row g-4">
              {events.map((ev) => (
                <div className="col-md-4" key={ev.id}>
                  <div className="card border-0 shadow-sm h-100 overflow-hidden">
                    <img
                      src={ev.image_url}
                      alt={ev.event_name}
                      style={{ height: 220, width: '100%', objectFit: 'cover' }}
                    />
                    <div className="card-body">
                      <h5 className="card-title text-uppercase">{ev.event_name}</h5>
                      {ev.venue && <p className="text-muted mb-1 small">{ev.venue}</p>}
                      {ev.event_date && <p className="text-danger mb-0 small fw-semibold">{ev.event_date}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Scrollbar />
    </>
  )
}

export default EventsPage
