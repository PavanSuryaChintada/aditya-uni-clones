import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  User,
  Users,
  Code2,
  ClipboardCheck,
  Check,
  Plus,
  Trash2,
  Loader2,
  CheckCircle2,
} from 'lucide-react'
import { BrandMark } from '../components/BrandMark'
import {
  THEMES,
  REFERRAL_SOURCES,
  STATES,
  COLLEGES,
  DIETARY_OPTIONS,
  TSHIRT_SIZES,
} from '../data/siteData'
import { supabase } from '../lib/supabase'

const WIZARD_STEPS = [
  { num: 1, title: 'Team', sub: 'Name & theme', icon: Sparkles },
  { num: 2, title: 'Team lead', sub: 'Primary contact', icon: User },
  { num: 3, title: 'Members', sub: '4–6 builders', icon: Users },
  { num: 4, title: 'Project', sub: 'Level 1 submission', icon: Code2 },
  { num: 5, title: 'Review', sub: 'Confirm & submit', icon: ClipboardCheck },
]

export function RegisterPage() {
  const [params] = useSearchParams()
  const initialTheme = params.get('theme') || ''

  const [step, setStep] = useState(1)
  const [teamName, setTeamName] = useState('')
  const [themeId, setThemeId] = useState(
    THEMES.some((t) => t.id === initialTheme) ? initialTheme : ''
  )
  const [source, setSource] = useState('')

  const [lead, setLead] = useState({
    name: '',
    email: '',
    phone: '',
    college: 'Aditya University',
    state: 'Andhra Pradesh',
    branch: 'CSE',
    year: 'III Year',
    tshirt: 'L',
    dietary: 'Vegetarian',
  })

  const [members, setMembers] = useState([
    { name: '', email: '', college: 'Aditya University' },
    { name: '', email: '', college: 'Aditya University' },
    { name: '', email: '', college: 'Aditya University' },
  ])

  const [project, setProject] = useState({
    title: '',
    problemStatement: '',
    targetUsers: '',
    abstract: '',
    githubUrl: '',
    demoVideoUrl: '',
    techStack: '',
  })

  const [rulesAccepted, setRulesAccepted] = useState(false)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [submittedRef, setSubmittedRef] = useState('')

  const selectedTheme = THEMES.find((t) => t.id === themeId)
  const totalMembers = 1 + members.length
  const sameCollege = members.every(
    (m) => !m.college.trim() || m.college.trim().toLowerCase() === lead.college.trim().toLowerCase()
  )

  const liveJson = {
    team: teamName.trim() || null,
    theme: selectedTheme ? selectedTheme.title : null,
    lead: lead.name.trim() || null,
    lead_email: lead.email.trim() || null,
    members: totalMembers,
    same_college: sameCollege,
    project_title: project.title.trim() || null,
    level: 1,
    fee: 0,
  }

  function updateMember(idx, field, val) {
    setMembers((prev) => prev.map((m, i) => (i === idx ? { ...m, [field]: val } : m)))
  }

  function addMember() {
    if (members.length < 5) {
      setMembers((prev) => [...prev, { name: '', email: '', college: lead.college }])
    }
  }

  function removeMember(idx) {
    if (members.length > 3) {
      setMembers((prev) => prev.filter((_, i) => i !== idx))
    }
  }

  function validateStep(s) {
    if (s === 1) {
      if (teamName.trim().length < 3 || teamName.trim().length > 40) {
        return 'Team name must be between 3 and 40 characters.'
      }
      if (!themeId) return 'Please select a theme.'
    }
    if (s === 2) {
      if (!lead.name.trim()) return 'Enter the team lead name.'
      if (!lead.email.includes('@')) return 'Enter a valid email address.'
      if (lead.phone.replace(/\D/g, '').length < 10) return 'Enter a valid phone number.'
      if (!lead.college.trim()) return 'Enter your college or university.'
    }
    if (s === 3) {
      const missing = members.some((m) => !m.name.trim() || !m.email.includes('@'))
      if (missing) return 'Please provide name and valid email for all team members.'
    }
    if (s === 4) {
      if (!project.title.trim()) return 'Enter your project title.'
      if (!project.abstract.trim()) return 'Provide a short abstract / pitch summary.'
    }
    return ''
  }

  function handleNext() {
    const err = validateStep(step)
    if (err) {
      setError(err)
      return
    }
    setError('')
    setStep((s) => Math.min(5, s + 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleSubmit() {
    if (!rulesAccepted) {
      setError('Please confirm that you accept the rules & eligibility criteria.')
      return
    }
    setError('')
    setSaving(true)
    const ref = `HWA26-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
    try {
      const { error: dbErr } = await supabase.from('codeforge_registrations').insert({
        team_ref: ref,
        team_name: teamName.trim(),
        leader_name: lead.name.trim(),
        leader_email: lead.email.trim().toLowerCase(),
        leader_mobile: lead.phone.trim(),
        college_name: lead.college.trim(),
        branch: lead.branch,
        year_of_study: lead.year,
        state: lead.state,
        theme_title: selectedTheme?.title || 'Open Innovation',
        team_size: totalMembers,
        tshirt_size: lead.tshirt,
        dietary_prefs: [lead.dietary],
        tech_stack: project.techStack
          ? project.techStack
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
        github_url: project.githubUrl.trim() || null,
        demo_video_url: project.demoVideoUrl.trim() || null,
        pitch_summary: project.abstract.trim() || project.title.trim(),
        rules_accepted: true,
      })
      if (dbErr) throw dbErr
      setSubmittedRef(ref)
    } catch (err) {
      setError(err.message || 'Could not submit registration. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  if (submittedRef) {
    return (
      <main className="min-h-screen bg-paper">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
          <BrandMark />
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-ink-950/70 hover:text-ink-950">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
        </header>
        <div className="mx-auto max-w-xl px-5 py-16 text-center">
          <div className="rounded-3xl border border-line bg-white p-10 shadow-sm">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#0f7b3f]/15 text-[#0f7b3f]">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <h1 className="mt-6 font-display text-4xl text-ink-950">Registration submitted</h1>
            <p className="mt-3 text-sm text-ink-950/70">
              Your team <strong>{teamName}</strong> has been registered for Level 1 screening.
            </p>
            <div className="mt-6 rounded-2xl border border-gold-bright/30 bg-[#fff8f3] p-5">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-ink-950/55">
                Team Reference ID
              </div>
              <div className="mt-1 font-mono text-2xl font-bold text-gold-bright">
                {submittedRef}
              </div>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/" className="btn-primary">
                Back to home <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/shortlisted" className="btn-ghost">
                View shortlisted
              </Link>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-paper">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <BrandMark />
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-ink-950/70 transition hover:text-ink-950"
        >
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-20 lg:grid-cols-[290px_1fr]">
        {/* Left Sidebar */}
        <aside className="space-y-6">
          {/* Mobile progress */}
          <div className="lg:hidden">
            <div className="flex items-center justify-between text-sm">
              <span className="font-mono text-gold-bright">Step {step} of 5</span>
              <span className="text-ink-950/65">{WIZARD_STEPS[step - 1].title}</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-950/10">
              <div
                className="h-full rounded-full bg-gold-bright transition-all"
                style={{ width: `${(step / 5) * 100}%` }}
              />
            </div>
          </div>

          {/* Desktop steps */}
          <div className="glass hidden rounded-2xl border border-line bg-white p-5 lg:block">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-semibold text-ink-950">Level 1 registration</h2>
              <span className="rounded-full bg-[#0f7b3f]/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0f7b3f]">
                FREE
              </span>
            </div>

            <ol className="relative space-y-1">
              <div className="absolute bottom-6 left-[19px] top-6 w-px bg-ink-950/10" />
              {WIZARD_STEPS.map((s) => {
                const Icon = s.icon
                const active = s.num === step
                const done = s.num < step
                return (
                  <li key={s.num}>
                    <button
                      type="button"
                      disabled={s.num > step}
                      onClick={() => setStep(s.num)}
                      className={`relative flex w-full items-center gap-3 rounded-xl px-1.5 py-2.5 text-left transition ${
                        active ? 'bg-ink-950/[0.05]' : 'hover:bg-ink-950/[0.03]'
                      } disabled:cursor-default`}
                    >
                      <span
                        className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border transition ${
                          active
                            ? 'border-gold-bright bg-gold-bright text-white shadow-[0_0_20px_-2px_rgba(244,112,37,0.5)]'
                            : done
                            ? 'border-gold-bright bg-gold-bright/15 text-gold-bright'
                            : 'border-ink-950/15 bg-paper text-ink-950/45'
                        }`}
                      >
                        {done ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                      </span>
                      <span>
                        <span
                          className={`block text-sm font-medium ${
                            active || done ? 'text-ink-950' : 'text-ink-950/50'
                          }`}
                        >
                          {s.title}
                        </span>
                        <span className="block text-xs text-ink-950/45">{s.sub}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Live JSON preview */}
          <div className="hidden overflow-hidden rounded-2xl border border-line bg-ink-950 text-white lg:block">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[11px] text-white/60">
              <span>team.json · live</span>
              <span className="h-2 w-2 rounded-full bg-[#0f7b3f]" />
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-white/85">
              {JSON.stringify(liveJson, null, 2)}
            </pre>
          </div>
        </aside>

        {/* Main Form Panel */}
        <section className="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-10">
          {step === 1 && (
            <div>
              <h1 className="font-display text-4xl text-ink-950">Name your team</h1>
              <p className="mt-2 text-ink-950/65">
                Pick a name that will look great on the leaderboard.
              </p>

              <label className="mt-8 block">
                <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.18em] text-ink-950">
                  Team name
                </span>
                <input
                  className="input-field w-full"
                  placeholder="e.g., Quantum Wolves"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  maxLength={40}
                />
                <span className="mt-1.5 block text-xs text-ink-950/50">
                  3–40 characters. Must be unique across the hackathon.
                </span>
              </label>

              <div className="mt-7">
                <span className="mb-3 block font-label text-xs font-bold uppercase tracking-[0.18em] text-ink-950">
                  Theme <span className="text-gold-bright">*</span>
                </span>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {THEMES.map((t) => {
                    const selected = themeId === t.id
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setThemeId(t.id)}
                        className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                          selected
                            ? 'border-gold-bright bg-gold-bright/10 text-ink-950 ring-2 ring-gold-bright/20'
                            : 'border-line bg-paper text-ink-950/80 hover:border-gold-bright/60'
                        }`}
                      >
                        {t.title}
                      </button>
                    )
                  })}
                </div>
                <p className="mt-2 text-xs text-ink-950/55">
                  Every team registers under one theme. If your idea doesn&apos;t fit any of the
                  seven tracks, choose Open Innovation.
                </p>
              </div>

              <label className="mt-7 block">
                <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.18em] text-ink-950">
                  Where did you hear about HackWithAditya?
                </span>
                <select
                  className="input-field w-full"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                >
                  <option value="">Select one</option>
                  {REFERRAL_SOURCES.map((src) => (
                    <option key={src} value={src}>
                      {src}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}

          {step === 2 && (
            <div>
              <h1 className="font-display text-4xl text-ink-950">Team lead</h1>
              <p className="mt-2 text-ink-950/65">Primary contact for all updates and Level 2 shortlist notices.</p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <label>
                  <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.16em]">Full name *</span>
                  <input className="input-field w-full" value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} />
                </label>
                <label>
                  <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.16em]">Email *</span>
                  <input type="email" className="input-field w-full" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} />
                </label>
                <label>
                  <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.16em]">Phone *</span>
                  <input type="tel" placeholder="+91 98765 43210" className="input-field w-full" value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value })} />
                </label>
                <label>
                  <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.16em]">College / University *</span>
                  <input list="hwa-colleges" className="input-field w-full" value={lead.college} onChange={(e) => setLead({ ...lead, college: e.target.value })} />
                  <datalist id="hwa-colleges">
                    {COLLEGES.map((c) => <option key={c} value={c} />)}
                  </datalist>
                </label>
                <label>
                  <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.16em]">State</span>
                  <select className="input-field w-full" value={lead.state} onChange={(e) => setLead({ ...lead, state: e.target.value })}>
                    {STATES.map((st) => <option key={st} value={st}>{st}</option>)}
                  </select>
                </label>
                <label>
                  <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.16em]">Branch</span>
                  <input className="input-field w-full" value={lead.branch} onChange={(e) => setLead({ ...lead, branch: e.target.value })} />
                </label>
                <label>
                  <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.16em]">T-shirt size</span>
                  <select className="input-field w-full" value={lead.tshirt} onChange={(e) => setLead({ ...lead, tshirt: e.target.value })}>
                    {TSHIRT_SIZES.map((sz) => <option key={sz} value={sz}>{sz}</option>)}
                  </select>
                </label>
                <label>
                  <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.16em]">Dietary preference</span>
                  <select className="input-field w-full" value={lead.dietary} onChange={(e) => setLead({ ...lead, dietary: e.target.value })}>
                    {DIETARY_OPTIONS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </label>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h1 className="font-display text-4xl text-ink-950">Team members</h1>
                  <p className="mt-2 text-ink-950/65">
                    Add 3–5 teammates (4–6 builders total including the lead).
                  </p>
                </div>
                <button
                  type="button"
                  disabled={members.length >= 5}
                  onClick={addMember}
                  className="btn-ghost !py-2 text-xs font-label uppercase tracking-[0.12em]"
                >
                  <Plus className="h-4 w-4" /> Add member
                </button>
              </div>

              <div className="mt-8 space-y-4">
                {members.map((m, idx) => (
                  <div key={idx} className="rounded-2xl border border-line bg-paper p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-xs font-bold uppercase text-gold-bright">
                        Member {idx + 2}
                      </span>
                      {members.length > 3 && (
                        <button
                          type="button"
                          onClick={() => removeMember(idx)}
                          className="text-ink-950/45 hover:text-red"
                          aria-label="Remove member"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        className="input-field w-full"
                        placeholder="Full name *"
                        value={m.name}
                        onChange={(e) => updateMember(idx, 'name', e.target.value)}
                      />
                      <input
                        type="email"
                        className="input-field w-full"
                        placeholder="Email *"
                        value={m.email}
                        onChange={(e) => updateMember(idx, 'email', e.target.value)}
                      />
                      <input
                        className="input-field w-full"
                        placeholder="College"
                        value={m.college}
                        onChange={(e) => updateMember(idx, 'college', e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h1 className="font-display text-4xl text-ink-950">Project details</h1>
              <p className="mt-2 text-ink-950/65">Tell reviewers about your existing working prototype.</p>

              <div className="mt-8 space-y-5">
                <label className="block">
                  <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.16em]">Project title *</span>
                  <input className="input-field w-full" value={project.title} onChange={(e) => setProject({ ...project, title: e.target.value })} />
                </label>
                <label className="block">
                  <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.16em]">Abstract &amp; working prototype summary *</span>
                  <textarea rows={4} className="input-field w-full" value={project.abstract} onChange={(e) => setProject({ ...project, abstract: e.target.value })} />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label>
                    <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.16em]">GitHub URL</span>
                    <input type="url" placeholder="https://github.com/..." className="input-field w-full" value={project.githubUrl} onChange={(e) => setProject({ ...project, githubUrl: e.target.value })} />
                  </label>
                  <label>
                    <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.16em]">Demo video URL</span>
                    <input type="url" placeholder="https://youtu.be/..." className="input-field w-full" value={project.demoVideoUrl} onChange={(e) => setProject({ ...project, demoVideoUrl: e.target.value })} />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-2 block font-label text-xs font-bold uppercase tracking-[0.16em]">Tech stack (comma separated)</span>
                  <input className="input-field w-full" placeholder="React, Node.js, PostgreSQL" value={project.techStack} onChange={(e) => setProject({ ...project, techStack: e.target.value })} />
                </label>
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <h1 className="font-display text-4xl text-ink-950">Review &amp; submit</h1>
              <p className="mt-2 text-ink-950/65">
                Double-check your team details before submitting your free Level 1 entry.
              </p>

              <div className="mt-8 space-y-4 rounded-2xl border border-line bg-paper p-6 text-sm">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="font-mono text-[11px] uppercase text-ink-950/50">Team</div>
                    <div className="font-semibold text-ink-950">{teamName}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase text-ink-950/50">Theme</div>
                    <div className="font-semibold text-ink-950">{selectedTheme?.title}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase text-ink-950/50">Team lead</div>
                    <div className="font-semibold text-ink-950">{lead.name} ({lead.email})</div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase text-ink-950/50">Team size</div>
                    <div className="font-semibold text-ink-950">{totalMembers} builders</div>
                  </div>
                  <div className="sm:col-span-2">
                    <div className="font-mono text-[11px] uppercase text-ink-950/50">Project</div>
                    <div className="font-semibold text-ink-950">{project.title}</div>
                  </div>
                </div>
              </div>

              <label className="mt-6 flex items-start gap-3 text-sm text-ink-950/80">
                <input
                  type="checkbox"
                  checked={rulesAccepted}
                  onChange={(e) => setRulesAccepted(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#f47025]"
                />
                <span>
                  I confirm all team details are accurate and we agree to the{' '}
                  <Link to="/rules" className="font-semibold text-gold-bright hover:underline">
                    HackWithAditya 2026 rules &amp; eligibility
                  </Link>
                  .
                </span>
              </label>
            </div>
          )}

          {error && <p className="mt-5 text-sm font-medium text-red">{error}</p>}

          <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => {
                setError('')
                setStep((s) => Math.max(1, s - 1))
              }}
              className="btn-ghost"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>

            {step < 5 ? (
              <button type="button" onClick={handleNext} className="btn-primary">
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={saving}
                onClick={handleSubmit}
                className="btn-primary"
              >
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
                  </>
                ) : (
                  <>
                    Submit registration <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
