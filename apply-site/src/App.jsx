import { useEffect, useState } from 'react'
import { FileText } from 'lucide-react'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { LandingSections } from './components/LandingSections'
import { BrochureModal } from './components/BrochureModal'
import { ApplicationPortal } from './components/ApplicationPortal'
import { supabase } from './lib/supabase'

const STORAGE_KEY = 'au_apply_active_applicant'

export function App() {
  const [states, setStates] = useState([])
  const [cities, setCities] = useState([])
  const [programs, setPrograms] = useState([])
  const [specializations, setSpecializations] = useState([])
  const [programTabs, setProgramTabs] = useState([])
  const [rankings, setRankings] = useState([])
  const [placementStats, setPlacementStats] = useState([])
  const [testimonials, setTestimonials] = useState([])
  const [showBrochure, setShowBrochure] = useState(false)
  const [selectedProgramPreset, setSelectedProgramPreset] = useState(null)
  const [programPresetKey, setProgramPresetKey] = useState(0)

  const [viewMode, setViewMode] = useState('landing') // 'landing' | 'portal'
  const [activeRegistration, setActiveRegistration] = useState(null)
  const [activeApplication, setActiveApplication] = useState(null)

  // Load reference & content tables live from Supabase
  useEffect(() => {
    async function loadCatalog() {
      if (!supabase) return
      const [stRes, ctRes, pgRes, spRes, tabsRes, rkRes, plRes, tmRes] = await Promise.all([
        supabase.from('apply_states').select('id, code, name').eq('is_active', true).order('name'),
        supabase.from('apply_cities').select('id, state_id, name').eq('is_active', true).order('name'),
        supabase.from('apply_programs').select('*').eq('is_active', true).order('sort_order'),
        supabase.from('apply_specializations').select('*').eq('is_active', true).order('name'),
        supabase.from('apply_program_tabs').select('*').eq('is_active', true).order('sort_order'),
        supabase.from('apply_rankings').select('*').eq('is_active', true).order('sort_order'),
        supabase.from('apply_placement_stats').select('*').eq('is_active', true).order('sort_order'),
        supabase.from('apply_testimonials').select('*').eq('is_active', true).order('sort_order'),
      ])

      if (stRes.data) setStates(stRes.data)
      if (ctRes.data) setCities(ctRes.data)
      if (pgRes.data) setPrograms(pgRes.data)
      if (spRes.data) setSpecializations(spRes.data)
      if (tabsRes.data) setProgramTabs(tabsRes.data)
      if (rkRes.data) setRankings(rkRes.data)
      if (plRes.data) setPlacementStats(plRes.data)
      if (tmRes.data) setTestimonials(tmRes.data)
    }

    loadCatalog()
  }, [])

  // Restore saved applicant session if present
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw || !supabase) return
      const parsed = JSON.parse(raw)
      if (!parsed?.id) return

      supabase
        .from('apply_registrations')
        .select('*')
        .eq('id', parsed.id)
        .maybeSingle()
        .then(async ({ data: reg }) => {
          if (reg) {
            setActiveRegistration(reg)
            const { data: appRow } = await supabase
              .from('apply_applications')
              .select('*')
              .eq('registration_id', reg.id)
              .maybeSingle()
            setActiveApplication(appRow || null)
          } else {
            localStorage.removeItem(STORAGE_KEY)
          }
        })
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [])

  const handleAuthSuccess = (reg, appRow) => {
    setActiveRegistration(reg)
    setActiveApplication(appRow || null)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ id: reg.id, application_no: reg.application_no }))
    } catch {
      // ignore storage quota errors
    }
    setViewMode('portal')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleLogout = () => {
    setActiveRegistration(null)
    setActiveApplication(null)
    setViewMode('landing')
    localStorage.removeItem(STORAGE_KEY)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectProgramFromCatalog = (programId) => {
    setSelectedProgramPreset(programId)
    setProgramPresetKey((k) => k + 1)
    setViewMode('landing')
    setTimeout(() => {
      const el = document.getElementById('apply-form')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }, 40)
  }

  return (
    <div className="site-shell">
      <Header
        activeApplicant={activeRegistration}
        onOpenPortal={() => setViewMode('portal')}
      />

      {viewMode === 'portal' && activeRegistration ? (
        <ApplicationPortal
          key={activeRegistration.id}
          registration={activeRegistration}
          application={activeApplication}
          onBackHome={() => setViewMode('landing')}
          onLogout={handleLogout}
          onApplicationUpdated={(updated) => setActiveApplication(updated)}
        />
      ) : (
        <main>
          <HeroSection
            states={states}
            cities={cities}
            programs={programs}
            specializations={specializations}
            selectedProgramPreset={selectedProgramPreset}
            programPresetKey={programPresetKey}
            onAuthSuccess={handleAuthSuccess}
          />
          <LandingSections
            programTabs={programTabs}
            rankings={rankings}
            placementStats={placementStats}
            testimonials={testimonials}
            programs={programs}
            onSelectProgram={handleSelectProgramFromCatalog}
            onOpenBrochure={() => setShowBrochure(true)}
          />
        </main>
      )}

      {viewMode === 'landing' && (
        <button
          type="button"
          className="download-brochure-fixed"
          onClick={() => setShowBrochure(true)}
        >
          <FileText size={16} strokeWidth={2.2} />
          <span>Download Brochure</span>
        </button>
      )}

      {showBrochure && (
        <BrochureModal
          programs={programs}
          onClose={() => setShowBrochure(false)}
        />
      )}
    </div>
  )
}

export default App
