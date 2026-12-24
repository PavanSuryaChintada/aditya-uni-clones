import { useState, useRef, useEffect } from 'react'
import { Search } from 'lucide-react'
import { AdityaLogoMark, NaacBadge } from './BrandAssets'
import { NAV_ITEMS } from '../data/fallbackData'

export function Header({
  activeSection,
  activeSubTab,
  onNavigate,
  onOpenSearch,
  onOpenDrawer,
  onOpenAuth,
  user,
}) {
  const [loginOpen, setLoginOpen] = useState(false)
  const dropdownRef = useRef(null)
  const closeTimerRef = useRef(null)
  const currentNav = NAV_ITEMS.find((n) => n.key === activeSection) || NAV_ITEMS[0]

  useEffect(() => {
    function handleOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLoginOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    }
  }, [])

  const openDropdown = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    setLoginOpen(true)
  }

  const scheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    closeTimerRef.current = setTimeout(() => setLoginOpen(false), 220)
  }

  const pickPortal = (portalName) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    setLoginOpen(false)
    onOpenAuth(portalName)
  }

  return (
    <header className="site-header">
      <div className="top-nav-wrap">
        <div className="top-nav-inner">
          <div className="brand-group">
            <button
              type="button"
              className="brand-btn"
              onClick={() => onNavigate('about', 'overview')}
              aria-label="Aditya University Home"
            >
              <AdityaLogoMark />
            </button>
            <span className="brand-divider" aria-hidden="true" />
            <NaacBadge />
          </div>

          <nav className="main-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.key
              if (item.isButton) {
                return (
                  <button
                    key={item.key}
                    type="button"
                    className={`nav-admissions-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => onNavigate(item.key, item.subTabs[0].key)}
                  >
                    {item.label}
                  </button>
                )
              }
              return (
                <button
                  key={item.key}
                  type="button"
                  className={`nav-link-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => onNavigate(item.key, item.subTabs[0].key)}
                >
                  {item.label}
                </button>
              )
            })}

            {/* Gold-bordered Login button & smooth hover-bridged 2-item dropdown */}
            <div
              className={`login-dropdown-wrap ${loginOpen ? 'is-open' : ''}`}
              ref={dropdownRef}
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                className={`nav-login-btn ${loginOpen ? 'is-open' : ''}`}
                onClick={() => {
                  if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
                  setLoginOpen((o) => !o)
                }}
                aria-expanded={loginOpen}
                aria-haspopup="menu"
                title={user ? `Signed in as ${user.email}` : 'Login Portals'}
              >
                {user ? 'Portal' : 'Login'}
              </button>

              {loginOpen && (
                <div
                  className="login-dropdown-bridge"
                  onMouseEnter={openDropdown}
                  onMouseLeave={scheduleClose}
                >
                  <div className="login-dropdown-menu" role="menu">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => pickPortal('Campus Connect')}
                    >
                      Campus Connect
                    </button>
                    <span className="login-menu-divider" aria-hidden="true" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => pickPortal('Digital Services')}
                    >
                      Digital Services
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              className="nav-icon-btn nav-search-btn"
              onClick={onOpenSearch}
              aria-label="Search Aditya University"
              title="Type to search..."
            >
              <Search size={19} strokeWidth={1.7} />
            </button>

            <button
              type="button"
              className="nav-icon-btn nav-hamburger-btn"
              onClick={onOpenDrawer}
              aria-label="Open Menu"
              title="All links & forms"
            >
              <span className="ham-line" />
              <span className="ham-line" />
              <span className="ham-line" />
            </button>
          </nav>
        </div>
      </div>

      <div className="sub-nav-wrap">
        <div className="sub-nav-inner">
          <div className="sub-nav-section-label">{currentNav.label}</div>
          <span className="sub-nav-divider" aria-hidden="true" />
          <div className="sub-nav-links" role="tablist" aria-label={`${currentNav.label} sections`}>
            {currentNav.subTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeSubTab === tab.key}
                className={`sub-nav-link ${activeSubTab === tab.key ? 'is-active' : ''}`}
                onClick={() => onNavigate(currentNav.key, tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
