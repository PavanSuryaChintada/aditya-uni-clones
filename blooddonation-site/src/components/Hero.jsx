import { Link } from 'react-router-dom'

const Hero = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <section
      className="hero hero--style5"
      style={{
        backgroundImage: `url('/media/home_page_new.jpg')`,
        backgroundSize: 'cover',
      }}
    >
      <div className="container">
        <div className="row align-items-center justify-content-between">
          <div className="col-xl-6 col-lg-8 mb-30">
            <div className="hero__content" style={{ padding: 0, marginTop: '-20px' }}>
              <span className="hero__title hero__title--small">
                <i className="fa-solid fa-heart btn__icon" />
                We Believe That Real Heroes
              </span>
              <h1 className="hero__title hero__title--big text-white">
                Give the Gift of Life
              </h1>
              <p className="hero__text text-white">
                We connect donors with those in need, ensuring blood reaches patients swiftly,
                saving lives everywhere it&apos;s needed.
              </p>
              <div>
                <Link
                  onClick={scrollTop}
                  className="btn btn--styleOne btn--primary it-btn"
                  to="/blooddonation/register"
                >
                  <span className="btn__text">REGISTER NOW</span>
                  <i className="fa-solid fa-heart btn__icon" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
