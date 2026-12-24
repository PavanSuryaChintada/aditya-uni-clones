import { useState, useEffect, useCallback } from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'
import { supabase } from './lib/supabase'
import { FALLBACK_OVERVIEW, FALLBACK_IMAGES } from './data/fallbackData'
import { Header } from './components/Header'
import { PagesRouter } from './components/PagesContent'
import { SearchOverlay } from './components/SearchOverlay'
import { SlideDrawer } from './components/SlideDrawer'
import { ChatbotWidget } from './components/ChatbotWidget'
import {
  ModalDialog,
  AdmissionApplicationForm,
  ProgramInquiryForm,
  EventRegistrationForm,
  NewsletterForm,
} from './components/FormsLibrary'
import { AuthPortalContent } from './components/AuthModal'
import { ToastStack } from './components/Toast'
import { AdityaSunSeal } from './components/BrandAssets'

function App() {
  const [activeSection, setActiveSection] = useState('about')
  const [activeSubTab, setActiveSubTab] = useState('overview')
  const [searchOpen, setSearchOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [authModal, setAuthModal] = useState({ open: false, portal: 'Campus Connect' })
  const [grievanceCategory, setGrievanceCategory] = useState('Academics & Teaching')
  const [applyModal, setApplyModal] = useState({ open: false, programName: '' })
  const [programModal, setProgramModal] = useState(null)
  const [eventModal, setEventModal] = useState(null)
  const [user, setUser] = useState(null)
  const [toasts, setToasts] = useState([])

  const [dbData, setDbData] = useState({
    pages: [FALLBACK_OVERVIEW],
    images: FALLBACK_IMAGES,
    stats: [],
    leadership: [],
    offices: [],
    accreditations: [],
    governance: [],
    approvals: [],
    schools: [],
    programs: [],
    facilities: [],
    placements: [],
    events: [],
    faqs: [],
  })

  const notify = useCallback(({ type = 'success', title = '', message = '' }) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev, { id, type, title, message }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 4500)
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  // Subscribe to Supabase Auth state
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data?.session?.user || null)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null)
    })
    return () => listener?.subscription?.unsubscribe()
  }, [])

  // Hydrate all public catalog/content tables live from Supabase
  useEffect(() => {
    let active = true
    async function loadContent() {
      const [
        pages,
        images,
        stats,
        leadership,
        offices,
        accreditations,
        governance,
        approvals,
        schools,
        programs,
        facilities,
        placements,
        events,
        faqs,
      ] = await Promise.all([
        supabase.from('site_pages').select('*').order('sort_order'),
        supabase.from('campus_images').select('*').order('sort_order'),
        supabase.from('university_stats').select('*').order('sort_order'),
        supabase.from('leadership').select('*').order('sort_order'),
        supabase.from('administrative_offices').select('*').order('sort_order'),
        supabase.from('accreditations').select('*').order('sort_order'),
        supabase.from('governance_bodies').select('*').order('sort_order'),
        supabase.from('approvals').select('*').order('sort_order'),
        supabase.from('schools').select('*').order('sort_order'),
        supabase.from('programs').select('*').order('sort_order'),
        supabase.from('campus_facilities').select('*').order('sort_order'),
        supabase.from('placements').select('*').order('sort_order'),
        supabase.from('news_events').select('*').order('sort_order'),
        supabase.from('faqs').select('*').order('sort_order'),
      ])

      if (!active) return
      setDbData((prev) => ({
        pages: pages.data?.length ? pages.data : prev.pages,
        images: images.data?.length ? images.data : prev.images,
        stats: stats.data || [],
        leadership: leadership.data || [],
        offices: offices.data || [],
        accreditations: accreditations.data || [],
        governance: governance.data || [],
        approvals: approvals.data || [],
        schools: schools.data || [],
        programs: programs.data || [],
        facilities: facilities.data || [],
        placements: placements.data || [],
        events: events.data || [],
        faqs: faqs.data || [],
      }))
    }
    loadContent().catch(() => {
      // Fallback content stays visible cleanly if offline
    })
    return () => {
      active = false
    }
  }, [])

  const handleNavigate = useCallback((section, subTab) => {
    setActiveSection(section)
    setActiveSubTab(subTab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const openApplyModal = useCallback((programName = '') => {
    setApplyModal({ open: true, programName: typeof programName === 'string' ? programName : '' })
  }, [])

  const openAuthModal = useCallback((portal = 'Campus Connect') => {
    setAuthModal({ open: true, portal: typeof portal === 'string' ? portal : 'Campus Connect' })
  }, [])

  const openGrievance = useCallback((category) => {
    setGrievanceCategory(category)
    handleNavigate('admissions', 'feedback')
  }, [handleNavigate])

  return (
    <div className="app-root">
      <Header
        activeSection={activeSection}
        activeSubTab={activeSubTab}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenDrawer={() => setDrawerOpen(true)}
        onOpenAuth={openAuthModal}
        user={user}
      />

      <main className="main-canvas">
        <PagesRouter
          activeSection={activeSection}
          activeSubTab={activeSubTab}
          data={dbData}
          user={user}
          grievanceCategory={grievanceCategory}
          onNavigate={handleNavigate}
          onOpenApply={openApplyModal}
          onSelectProgram={(prog) => setProgramModal(prog)}
          onSelectEvent={(ev) => setEventModal(ev)}
          onNotify={notify}
        />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-top-grid">
            <div className="footer-brand-col">
              <div className="footer-brand-row">
                <AdityaSunSeal size={40} color="#D2A94F" />
                <div>
                  <strong className="fb-top">ADITYA</strong>
                  <span className="fb-sub">UNIVERSITY</span>
                </div>
              </div>
              <p className="footer-addr">
                <MapPin size={14} /> Aditya Nagar, ADB Road, Surampalem, Kakinada District, Andhra Pradesh, India - 533437
              </p>
              <p className="footer-line"><Phone size={14} /> +91 9989 776661</p>
              <p className="footer-line"><Mail size={14} /> info@adityauniversity.in</p>
            </div>

            <div className="footer-col">
              <h4>About Us</h4>
              <ul>
                <li><button type="button" onClick={() => handleNavigate('about', 'overview')}>Overview</button></li>
                <li><button type="button" onClick={() => handleNavigate('about', 'leadership')}>Leadership</button></li>
                <li><button type="button" onClick={() => handleNavigate('about', 'offices')}>Administrative Offices</button></li>
                <li><button type="button" onClick={() => handleNavigate('about', 'accreditations')}>Accreditations & Rankings</button></li>
                <li><button type="button" onClick={() => handleNavigate('about', 'governance')}>Governance</button></li>
                <li><button type="button" onClick={() => handleNavigate('about', 'approvals')}>Approvals</button></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Logins &amp; Grievances</h4>
              <ul>
                <li><button type="button" onClick={() => openAuthModal('Campus Connect')}>Campus Connect Login</button></li>
                <li><button type="button" onClick={() => openAuthModal('Digital Services')}>Digital Services</button></li>
                <li><button type="button" onClick={() => openGrievance('Student Grievance')}>Student Grievance</button></li>
                <li><button type="button" onClick={() => openGrievance('Faculty Grievance')}>Faculty Grievance</button></li>
                <li><button type="button" onClick={() => openGrievance('Gender Grievance')}>Gender Grievance</button></li>
                <li><button type="button" onClick={() => openGrievance('Ombudsman Grievance')}>Ombudsman Grievance</button></li>
              </ul>
            </div>

            <div className="footer-col footer-nl-col">
              <h4>Stay Updated</h4>
              <p className="nl-intro">Subscribe for ASAT schedules, notices, placements & research highlights.</p>
              <NewsletterForm onNotify={notify} />
            </div>
          </div>

          <div className="footer-bottom-bar">
            <span>© Copyright 2026 - Aditya University. All Rights Reserved.</span>
            <span>Surampalem, Kakinada District, Andhra Pradesh</span>
          </div>
        </div>
      </footer>

      {/* Fixed right-edge vertical "Apply Now" tab matching screenshot */}
      <button
        type="button"
        className="floating-apply-tab"
        onClick={() => openApplyModal('')}
        aria-label="Apply Now to Aditya University"
      >
        Apply Now
      </button>

      {/* Bottom-right floating AI Assistant widget matching screenshot */}
      <ChatbotWidget
        faqs={dbData.faqs}
        onOpenApply={() => openApplyModal('')}
        onNotify={notify}
      />

      {/* Global Search Overlay */}
      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        data={dbData}
        onNavigate={handleNavigate}
        onSelectProgram={(prog) => setProgramModal(prog)}
      />

      {/* Hamburger Slide-over Drawer */}
      <SlideDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeSection={activeSection}
        programs={dbData.programs}
        onNavigate={handleNavigate}
        onOpenApply={() => openApplyModal('')}
        onOpenAuth={openAuthModal}
        onSelectProgram={(prog) => setProgramModal(prog)}
        user={user}
      />

      {/* Online Admission Application Modal */}
      <ModalDialog
        isOpen={applyModal.open}
        wide
        title="Online Admission Application"
        subtitle="All fields, toggles, checkboxes, sliders & file uploads are integrated with Supabase."
        onClose={() => setApplyModal({ open: false, programName: '' })}
      >
        <AdmissionApplicationForm
          programs={dbData.programs}
          user={user}
          initialProgramName={applyModal.programName}
          onNotify={notify}
          onClose={() => setApplyModal({ open: false, programName: '' })}
        />
      </ModalDialog>

      {/* Program Inquiry Modal */}
      <ModalDialog
        isOpen={Boolean(programModal)}
        title={programModal?.title || 'Program Inquiry'}
        subtitle={programModal ? `${programModal.level} · ${programModal.duration} · ₹${Number(programModal.tuition_per_year).toLocaleString()}/yr` : ''}
        onClose={() => setProgramModal(null)}
      >
        {programModal && (
          <ProgramInquiryForm
            program={programModal}
            user={user}
            onNotify={notify}
            onClose={() => setProgramModal(null)}
          />
        )}
      </ModalDialog>

      {/* Event Registration Modal */}
      <ModalDialog
        isOpen={Boolean(eventModal)}
        title="Event Registration"
        subtitle={eventModal ? `${eventModal.title} (${eventModal.event_date})` : ''}
        onClose={() => setEventModal(null)}
      >
        {eventModal && (
          <EventRegistrationForm
            event={eventModal}
            user={user}
            onNotify={notify}
            onClose={() => setEventModal(null)}
          />
        )}
      </ModalDialog>

      {/* Login / Sign Up / Digital Services / Authenticated Portal Modal */}
      <ModalDialog
        isOpen={authModal.open}
        wide={Boolean(user) || authModal.portal === 'Digital Services'}
        title={user ? `${authModal.portal} · Portal` : authModal.portal}
        subtitle={
          user
            ? 'Manage your profile, Campus Connect submissions, and Digital Service tickets.'
            : 'All logins, registrations & service requests are directly linked to Supabase.'
        }
        onClose={() => setAuthModal((p) => ({ ...p, open: false }))}
      >
        <AuthPortalContent
          user={user}
          initialPortal={authModal.portal}
          onNotify={notify}
          onClose={() => setAuthModal((p) => ({ ...p, open: false }))}
        />
      </ModalDialog>

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}

export default App
