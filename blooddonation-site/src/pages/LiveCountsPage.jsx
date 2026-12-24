import Header from '../components/Header'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import Scrollbar from '../components/Scrollbar'

const cards = [
  { label: 'Number of Donors', value: '0', icon: '/media/mission-icon3.svg', dark: true },
  { label: 'No.Of Blood Camps', value: '0', icon: '/media/mission-icon2.svg', dark: false },
  { label: 'No.Of Lives Saved', value: '16K', icon: '/media/mission-icon1.svg', dark: false },
  { label: 'No.Of Blood Units', value: '0', icon: '/media/mission-icon4.svg', dark: true },
]

const LiveCountsPage = () => {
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
