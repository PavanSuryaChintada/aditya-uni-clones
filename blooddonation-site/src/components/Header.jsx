import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Header = ({ solid = false }) => {
  const [isSticky, setSticky] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 80)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setMobileOpen(false)
  }

  const isActive = (path) => {
    if (path === '/blooddonation/home') {
      return location.pathname === '/' || location.pathname === '/blooddonation/home'
    }
    return location.pathname === path
  }

  return (
    <>
      <header
        className={`header myHeader header--styleOne header--styleFive sticky-on ${
          solid ? 'header--styleFour' : ''
        } ${isSticky ? 'sticky' : ''}`}
      >
        <div className="container">
          <div className="header__wrapper">
            <div className="header__logo">
              <Link onClick={scrollTop} to="/blooddonation/home" className="header__logo__link">
                <img
                  src="/media/image-removebg-v2.png"
                  alt="Aditya Blood Donation"
                  className="header__logo__image"
                />
              </Link>
            </div>

            <div className="header__menu header__menu--style2">
              <nav className="mainMenu" aria-label="Main navigation">
                <ul>
                  <li>
                    <Link
                      onClick={scrollTop}
                      to="/blooddonation/home"
                      className={isActive('/blooddonation/home') ? 'active-link' : ''}
                    >
                      Home
                    </Link>
                  </li>
                  <li className="dropdown">
                    <Link
                      onClick={scrollTop}
                      to="/blooddonation/events"
                      className={isActive('/blooddonation/events') ? 'active-link' : ''}
                    >
                      Events
                    </Link>
                    <ul className="dropdown_menu">
                      <li>
                        <Link onClick={scrollTop} to="/blooddonation/events">
                          Events
                        </Link>
                      </li>
                      <li>
                        <Link onClick={scrollTop} to="/blooddonation/gallery">
                          Gallery
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li className="dropdown">
                    <Link
                      onClick={scrollTop}
                      to="/blooddonation/donation-listing"
                      className={isActive('/blooddonation/donation-listing') ? 'active-link' : ''}
                    >
                      Donations
                    </Link>
                    <ul className="dropdown_menu">
                      <li>
                        <Link onClick={scrollTop} to="/blooddonation/donation-listing">
                          Donation Process
                        </Link>
                      </li>
                      <li>
                        <Link onClick={scrollTop} to="/blooddonation/volunteers">
                          Our Volunteers
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link
                      onClick={scrollTop}
                      to="/blooddonation/live-counts"
                      className={isActive('/blooddonation/live-counts') ? 'active-link' : ''}
                    >
                      Live counts
                    </Link>
                  </li>
                  <li>
                    <Link
                      onClick={scrollTop}
                      to="/blooddonation/stats"
                      className={isActive('/blooddonation/stats') ? 'active-link' : ''}
                    >
                      Statistics
                    </Link>
                  </li>
                  <li>
                    <Link
                      onClick={scrollTop}
                      to="/blooddonation/about"
                      className={isActive('/blooddonation/about') ? 'active-link' : ''}
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      onClick={scrollTop}
                      to="/blooddonation/contact"
                      className={isActive('/blooddonation/contact') ? 'active-link' : ''}
                    >
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link
                      onClick={scrollTop}
                      to="/blooddonation/myTeamPage"
                      className={isActive('/blooddonation/myTeamPage') ? 'active-link' : ''}
                    >
                      Team
                    </Link>
                  </li>
                  <li>
                    <Link
                      onClick={scrollTop}
                      to="/blooddonation/register"
                      className={isActive('/blooddonation/register') ? 'active-link' : ''}
                    >
                      Register
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>

            <button
              type="button"
              className="header--mobile-toggle"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <i className="fa-solid fa-bars" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <>
          <div className="mobile-drawer-overlay" onClick={() => setMobileOpen(false)} />
          <div className="mobile-drawer" role="dialog" aria-label="Mobile menu">
            <div className="mobile-drawer__head">
              <img
                src="/media/image-removebg-v2.png"
                alt="Aditya Blood Donation"
                style={{ height: 40, width: 'auto' }}
              />
              <button
                type="button"
                className="mobile-drawer__close"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <Link onClick={scrollTop} to="/blooddonation/home">Home</Link>
            <Link onClick={scrollTop} to="/blooddonation/events">Events</Link>
            <Link onClick={scrollTop} to="/blooddonation/gallery" className="drawer-sub">Gallery</Link>
            <Link onClick={scrollTop} to="/blooddonation/donation-listing">Donations</Link>
            <Link onClick={scrollTop} to="/blooddonation/volunteers" className="drawer-sub">Our Volunteers</Link>
            <Link onClick={scrollTop} to="/blooddonation/live-counts">Live counts</Link>
            <Link onClick={scrollTop} to="/blooddonation/stats">Statistics</Link>
            <Link onClick={scrollTop} to="/blooddonation/about">About</Link>
            <Link onClick={scrollTop} to="/blooddonation/contact">Contact</Link>
            <Link onClick={scrollTop} to="/blooddonation/myTeamPage">Team</Link>
            <Link onClick={scrollTop} to="/blooddonation/register">Register</Link>
          </div>
        </>
      )}
    </>
  )
}

export default Header
