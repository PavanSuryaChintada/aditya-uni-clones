import Header from '../components/Header'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import Scrollbar from '../components/Scrollbar'

const StatisticsPage = () => {
  return (
    <>
      <Header solid />
      <main>
        <PageTitle pageTitle="Statistics" pagesub="Statistics" />
        <section className="py-5">
          <div className="container py-4 text-center">
            <span className="sectionTitle__small justify-content-center">
              <i className="fa-solid fa-heart btn__icon" />
              Drive Analytics
            </span>
            <h2 className="sectionTitle__big mb-3">Donation Statistics</h2>
            <p className="text-muted mx-auto mb-4" style={{ maxWidth: 640 }}>
              Real-time college, branch, gender, and blood-group analytics charts sync with the
              Aditya University Blood Donation backend API.
            </p>
            <div className="row g-4 justify-content-center">
              {[
                { label: 'Total Lives Saved', value: '16K' },
                { label: 'Blood Groups Tracked', value: '8' },
                { label: 'Participating Colleges', value: '4' },
              ].map((s) => (
                <div className="col-md-4" key={s.label}>
                  <div className="p-4 border rounded shadow-sm bg-white">
                    <div
                      style={{
                        fontFamily: 'Oswald, sans-serif',
                        fontSize: 42,
                        fontWeight: 700,
                        color: '#ff0000',
                      }}
                    >
                      {s.value}
                    </div>
                    <div className="fw-semibold text-uppercase text-dark">{s.label}</div>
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

export default StatisticsPage
