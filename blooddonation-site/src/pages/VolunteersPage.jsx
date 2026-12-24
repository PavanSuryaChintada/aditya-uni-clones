import Header from '../components/Header'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import Scrollbar from '../components/Scrollbar'

const VolunteersPage = () => {
  return (
    <>
      <Header solid />
      <main>
        <PageTitle pageTitle="Our Volunteers" pagesub="Volunteers" />
        <section className="py-5">
          <div className="container py-4 text-center">
            <span className="sectionTitle__small justify-content-center">
              <i className="fa-solid fa-heart btn__icon" />
              Dedicated Helpers
            </span>
            <h2 className="sectionTitle__big mb-3">Our Volunteers</h2>
            <p className="text-muted mx-auto" style={{ maxWidth: 620 }}>
              Volunteer records are fetched dynamically from the live portal API. Please check back
              when the backend service is online.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <Scrollbar />
    </>
  )
}

export default VolunteersPage
