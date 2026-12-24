import { useEffect, useState } from 'react'
import BloodShare from './BloodShare'
import FeaturedCampaigns from './FeaturedCampaigns'

const AboutSection = () => {
  const [counts, setCounts] = useState({
    NumberOfDonors: 0,
    NumberOfBloodCamps: 0,
    UnitsCollected: 0,
  })

  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 3500)

    fetch('https://api.blooddonation.adityauniversity.in/total-counts', {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data === 'object') {
          setCounts({
            NumberOfDonors: Number(data.NumberOfDonors) || 0,
            NumberOfBloodCamps: Number(data.NumberOfBloodCamps) || 0,
            UnitsCollected: Number(data.UnitsCollected) || 0,
          })
        }
      })
      .catch(() => {
        // Fallback to 0 / 0 / 16K / 0 matching live site when API is unreachable
      })
      .finally(() => clearTimeout(timer))

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [])

  const missionData = [
    {
      name: 'Number of Donors',
      value: counts.NumberOfDonors,
      image: '/media/mission-icon3.svg',
    },
    {
      name: 'No.Of Blood Camps',
      value: counts.NumberOfBloodCamps,
      image: '/media/mission-icon2.svg',
    },
    {
      name: 'No.Of Lives Saved',
      value: '16K',
      image: '/media/mission-icon1.svg',
    },
    {
      name: 'No.Of Blood Units',
      value: counts.UnitsCollected,
      image: '/media/mission-icon4.svg',
    },
  ]

  return (
    <section className="about">
      <div className="aboutArea aboutArea--padding position-relative">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="aboutContent">
                <div className="sectionTitle mb-3">
                  <span className="sectionTitle__small">
                    <i className="fa-solid fa-heart btn__icon" />
                    about foundation
                  </span>
                  <h2 className="sectionTitle__big">
                    what have we done with
                    <br />
                    your help
                  </h2>
                </div>
                <p className="aboutContent__text">
                  There are many lives we have impacted through your donations, but the majority
                  of our success comes from the dedication of donors like you. By participating in
                  our drives, volunteering your time, or spreading awareness, you&apos;ve ensured
                  every drop counts.There are many ways to help, and each act strengthens the
                  community we serve together.
                </p>
                <span className="aboutContent__quote">
                  Join our Action <span className="gap">Everyone can help</span>
                </span>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="row g-4">
                {missionData.map((item, index) => (
                  <div className="col-lg-6 col-md-6" key={item.name}>
                    <div
                      className={`missionBlock ${
                        index % 3 === 0 ? 'bgSecondary' : 'bgPrimary'
                      } hoverEffect`}
                    >
                      <div className="missionBlock__icon">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="missionBlock__content">
                        <span className="missionBlock__counter">{item.value}</span>
                        <p className="missionBlock__title">{item.name}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <BloodShare />
      <FeaturedCampaigns />
    </section>
  )
}

export default AboutSection
