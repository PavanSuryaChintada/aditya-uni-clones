import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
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
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 3500)

    fetch('https://api.blooddonation.adityauniversity.in/get-events', {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data)) {
          setDonations(data.slice(0, 3))
        }
      })
      .catch(() => {
        // Keep empty state matching the live site screenshot when API is unavailable
      })
      .finally(() => clearTimeout(timer))

    return () => {
      clearTimeout(timer)
      controller.abort()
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
              <div className="col-lg-4 col-md-6" key={donation._id || index}>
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
                          src="/media/BloodImage.png"
                          alt={donation.EventName || 'Blood donation campaign'}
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
                          {donation.EventName}
                        </Link>
                      </h3>
                      <p className="featureBlock__text mb-0 fw-semibold text-dark">
                        Date: {formatDate(donation.Date)}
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
