import { useState, useMemo, useEffect } from 'react'
import {
  X,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  FileText,
  Calendar,
  MessageSquare,
  Sparkles,
  UserCheck,
  Search,
  GraduationCap,
  MonitorCog,
} from 'lucide-react'
import { NAV_ITEMS } from '../data/fallbackData'
import { supabase } from '../lib/supabase'
import { AdityaLogoMark } from './BrandAssets'

export function SlideDrawer({
  isOpen,
  onClose,
  activeSection,
  programs = [],
  onNavigate,
  onOpenApply,
  onOpenAuth,
  onSelectProgram,
  user,
}) {
  const [progQuery, setProgQuery] = useState('')

  const matchingPrograms = useMemo(() => {
    const q = progQuery.trim().toLowerCase()
    if (!q) return []
    return programs
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.level.toLowerCase().includes(q) ||
          p.discipline.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q)
      )
      .slice(0, 6)
  }, [progQuery, programs])

  useEffect(() => {
    if (!isOpen || progQuery.trim().length < 2) return
    const timer = setTimeout(() => {
      supabase
        .from('search_logs')
        .insert({
          query: progQuery.trim(),
          results_count: matchingPrograms.length,
          category_filter: 'Drawer Programs',
        })
        .then(() => {})
    }, 650)
    return () => clearTimeout(timer)
  }, [isOpen, progQuery, matchingPrograms.length])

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

        {/* Live "Search Programs" input matching adityauniversity.in hamburger menu */}
        <div className="drawer-search-box">
          <div className="drawer-search-field">
            <Search size={16} />
            <input
              type="search"
              placeholder="Search Programs"
              aria-label="Search Programs"
              value={progQuery}
              onChange={(e) => setProgQuery(e.target.value)}
            />
          </div>
          {progQuery.trim().length > 0 && (
            <div className="drawer-search-results">
              {matchingPrograms.length ? (
                matchingPrograms.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onClose()
                      onSelectProgram?.(p)
                    }}
                  >
                    <strong>{p.title}</strong>
                    <small>{p.level} · {p.duration}</small>
                  </button>
                ))
              ) : (
                <div className="drawer-search-empty">No matching programs found.</div>
              )}
            </div>
          )}
        </div>

        <div className="drawer-section">
          <span className="drawer-kicker">Login Portals (Supabase)</span>
          <div className="drawer-quick-grid">
            <button type="button" onClick={() => { onClose(); onOpenAuth('Campus Connect') }}>
              <GraduationCap size={16} /> Campus Connect
            </button>
            <button type="button" onClick={() => { onClose(); onOpenAuth('Digital Services') }}>
              <MonitorCog size={16} /> Digital Services
            </button>
          </div>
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
          <span className="drawer-kicker">Quick DB Forms &amp; Services</span>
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
              <MessageSquare size={16} /> Grievances
            </button>
            <button type="button" onClick={() => { onClose(); onOpenAuth('Applicant Portal') }}>
              <UserCheck size={16} /> {user ? 'My Portal' : 'Applicant Login'}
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
