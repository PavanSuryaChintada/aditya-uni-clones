import { FileText } from 'lucide-react'
import heroCampus from '../assets/hero-campus.jpg'
import { AuthCard } from './AuthCard'

export function HeroSection({
  states,
  cities,
  programs,
  specializations,
  selectedProgramPreset,
  programPresetKey,
  onAuthSuccess,
  onOpenBrochure,
}) {
  return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${heroCampus})` }}
      aria-label="Aditya University Admissions Hero"
    >
      <div className="hero-blue-overlay" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">
            EMBARK ON A TRANSFORMATIVE JOURNEY TOWARDS
          </p>
          <h1 className="hero-banner-title">
            ACADEMIC EXCELLENCE AND PERSONAL GROWTH
          </h1>
        </div>

        <div className="hero-card-slot">
          <AuthCard
            key={programPresetKey || 'default'}
            states={states}
            cities={cities}
            programs={programs}
            specializations={specializations}
            selectedProgramPreset={selectedProgramPreset}
            onAuthSuccess={onAuthSuccess}
          />
        </div>
      </div>

      <button
        type="button"
        className="download-brochure-fab"
        onClick={onOpenBrochure}
      >
        <FileText size={16} strokeWidth={2.2} />
        <span>Download Brochure</span>
      </button>
    </section>
  )
}
