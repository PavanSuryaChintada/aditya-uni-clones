import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import BenefitsSection from './BenefitsSection'

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return String(dateStr)
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const yyyy = d.getFullYear()
  return `${dd}-${mm}-${yyyy}`
}

const FeaturedCampaigns = () => {
  const [donations, setDonations] = useState([])
  const [activeIndex, setActiveIndex] = useState(null)

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  useEffect(() => {
    let active = true
    supabase
      .from('bd_events')
      .select('id, event_name, venue, event_date, image_url')
      .eq('is_featured', true)
      .order('event_date', { ascending: false })
      .limit(3)
      .then(({ data }) => {
        if (active && Array.isArray(data)) {
          setDonations(data)
        }
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [])

  return (
    <div className="featureArea__main cc-slide-wrap">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="sectionTitle mb-4">
              <span className="sectionTitle__small">
                <i className="fa-solid fa-heart btn__icon" />
                need your help
              </span>
              <h2 className="sectionTitle__big">Featured Campaigns</h2>
            </div>
          </div>
        </div>

        {donations.length > 0 && (
          <div className="row g-4 mb-4">
            {donations.map((donation, index) => (
              <div className="col-lg-4 col-md-6" key={donation.id || index}>
                <div
                  className={`featureBlock ${
                    activeIndex === index ? 'featureBlock--active' : ''
                  }`}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <div className="featureBlock__wrap">
                    <figure
                      className="featureBlock__thumb"
                      style={{ height: 200, width: '100%', overflow: 'hidden', margin: 0 }}
                    >
                      <Link
                        onClick={scrollTop}
                        to="/blooddonation/events"
                        className="featureBlock__thumb__link"
                      >
                        <img
                          src={donation.image_url || '/media/BloodImage.png'}
                          alt={donation.event_name || 'Blood donation campaign'}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'center',
                          }}
                        />
                      </Link>
                    </figure>
                    <div className="featureBlock__content p-3 bg-white border">
                      <h3 className="featureBlock__heading">
                        <Link
                          onClick={scrollTop}
                          to="/blooddonation/events"
                          className="featureBlock__heading__link"
                        >
                          {donation.event_name}
                        </Link>
                      </h3>
                      <p className="featureBlock__text mb-0 fw-semibold text-dark">
                        Date: {formatDate(donation.event_date)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="d-flex justify-content-end mb-4">
          <Link
            onClick={scrollTop}
            className="btn btn--styleOne btn--primary it-btn"
            to="/blooddonation/events"
          >
            <span className="btn__text">View more</span>
            <i className="fa-solid fa-heart btn__icon" />
          </Link>
        </div>

        <BenefitsSection />
      </div>
    </div>
  )
}

export default FeaturedCampaigns
