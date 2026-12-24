import { X, ChevronRight, Phone, Mail, MapPin, FileText, Calendar, MessageSquare, Sparkles, UserCheck } from 'lucide-react'
import { NAV_ITEMS } from '../data/fallbackData'
import { AdityaLogoMark } from './BrandAssets'

export function SlideDrawer({
  isOpen,
  onClose,
  activeSection,
  onNavigate,
  onOpenApply,
  onOpenAuth,
  user,
}) {
  if (!isOpen) return null

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Site Menu">
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <AdityaLogoMark />
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <div className="drawer-section">
          <span className="drawer-kicker">Explore University</span>
          <div className="drawer-nav-list">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`drawer-nav-btn ${activeSection === item.key ? 'is-active' : ''}`}
                onClick={() => {
                  onNavigate(item.key, item.subTabs[0].key)
                  onClose()
                }}
              >
                <span>{item.label}</span>
                <ChevronRight size={16} />
              </button>
            ))}
          </div>
        </div>

        <div className="drawer-section">
          <span className="drawer-kicker">Quick DB Forms & Portals</span>
          <div className="drawer-quick-grid">
            <button type="button" onClick={() => { onClose(); onOpenApply() }}>
              <FileText size={16} /> Apply Now
            </button>
            <button type="button" onClick={() => { onNavigate('facilities', 'visit'); onClose() }}>
              <Calendar size={16} /> Campus Visit
            </button>
            <button type="button" onClick={() => { onNavigate('admissions', 'scholarship'); onClose() }}>
              <Sparkles size={16} /> Scholarship Check
            </button>
            <button type="button" onClick={() => { onNavigate('admissions', 'callback'); onClose() }}>
              <Phone size={16} /> Request Callback
            </button>
            <button type="button" onClick={() => { onNavigate('admissions', 'feedback'); onClose() }}>
              <MessageSquare size={16} /> Feedback / Grievance
            </button>
            <button type="button" onClick={() => { onClose(); onOpenAuth() }}>
              <UserCheck size={16} /> {user ? 'My Portal' : 'Login / Sign Up'}
            </button>
          </div>
        </div>

        <div className="drawer-contact">
          <div><MapPin size={15} /> Surampalem, Kakinada District, AP - 533437</div>
          <div><Phone size={15} /> +91 9989 776661</div>
          <div><Mail size={15} /> info@adityauniversity.in</div>
        </div>
      </aside>
    </div>
  )
}
