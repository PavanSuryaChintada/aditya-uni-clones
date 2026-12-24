import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { ProgramsSection } from './components/ProgramsSection'
import { BrochureModal } from './components/BrochureModal'
import { ApplicationPortal } from './components/ApplicationPortal'
import { supabase } from './lib/supabase'

const STORAGE_KEY = 'au_apply_active_applicant'

export function App() {
  const [states, setStates] = useState([])
  const [cities, setCities] = useState([])
  const [programs, setPrograms] = useState([])
  const [specializations, setSpecializations] = useState([])
  const [stats, setStats] = useState([])
  const [showBrochure, setShowBrochure] = useState(false)
  const [selectedProgramPreset, setSelectedProgramPreset] = useState(null)
  const [programPresetKey, setProgramPresetKey] = useState(0)

  const [viewMode, setViewMode] = useState('landing') // 'landing' | 'portal'
  const [activeRegistration, setActiveRegistration] = useState(null)
  const [activeApplication, setActiveApplication] = useState(null)

  // Load reference tables live from Supabase
  useEffect(() => {
    async function loadCatalog() {
      if (!supabase) return
      const [stRes, ctRes, pgRes, spRes, statsRes] = await Promise.all([
        supabase.from('apply_states').select('id, code, name').eq('is_active', true).order('name'),
        supabase.from('apply_cities').select('id, state_id, name').eq('is_active', true).order('name'),
        supabase.from('apply_programs').select('*').eq('is_active', true).order('sort_order'),
        supabase.from('apply_specializations').select('*').eq('is_active', true).order('name'),
        supabase.from('university_stats').select('*').limit(4),
      ])

      if (stRes.data) setStates(stRes.data)
      if (ctRes.data) setCities(ctRes.data)
      if (pgRes.data) setPrograms(pgRes.data)
      if (spRes.data) setSpecializations(spRes.data)
      if (statsRes.data) setStats(statsRes.data)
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
    const el = document.getElementById('apply-form')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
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
            onOpenBrochure={() => setShowBrochure(true)}
          />
          <ProgramsSection
            programs={programs}
            specializations={specializations}
            stats={stats}
            onSelectProgram={handleSelectProgramFromCatalog}
          />
        </main>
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
