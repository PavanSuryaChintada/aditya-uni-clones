import { useState, useEffect } from 'react'
import {
  CheckCircle2,
  Phone,
  MessageSquare,
  GraduationCap,
  Lock,
  Loader2,
  Download,
} from 'lucide-react'
import { supabase, generateBrochureDownload } from '../lib/supabase'
import { HELPLINE_NUMBER } from '../data/fallbackData'

export function HeroSection({
  slides,
  programs,
  onNotify,
  onTrackCta,
  onOpenWhatsApp,
  onOpenFullApp,
}) {
  // Default to index 4 (5th slide: "Executive MBA for Working Professionals – Admissions Closing Soon") to match screenshot exactly!
  const defaultIdx = Math.max(
    0,
    slides.findIndex((s) => s.slide_key === 'slide-5-closing-soon')
  )
  const [activeIdx, setActiveIdx] = useState(defaultIdx >= 0 ? defaultIdx : 0)
  const [isPaused, setIsPaused] = useState(false)

  const [form, setForm] = useState({
    full_name: '',
    mobile: '',
    email: '',
    specialization: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submittedRef, setSubmittedRef] = useState('')

  useEffect(() => {
    if (isPaused || slides.length <= 1) return
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [isPaused, slides.length])

  const currentSlide = slides[activeIdx] || slides[0]
  const highlights = Array.isArray(currentSlide?.highlights)
    ? currentSlide.highlights
    : []

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.full_name.trim() || !form.mobile.trim() || !form.email.trim() || !form.specialization) {
      onNotify({
        type: 'error',
        title: 'Missing Required Fields',
        message: 'Please fill in Full Name, Mobile Number, Email, and Specialization.',
      })
      return
    }
    const cleanPhone = form.mobile.replace(/\D/g, '')
    if (cleanPhone.length < 10) {
      onNotify({
        type: 'error',
        title: 'Invalid Mobile Number',
        message: 'Please enter a valid 10-digit mobile number.',
      })
      return
    }

    setSubmitting(true)
    const localRef = `OMB-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      const { error: leadErr } = await supabase.from('online_counseling_leads').insert({
        lead_ref: localRef,
        full_name: form.full_name.trim(),
        mobile: form.mobile.trim(),
        email: form.email.trim().toLowerCase(),
        specialization: form.specialization,
        source_section: 'Hero Counseling Card',
        source_slide: activeIdx + 1,
        brochure_downloaded: true,
        consent_accepted: true,
      })

      if (leadErr) throw leadErr

      await supabase.from('online_brochure_downloads').insert({
        full_name: form.full_name.trim(),
        email: form.email.trim().toLowerCase(),
        mobile: form.mobile.trim(),
        specialization: form.specialization,
        brochure_type: 'Executive MBA + AI Certification Brochure',
        source_section: 'Hero Counseling Card',
      })

      setSubmittedRef(localRef)
      generateBrochureDownload({
        ...form,
        lead_ref: localRef,
      })
      onNotify({
        type: 'success',
        title: 'Counseling Booked & Brochure Downloaded!',
        message: `Ref: ${localRef}. Our advisor will call ${form.mobile.trim()} shortly.`,
      })
      setForm({ full_name: '', mobile: '', email: '', specialization: '' })
    } catch (err) {
      onNotify({
        type: 'error',
        title: 'Submission Failed',
        message: err.message || 'Could not save your request. Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="top"
      className="hero-carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Executive MBA Highlights and Counseling Form"
    >
      {/* Background slides cross-fade */}
      <div className="hero-bg-layer">
        {slides.map((s, idx) => (
          <div
            key={s.slide_key || idx}
            className={`hero-bg-slide ${idx === activeIdx ? 'is-active' : ''}`}
            style={{ backgroundImage: `url(${s.background_url})` }}
            aria-hidden={idx !== activeIdx}
          />
        ))}
        <div className="hero-overlay-gradient" />
      </div>

      <div className="hero-inner">
        {/* Left Copy Column */}
        <div className="hero-left">
          <div className="hero-badge-pill">
            <span className="hero-badge-dot" />
            <span>{currentSlide?.badge_text || 'Admissions Closing Soon'}</span>
          </div>

          <h1 className="hero-title">
            {currentSlide?.headline_white}{' '}
            <span className="hero-title-gold">{currentSlide?.headline_gold}</span>
          </h1>

          <p className="hero-subtitle">{currentSlide?.subtitle}</p>

          <ul className="hero-highlights">
            {highlights.slice(0, 4).map((item) => (
              <li key={item}>
                <CheckCircle2 size={17} className="hero-check-icon" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="hero-contact-row">
            <a
              href={`tel:+91${HELPLINE_NUMBER}`}
              className="hero-contact-link"
              onClick={() => onTrackCta('phone_call', 'hero')}
            >
              <Phone size={15} className="hero-phone-coral" />
              <span className="muted-lbl">Call:</span>
              <span className="gold-val">{HELPLINE_NUMBER}</span>
            </a>
            <span className="hero-contact-sep" aria-hidden="true">|</span>
            <button
              type="button"
              className="hero-contact-link as-btn"
              onClick={() => {
                onTrackCta('whatsapp', 'hero')
                onOpenWhatsApp()
              }}
            >
              <MessageSquare size={15} className="hero-wa-ico" />
              <span className="gold-val">WhatsApp Chat</span>
            </button>
          </div>
        </div>

        {/* Right Floating Counseling Form Card */}
        <div className="hero-card-wrap">
          <div className="counseling-card" id="counseling-form">
            <div className="card-top-pill">
              <GraduationCap size={14} />
              <span>Limited Seats — Apply Today</span>
            </div>

            <h2 className="card-title">Get Free Counseling</h2>
            <p className="card-subtitle">Fill in your details — we&apos;ll call you back</p>

            {submittedRef ? (
              <div className="card-success-box">
                <CheckCircle2 size={36} className="success-check" />
                <h3>Thank You! We&apos;ll Call You Back</h3>
                <p>
                  Your brochure download has started. Reference ID:{' '}
                  <strong>{submittedRef}</strong>
                </p>
                <div className="card-success-actions">
                  <button
                    type="button"
                    className="btn-navy-full"
                    onClick={() => onOpenFullApp()}
                  >
                    Complete Full Application
                  </button>
                  <button
                    type="button"
                    className="btn-link-subtle"
                    onClick={() => setSubmittedRef('')}
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form className="counseling-form" onSubmit={handleSubmit} noValidate>
                <label className="sr-only" htmlFor="hero-full-name">Full Name</label>
                <input
                  id="hero-full-name"
                  type="text"
                  placeholder="Full Name *"
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  required
                  autoComplete="name"
                />

                <label className="sr-only" htmlFor="hero-mobile">Mobile Number</label>
                <input
                  id="hero-mobile"
                  type="tel"
                  placeholder="Mobile Number *"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  required
                  autoComplete="tel"
                />

                <label className="sr-only" htmlFor="hero-email">Email</label>
                <input
                  id="hero-email"
                  type="email"
                  placeholder="Email *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  autoComplete="email"
                />

                <label className="sr-only" htmlFor="hero-spec">Choose Specialization</label>
                <div className="select-wrap">
                  <select
                    id="hero-spec"
                    value={form.specialization}
                    onChange={(e) => setForm({ ...form, specialization: e.target.value })}
                    required
                  >
                    <option value="">Choose Specialization *</option>
                    {programs.map((p) => (
                      <option key={p.slug} value={p.specialization_name}>
                        {p.specialization_name}
                      </option>
                    ))}
                  </select>
                </div>

                <button type="submit" className="btn-navy-full" disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Download size={15} className="btn-ico-opt" />
                      <span>Download Brochure &amp; Get Counseling</span>
                    </>
                  )}
                </button>

                <p className="card-privacy-note">
                  <Lock size={12} className="lock-amber" />
                  <span>
                    Your data is safe. By submitting you agree to be contacted by Aditya
                    University.
                  </span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* 7 Carousel Pagination Dots */}
      <div className="hero-dots" role="tablist" aria-label="Hero slides">
        {slides.map((s, idx) => (
          <button
            key={s.slide_key || idx}
            type="button"
            role="tab"
            aria-selected={idx === activeIdx}
            aria-label={`Slide ${idx + 1}: ${s.badge_text}`}
            className={`hero-dot ${idx === activeIdx ? 'is-active' : ''}`}
            onClick={() => setActiveIdx(idx)}
          />
        ))}
      </div>
    </section>
  )
}
