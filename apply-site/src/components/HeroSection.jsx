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
    </section>
  )
}
