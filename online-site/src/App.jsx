import { useState, useEffect, useCallback, useMemo } from 'react'
import {
  CheckCircle2,
  ChevronDown,
  Award,
  Briefcase,
  Cpu,
  Clock,
  Globe,
  TrendingUp,
  Star,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Search,
  Sparkles,
  FileText,
} from 'lucide-react'
import { supabase } from './lib/supabase'
import {
  FALLBACK_SLIDES,
  FALLBACK_PROGRAMS,
  FALLBACK_CURRICULUM,
  FALLBACK_TESTIMONIALS,
  FALLBACK_FAQS,
  HELPLINE_NUMBER,
} from './data/fallbackData'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { AdityaWordmark, AccreditationBadges } from './components/BrandBadges'
import {
  EmiCalculatorSection,
  CallbackSection,
  FullApplicationModal,
  FeedbackSection,
  NewsletterBar,
} from './components/InteractiveForms'
import { WhatsAppWidget } from './components/WhatsAppWidget'
import { ToastStack } from './components/Toast'

const CURRENT_YEAR = new Date().getFullYear()

export default function App() {
  const [slides, setSlides] = useState(FALLBACK_SLIDES)
  const [programs, setPrograms] = useState(FALLBACK_PROGRAMS)
  const [curriculum, setCurriculum] = useState(FALLBACK_CURRICULUM)
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS)
  const [faqs, setFaqs] = useState(FALLBACK_FAQS)

  const [programSearch, setProgramSearch] = useState('')
  const [onlyPopular, setOnlyPopular] = useState(false)
  const [activeSemester, setActiveSemester] = useState(1)
  const [openFaqIdx, setOpenFaqIdx] = useState(0)
  const [waOpen, setWaOpen] = useState(false)
  const [appModal, setAppModal] = useState({ open: false, spec: '' })
  const [toasts, setToasts] = useState([])

  const notify = useCallback(({ type = 'success', title = '', message = '' }) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev, { id, type, title, message }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 5200)
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const trackCta = useCallback((ctaType, sourceSection) => {
    supabase
      .from('online_cta_clicks')
      .insert({
        cta_type: ctaType,
        source_section: sourceSection,
        page_url: window.location.href,
      })
      .then(() => {})
      .catch(() => {})
  }, [])

  // Live hydration from Supabase
  useEffect(() => {
    let active = true
    async function loadData() {
      const [sRes, pRes, cRes, tRes, fRes] = await Promise.all([
        supabase.from('online_hero_slides').select('*').eq('is_active', true).order('sort_order'),
        supabase.from('online_programs').select('*').order('sort_order'),
        supabase.from('online_curriculum_modules').select('*').order('sort_order'),
        supabase.from('online_testimonials').select('*').order('sort_order'),
        supabase.from('online_faqs').select('*').order('sort_order'),
      ])
      if (!active) return
      if (sRes.data?.length) setSlides(sRes.data)
      if (pRes.data?.length) setPrograms(pRes.data)
      if (cRes.data?.length) setCurriculum(cRes.data)
      if (tRes.data?.length) setTestimonials(tRes.data)
      if (fRes.data?.length) setFaqs(fRes.data)
    }
    loadData()
    return () => {
      active = false
    }
  }, [])

  const filteredPrograms = useMemo(() => {
    return programs.filter((p) => {
      if (onlyPopular && !p.is_popular) return false
      if (!programSearch.trim()) return true
      const q = programSearch.toLowerCase()
      return (
        p.specialization_name.toLowerCase().includes(q) ||
        p.program_title.toLowerCase().includes(q) ||
        (p.ai_credential || '').toLowerCase().includes(q) ||
        (p.tools_covered || []).some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [programs, programSearch, onlyPopular])

  const semesterModules = useMemo(
    () => curriculum.filter((m) => m.semester_no === activeSemester),
    [curriculum, activeSemester]
  )

  const semesterTitle = semesterModules[0]?.semester_title || `Semester ${activeSemester}`

  return (
    <div className="page-shell">
      {/* 1. EXACT HEADER REPLICA */}
      <Header
        onTrackCta={trackCta}
        onOpenWhatsApp={() => setWaOpen(true)}
      />

      {/* 2. EXACT HERO CAROUSEL + FLOATING COUNSELING CARD */}
      <HeroSection
        slides={slides}
        programs={programs}
        onNotify={notify}
        onTrackCta={trackCta}
        onOpenWhatsApp={() => setWaOpen(true)}
        onOpenFullApp={(spec = '') => setAppModal({ open: true, spec })}
      />

      {/* 3. EXACT "ACCREDITED & RECOGNIZED BY" STRIP */}
      <section className="accredited-strip-section" aria-label="Accredited and Recognized By">
        <div className="container-wide">
          <h2 className="accredited-heading">ACCREDITED &amp; RECOGNIZED BY</h2>
          <div className="accredited-box">
            <AdityaWordmark compact />
            <div className="acc-v-divider" aria-hidden="true" />
            <AccreditationBadges compact />
          </div>
        </div>
      </section>

      {/* 4. KEY METRICS & PROGRAM ADVANTAGES */}
      <section className="stats-band">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <Award size={24} className="stat-ico" />
              <strong>NAAC A++</strong>
              <span>Top Grade Institutional Accreditation</span>
            </div>
            <div className="stat-item">
              <Cpu size={24} className="stat-ico" />
              <strong>AI + MBA</strong>
              <span>SUNY PG Diploma in AI Pathway</span>
            </div>
            <div className="stat-item">
              <Briefcase size={24} className="stat-ico" />
              <strong>Big 4 Labs</strong>
              <span>Live Deloitte, PwC, EY &amp; KPMG Cases</span>
            </div>
            <div className="stat-item">
              <TrendingUp size={24} className="stat-ico" />
              <strong>54% Avg</strong>
              <span>Reported Mid-Career Salary Hike</span>
            </div>
            <div className="stat-item">
              <Clock size={24} className="stat-ico" />
              <strong>Weekends</strong>
              <span>100% Online Live Sat &amp; Sun Classes</span>
            </div>
            <div className="stat-item">
              <Globe size={24} className="stat-ico" />
              <strong>50,000+</strong>
              <span>Global Aditya Alumni Network</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SPECIALIZATIONS DIRECTORY (with Live Search & Filter Inputs) */}
      <section id="specializations" className="section-block section-white">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">CAREER-ALIGNED TRACKS</span>
            <h2>Executive MBA Specializations</h2>
            <p>Choose from {programs.length} industry-curated tracks powered by GenAI tools, live capstones, and weekend flexibility.</p>
          </div>

          <div className="filter-toolbar">
            <div className="search-input-wrap">
              <Search size={16} />
              <input
                type="search"
                placeholder="Search specialization, tool (Python, Power BI, SAP)..."
                value={programSearch}
                onChange={(e) => setProgramSearch(e.target.value)}
                aria-label="Search specializations"
              />
            </div>

            <label className="filter-pill-toggle">
              <input
                type="checkbox"
                checked={onlyPopular}
                onChange={(e) => setOnlyPopular(e.target.checked)}
              />
              <Sparkles size={14} />
              <span>Most Popular Only</span>
            </label>

            <button
              type="button"
              className="btn-navy-inline"
              onClick={() => setAppModal({ open: true, spec: '' })}
            >
              <FileText size={15} />
              <span>Open Full Application Form</span>
            </button>
          </div>

          <div className="programs-grid">
            {filteredPrograms.map((prog) => (
              <article key={prog.slug} className="spec-card">
                <div className="spec-card-top">
                  {prog.is_popular ? (
                    <span className="spec-tag is-gold">Most Popular</span>
                  ) : (
                    <span className="spec-tag">Executive Track</span>
                  )}
                  <span className="seats-pill">{prog.seats_left || 10} seats left</span>
                </div>

                <h3>{prog.specialization_name}</h3>
                <p className="spec-meta">{prog.duration} · {prog.mode}</p>
                <div className="spec-ai-line">
                  <Cpu size={14} />
                  <span>{prog.ai_credential}</span>
                </div>

                <ul className="spec-list">
                  {(prog.highlights || []).map((h) => (
                    <li key={h}>
                      <CheckCircle2 size={14} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="spec-tools">
                  {(prog.tools_covered || []).slice(0, 4).map((tool) => (
                    <span key={tool} className="tool-chip">{tool}</span>
                  ))}
                </div>

                <div className="spec-card-footer">
                  <div>
                    <small>Starting EMI</small>
                    <strong>₹{Number(prog.emi_starting || 9999).toLocaleString('en-IN')}/mo</strong>
                  </div>
                  <button
                    type="button"
                    className="btn-spec-apply"
                    onClick={() => setAppModal({ open: true, spec: prog.specialization_name })}
                  >
                    <span>Apply Now</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredPrograms.length === 0 && (
            <div className="empty-state">
              No specializations matched &ldquo;{programSearch}&rdquo;. Try clearing your filter.
            </div>
          )}
        </div>
      </section>

      {/* 6. 4-SEMESTER CURRICULUM EXPLORER */}
      <section id="curriculum" className="section-block section-light">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">2 YEARS · 4 SEMESTERS</span>
            <h2>AI-Integrated Executive Curriculum</h2>
            <p>Built with global faculty and Big 4 practitioners so Monday decisions reflect Saturday learnings.</p>
          </div>

          <div className="sem-tabs" role="tablist" aria-label="Curriculum semesters">
            {[1, 2, 3, 4].map((sem) => (
              <button
                key={sem}
                type="button"
                role="tab"
                aria-selected={activeSemester === sem}
                className={`sem-tab ${activeSemester === sem ? 'is-active' : ''}`}
                onClick={() => setActiveSemester(sem)}
              >
                Semester {sem}
              </button>
            ))}
          </div>

          <div className="curriculum-panel">
            <h3>{semesterTitle}</h3>
            <div className="modules-grid">
              {semesterModules.map((mod) => (
                <div key={mod.module_code} className="module-card">
                  <div className="module-top">
                    <span className="module-code">{mod.module_code}</span>
                    <span className={`module-track ${mod.track === 'AI Certification' ? 'is-ai' : ''}`}>
                      {mod.track}
                    </span>
                  </div>
                  <h4>{mod.module_name}</h4>
                  <p>{mod.summary}</p>
                  <span className="module-credits">{mod.credits} Credits</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE FEE, SCHOLARSHIP & EMI CALCULATOR (DB-INTEGRATED) */}
      <EmiCalculatorSection programs={programs} onNotify={notify} />

      {/* 8. ALUMNI OUTCOMES / TESTIMONIALS */}
      <section id="alumni" className="section-block section-white">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">PROVEN CAREER OUTCOMES</span>
            <h2>Hear From Working Professionals Like You</h2>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <article key={t.full_name} className="testi-card">
                <div className="testi-stars">
                  {Array.from({ length: t.rating || 5 }).map((_, idx) => (
                    <Star key={idx} size={14} fill="#F0B92D" color="#F0B92D" />
                  ))}
                  {t.salary_hike && <span className="hike-badge">{t.salary_hike}</span>}
                </div>
                <p className="testi-quote">&ldquo;{t.quote}&rdquo;</p>
                <div className="testi-person">
                  <div className="testi-avatar" style={{ background: t.accent_color || '#13294B' }}>
                    {t.initials}
                  </div>
                  <div>
                    <strong>{t.full_name}</strong>
                    <span>{t.role_before} → <em>{t.role_after}</em></span>
                    <small>{t.company} · {t.specialization}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SCHEDULE 1-ON-1 CALLBACK FORM (DB-INTEGRATED) */}
      <CallbackSection programs={programs} onNotify={notify} />

      {/* 10. FAQ ACCORDION */}
      <section id="faq" className="section-block section-white">
        <div className="container narrow">
          <div className="section-head">
            <span className="section-eyebrow">GOT QUESTIONS?</span>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div className="faq-list">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx
              return (
                <div key={faq.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>
                      <small className="faq-cat">{faq.category}</small>
                      {faq.question}
                    </span>
                    <ChevronDown size={18} className="faq-chevron" />
                  </button>
                  {isOpen && <div className="faq-answer">{faq.answer}</div>}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 11. FEEDBACK, RATING, NPS & FILE UPLOAD SECTION (DB-INTEGRATED) */}
      <FeedbackSection onNotify={notify} />

      {/* 12. FOOTER WITH DB-INTEGRATED NEWSLETTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo-white">
                <AdityaWordmark compact />
              </div>
              <p>
                Aditya University Online empowers working professionals with NAAC A++ accredited
                management degrees integrated with AI certifications and Big 4 industry exposure.
              </p>
              <div className="footer-contact-list">
                <a href={`tel:+91${HELPLINE_NUMBER}`}><Phone size={14} /> +91 {HELPLINE_NUMBER}</a>
                <a href="mailto:online@adityauniversity.in"><Mail size={14} /> online@adityauniversity.in</a>
                <span><MapPin size={14} /> Surampalem, Kakinada District, Andhra Pradesh</span>
              </div>
            </div>

            <div className="footer-links">
              <h4>Quick Links</h4>
              <a href="#specializations">Specializations</a>
              <a href="#curriculum">4-Semester Curriculum</a>
              <a href="#emi-calculator">EMI &amp; Scholarship Calc</a>
              <a href="#callback-scheduler">Book 1-on-1 Call</a>
              <a href="#faq">FAQs</a>
              <button type="button" className="footer-link-btn" onClick={() => setAppModal({ open: true, spec: '' })}>
                Full Application Form
              </button>
            </div>

            <div className="footer-newsletter">
              <NewsletterBar onNotify={notify} />
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {CURRENT_YEAR} Aditya University Online. All rights reserved.</span>
            <span>NAAC A++ · NIRF 151–200 · NBA Tier 1 · AACSB Member</span>
          </div>
        </div>
      </footer>

      {/* FULL APPLICATION MODAL (Every Input Type + Storage Upload) */}
      <FullApplicationModal
        isOpen={appModal.open}
        initialSpec={appModal.spec}
        programs={programs}
        onClose={() => setAppModal({ open: false, spec: '' })}
        onNotify={notify}
      />

      {/* FLOATING WHATSAPP CHAT WIDGET (Matches Screenshot Green FAB + Online Dot) */}
      <WhatsAppWidget
        isOpen={waOpen}
        onToggle={() => setWaOpen((v) => !v)}
        onTrackCta={trackCta}
      />

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}
