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
  const currentNav = NAV_ITEMS.find((n) => n.key === activeSection) || NAV_ITEMS[0]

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

            <button
              type="button"
              className="nav-login-btn"
              onClick={onOpenAuth}
              title={user ? `Signed in as ${user.email}` : 'Student & Applicant Login'}
            >
              {user ? 'Portal' : 'Login'}
            </button>

            <button
              type="button"
              className="nav-icon-btn nav-search-btn"
              onClick={onOpenSearch}
              aria-label="Search Aditya University"
              title="Search site"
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
