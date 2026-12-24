import { Link } from 'react-router-dom'

const footerData = [
  { title: 'Home', link: '/blooddonation/home' },
  { title: 'Events', link: '/blooddonation/events' },
  { title: 'Statistics', link: '/blooddonation/stats' },
  { title: 'Donations', link: '/blooddonation/donation-listing' },
  { title: 'About', link: '/blooddonation/about' },
  { title: 'Contact', link: '/blooddonation/contact' },
]

const Footer = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer footer--bg footer--styleOne">
      <img
        src="/media/footerShape2.png"
        alt=""
        className="footer__shape"
        aria-hidden="true"
      />
      <div className="container">
        <div className="row align-items-center">
          <div className="col-12">
            <div className="footer__social itSocial">
              <ul>
                <li>
                  <a
                    className="facebook"
                    href="https://www.facebook.com/adityauniversity"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <i className="fab fa-facebook-f" />
                  </a>
                </li>
                <li>
                  <a
                    className="twitter"
                    href="https://x.com/adityauniv"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X"
                  >
                    <i className="fab fa-x-twitter" />
                  </a>
                </li>
                <li>
                  <a
                    className="instagram"
                    href="https://www.instagram.com/aditya_university/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <i className="fab fa-instagram" />
                  </a>
                </li>
                <li>
                  <a
                    className="linkedin"
                    href="https://www.linkedin.com/school/adityauniversity/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <i className="fab fa-linkedin-in" />
                  </a>
                </li>
                <li>
                  <a
                    className="youtube"
                    href="https://www.youtube.com/@adityauniversity"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                  >
                    <i className="fab fa-youtube" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-12">
            <hr className="footer__line" />
          </div>
        </div>

        <div className="footer__middle">
          <div className="row justify-content-between">
            {footerData.map((item) => (
              <div className="col-lg-2 col-md-4 col-6 mb-3" key={item.title}>
                <div className="footer__widget">
                  <h2 className="footer__heading text-uppercase text-white">
                    <Link onClick={scrollTop} to={item.link}>
                      {item.title}
                    </Link>
                  </h2>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <div className="row">
            <div className="col-12">
              <hr className="footer__line" />
            </div>
            <div className="col-12 pt-4 pb-2">
              <div className="footer-right">
                Crafted with ❤️ by Blood Donation Developer&apos;s Team
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
