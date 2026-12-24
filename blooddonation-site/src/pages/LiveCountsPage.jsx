import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import Header from '../components/Header'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import Scrollbar from '../components/Scrollbar'

const LiveCountsPage = () => {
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

  const cards = [
    { label: 'Number of Donors', value: String(counts.donors_count), icon: '/media/mission-icon3.svg', dark: true },
    { label: 'No.Of Blood Camps', value: String(counts.blood_camps_count), icon: '/media/mission-icon2.svg', dark: false },
    { label: 'No.Of Lives Saved', value: counts.lives_saved_label, icon: '/media/mission-icon1.svg', dark: false },
    { label: 'No.Of Blood Units', value: String(counts.blood_units_count), icon: '/media/mission-icon4.svg', dark: true },
  ]

  return (
    <>
      <Header solid />
      <main>
        <PageTitle pageTitle="Live Counts" pagesub="Live Counts" />
        <section className="py-5">
          <div className="container py-4">
            <div className="text-center mb-5">
              <span className="sectionTitle__small justify-content-center">
                <i className="fa-solid fa-heart btn__icon" />
                LIVE STATISTICS
              </span>
              <h2 className="sectionTitle__big">Live Counts</h2>
            </div>
            <div className="row g-4">
              {cards.map((c) => (
                <div className="col-lg-3 col-md-6" key={c.label}>
                  <div className={`missionBlock ${c.dark ? 'bgSecondary' : 'bgPrimary'}`}>
                    <div className="missionBlock__icon">
                      <img src={c.icon} alt={c.label} />
                    </div>
                    <div className="missionBlock__content">
                      <span className="missionBlock__counter">{c.value}</span>
                      <p className="missionBlock__title">{c.label}</p>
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

export default LiveCountsPage
