import Header from '../components/Header'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import Scrollbar from '../components/Scrollbar'

const EventsPage = () => {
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
              Live event listings load dynamically from the Aditya University Blood Donation API.
              Below are highlights from previous campus donation drives.
            </p>
            <div className="row g-4">
              {[
                { img: '/media/event1.png', title: 'Campus Blood Donation Camp' },
                { img: '/media/event2.jpg', title: 'Annual NSS Blood Drive' },
                { img: '/media/event5.jpg', title: 'Aditya Blood Heroes Drive' },
              ].map((ev) => (
                <div className="col-md-4" key={ev.title}>
                  <div className="card border-0 shadow-sm h-100 overflow-hidden">
                    <img
                      src={ev.img}
                      alt={ev.title}
                      style={{ height: 220, width: '100%', objectFit: 'cover' }}
                    />
                    <div className="card-body">
                      <h5 className="card-title text-uppercase">{ev.title}</h5>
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
