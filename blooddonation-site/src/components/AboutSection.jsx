import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import BloodShare from './BloodShare'
import FeaturedCampaigns from './FeaturedCampaigns'

const AboutSection = () => {
  const [counts, setCounts] = useState({
    donors_count: 0,
    blood_camps_count: 0,
    lives_saved_label: '16K',
    blood_units_count: 0,
  })

  useEffect(() => {
    let active = true
    supabase
      .from('bd_live_stats')
      .select('donors_count, blood_camps_count, lives_saved_label, blood_units_count')
      .eq('id', 1)
      .maybeSingle()
      .then(({ data }) => {
        if (active && data) {
          setCounts({
            donors_count: data.donors_count ?? 0,
            blood_camps_count: data.blood_camps_count ?? 0,
            lives_saved_label: data.lives_saved_label || '16K',
            blood_units_count: data.blood_units_count ?? 0,
          })
        }
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [])

  const missionData = [
    {
      name: 'Number of Donors',
      value: counts.donors_count,
      image: '/media/mission-icon3.svg',
    },
    {
      name: 'No.Of Blood Camps',
      value: counts.blood_camps_count,
      image: '/media/mission-icon2.svg',
    },
    {
      name: 'No.Of Lives Saved',
      value: counts.lives_saved_label,
      image: '/media/mission-icon1.svg',
    },
    {
      name: 'No.Of Blood Units',
      value: counts.blood_units_count,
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
