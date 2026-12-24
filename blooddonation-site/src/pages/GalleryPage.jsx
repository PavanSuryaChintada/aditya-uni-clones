import Header from '../components/Header'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import Scrollbar from '../components/Scrollbar'

const galleryImages = [
  '/media/img_1.jpg',
  '/media/img_2.webp',
  '/media/img4.jpeg',
  '/media/img5.jpeg',
  '/media/img6.webp',
  '/media/img7.jpg',
  '/media/donationOne.jpeg',
  '/media/donationTwo.jpeg',
  '/media/donationThree.avif',
]

const GalleryPage = () => {
  return (
    <>
      <Header solid />
      <main>
        <PageTitle pageTitle="Gallery" pagesub="Gallery" />
        <section className="py-5">
          <div className="container py-4">
            <div className="text-center mb-5">
              <span className="sectionTitle__small justify-content-center">
                <i className="fa-solid fa-heart btn__icon" />
                Moments of Impact
              </span>
              <h2 className="sectionTitle__big">Gallery</h2>
            </div>
            <div className="row g-4">
              {galleryImages.map((src, i) => (
                <div className="col-lg-4 col-md-6" key={src}>
                  <div className="rounded overflow-hidden shadow-sm">
                    <img
                      src={src}
                      alt={`Blood donation moment ${i + 1}`}
                      style={{ width: '100%', height: 240, objectFit: 'cover', display: 'block' }}
                    />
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

export default GalleryPage
