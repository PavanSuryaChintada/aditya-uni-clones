import { useState, useEffect, useCallback, useMemo } from 'react'
import {
  CheckCircle2,
  AlertCircle,
  X,
  Upload,
  Loader2,
  Search,
  Trophy,
  Star,
  Send,
  Calendar,
  Mail,
  ShieldCheck,
  ArrowDown,
} from 'lucide-react'
import { supabase, uploadAicFile } from './lib/supabase'

const FALLBACK_CHALLENGES = [
  { track_code: 'AIC-01', title: 'Autonomous Research & Citation Agent', category: 'Reasoning', difficulty: 'Day-2 Core', prize_pool: '₹60,000', description: 'Design an agent that decomposes complex queries, verifies sources, and outputs hallucination-free briefs.', eval_focus: ['Accuracy', 'Citation Traceability', 'Latency'] },
  { track_code: 'AIC-02', title: 'Anti-Phishing Browser & Email Sentinel', category: 'Security', difficulty: 'Flagship', prize_pool: '₹55,000', description: 'Build an agentic guardian that inspects URLs, DOM clones, and social-engineering tactics in real time.', eval_focus: ['Precision', 'Explainability', 'Zero False Trust'] },
  { track_code: 'AIC-03', title: 'Smart Campus Operations Copilot', category: 'Automation', difficulty: 'Day-2 Core', prize_pool: '₹50,000', description: 'Coordinate schedules, lab slots, help tickets, and circulars through safe multi-tool workflows.', eval_focus: ['Tool Reliability', 'UX Clarity', 'Safety'] },
  { track_code: 'AIC-04', title: 'Codebase Debug & PR Verification Agent', category: 'DevTools', difficulty: 'Advanced', prize_pool: '₹60,000', description: 'Autonomously reproduce failing tests, propose minimal patches, and verify diffs cleanly.', eval_focus: ['Pass@1', 'Diff Minimality', 'Speed'] },
]

const FALLBACK_LEADERBOARD = [
  { team_code: 'VEDA-101', team_name: 'Obsidian Minds', agent_name: 'VeriCite v2', track_code: 'AIC-01', score: 94.60, latency_ms: 380, rank_order: 1 },
  { team_code: 'VEDA-108', team_name: 'Sentinel Crew', agent_name: 'PhishGuard AI', track_code: 'AIC-02', score: 92.10, latency_ms: 295, rank_order: 2 },
  { team_code: 'VEDA-114', team_name: 'Agentic Owls', agent_name: 'PatchPilot', track_code: 'AIC-04', score: 90.40, latency_ms: 510, rank_order: 3 },
  { team_code: 'VEDA-122', team_name: 'Aditya Nova', agent_name: 'CampusFlow', track_code: 'AIC-03', score: 88.75, latency_ms: 420, rank_order: 4 },
  { team_code: 'VEDA-131', team_name: 'Vector Forge', agent_name: 'CiteLoop', track_code: 'AIC-01', score: 86.20, latency_ms: 465, rank_order: 5 },
]

const FRAMEWORKS = ['LangGraph', 'ADK', 'CrewAI', 'AutoGen', 'OpenAI Agents', 'Custom Python', 'React UI', 'Supabase']
const EVAL_METRICS = ['Accuracy', 'Tool Safety', 'Low Latency', 'Citation Grounding', 'Cost Efficiency']
const LIKED_TAGS = ['Aesthetic UI', 'Clear Problem Tracks', 'Fast Submission', 'Live Leaderboard', 'Mentor Support']

function toggle(arr, val) {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]
}

function VedaOrbitSeal() {
  return (
    <div className="veda-orbit-wrap" aria-label="VEDA 2K26">
      <svg width="136" height="122" viewBox="0 0 150 132" fill="none" aria-hidden="true" className="veda-orbit-svg">
        <ellipse cx="75" cy="66" rx="58" ry="26" stroke="rgba(220,210,235,0.6)" strokeWidth="1" transform="rotate(-38 75 66)" />
        <ellipse cx="75" cy="66" rx="56" ry="22" stroke="rgba(220,210,235,0.45)" strokeWidth="0.9" transform="rotate(14 75 66)" />
        <circle cx="96" cy="21" r="4.2" fill="#E0916F" />
        <circle cx="48" cy="108" r="4.2" fill="#E0916F" />
        <circle cx="24" cy="54" r="1.4" fill="rgba(255,255,255,0.65)" />
        <circle cx="122" cy="78" r="1.4" fill="rgba(255,255,255,0.65)" />
      </svg>
      <div className="veda-orbit-text">
        <span>VEDA</span>
        <span>2 K 26</span>
      </div>
    </div>
  )
}

export default function App() {
  const [progress, setProgress] = useState(0)
  const [challenges, setChallenges] = useState(FALLBACK_CHALLENGES)
  const [leaderboard, setLeaderboard] = useState(FALLBACK_LEADERBOARD)
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('All')

  // Day-2 AI Agent Submission (ALL input types)
  const [sub, setSub] = useState({
    team_name: '', agent_name: '', leader_name: '', leader_email: '', leader_mobile: '',
    department: 'CSE', year_of_study: 'III Year', track_title: FALLBACK_CHALLENGES[0].title,
    llm_provider: 'Gemini / Vertex', agent_category: 'Multi-Agent Workflow',
    autonomy_tier: 'Human-in-the-Loop', team_size: 3,
    frameworks_used: ['LangGraph', 'Supabase'], eval_metrics: ['Accuracy', 'Tool Safety'],
    readiness_score: 8, github_url: '', live_demo_url: '',
    preferred_jury_date: '2026-12-25', preferred_jury_time: '14:30',
    agent_accent_color: '#E0916F', is_open_source: true, has_guardrails: true,
    need_mentor_review: false, architecture_notes: '', consent_accepted: true,
  })
  const [archFile, setArchFile] = useState(null)
  const [deckFile, setDeckFile] = useState(null)
  const [subBusy, setSubBusy] = useState(false)
  const [entryRef, setEntryRef] = useState('')

  // Mentor Booking, Feedback, Newsletter
  const [mnt, setMnt] = useState({ team_name: '', leader_email: '', leader_mobile: '', topic: 'Tool-Calling & Guardrails', preferred_date: '2026-12-25', preferred_time: '11:00', urgency: 3, question: '' })
  const [mntBusy, setMntBusy] = useState(false)

  const [fb, setFb] = useState({ is_anonymous: false, full_name: '', email: '', rating: 5, nps_score: 9, liked_tags: ['Aesthetic UI'], message: '' })
  const [fbFile, setFbFile] = useState(null)
  const [fbBusy, setFbBusy] = useState(false)

  const [nl, setNl] = useState({ full_name: '', email: '', frequency: 'Live Updates', topics: ['Day-2 Finishes', 'Workshops'] })
  const [nlBusy, setNlBusy] = useState(false)

  const [toasts, setToasts] = useState([])
  const notify = useCallback((type, title, message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((p) => [...p, { id, type, title, message }])
    setTimeout(() => setToasts((p) => p.filter((x) => x.id !== id)), 4500)
  }, [])

  // Smooth initialization bar 0 -> 100 matching screenshot
  useEffect(() => {
    const start = performance.now()
    const dur = 1100
    let raf = 0
    const tick = (now) => {
      const pct = Math.min(100, Math.round(((now - start) / dur) * 100))
      setProgress(pct)
      if (pct < 100) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    let active = true
    Promise.all([
      supabase.from('aic_challenges').select('*').order('sort_order'),
      supabase.from('aic_leaderboard').select('*').order('rank_order'),
    ]).then(([ch, lb]) => {
      if (!active) return
      if (ch.data?.length) setChallenges(ch.data)
      if (lb.data?.length) setLeaderboard(lb.data)
    })
    return () => { active = false }
  }, [])

  const filteredChallenges = useMemo(() => {
    return challenges.filter((c) => {
      if (catFilter !== 'All' && c.category !== catFilter) return false
      if (!search.trim()) return true
      const q = search.toLowerCase()
      return c.title.toLowerCase().includes(q) || c.track_code.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
    })
  }, [challenges, search, catFilter])

  async function submitEntry(e) {
    e.preventDefault()
    if (!sub.team_name.trim() || !sub.agent_name.trim() || !sub.leader_email.trim() || !sub.architecture_notes.trim()) {
      notify('error', 'Missing Required Fields', 'Complete team name, agent name, email, and architecture notes.')
      return
    }
    setSubBusy(true)
    const ref = `VEDA-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      let archMeta = { url: null, name: null, size: null }
      let deckMeta = { url: null, name: null }
      if (archFile) archMeta = await uploadAicFile(archFile, 'architecture')
      if (deckFile) deckMeta = await uploadAicFile(deckFile, 'decks')

      const { error } = await supabase.from('aic_submissions').insert({
        entry_ref: ref, ...sub,
        leader_email: sub.leader_email.trim().toLowerCase(),
        team_size: Number(sub.team_size),
        github_url: sub.github_url.trim() || null,
        live_demo_url: sub.live_demo_url.trim() || null,
        arch_pdf_url: archMeta.url, arch_pdf_name: archMeta.name, arch_pdf_size_bytes: archMeta.size,
        demo_deck_url: deckMeta.url, demo_deck_name: deckMeta.name,
      })
      if (error) throw error
      setEntryRef(ref)
      notify('success', 'Day-2 Entry Submitted!', `Ref: ${ref} stored in Supabase.`)
    } catch (err) {
      notify('error', 'Submission Error', err.message)
    } finally { setSubBusy(false) }
  }

  async function submitMentor(e) {
    e.preventDefault()
    if (!mnt.team_name.trim() || !mnt.leader_email.trim() || !mnt.question.trim()) return
    setMntBusy(true)
    const ref = `MNT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      const { error } = await supabase.from('aic_mentor_bookings').insert({
        booking_ref: ref, ...mnt, leader_email: mnt.leader_email.trim().toLowerCase(),
      })
      if (error) throw error
      notify('success', 'Mentor Slot Booked', `Ref: ${ref}`)
      setMnt({ ...mnt, question: '' })
    } catch (err) {
      notify('error', 'Error', err.message)
    } finally { setMntBusy(false) }
  }

  async function submitFeedback(e) {
    e.preventDefault()
    if (!fb.message.trim()) return
    setFbBusy(true)
    const ref = `AFD-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      let att = { url: null, name: null }
      if (fbFile) att = await uploadAicFile(fbFile, 'feedback')
      const { error } = await supabase.from('aic_feedback').insert({
        ticket_ref: ref, ...fb,
        full_name: fb.is_anonymous ? 'Anonymous' : fb.full_name || null,
        email: fb.is_anonymous ? null : fb.email || null,
        attachment_url: att.url, attachment_name: att.name,
      })
      if (error) throw error
      notify('success', 'Feedback Saved', `Ref: ${ref}`)
      setFb({ ...fb, message: '' }); setFbFile(null)
    } catch (err) {
      notify('error', 'Error', err.message)
    } finally { setFbBusy(false) }
  }

  async function submitNewsletter(e) {
    e.preventDefault()
    if (!nl.email.trim()) return
    setNlBusy(true)
    try {
      const { error } = await supabase.from('aic_newsletter').insert({ ...nl, email: nl.email.trim().toLowerCase() })
      if (error && error.code === '23505') notify('info', 'Already Subscribed', 'You are on the VEDA 2K26 alert list.')
      else if (error) throw error
      else { notify('success', 'Subscribed!', `${nl.frequency} updates active for ${nl.email}.`); setNl({ ...nl, full_name: '', email: '' }) }
    } catch (err) {
      notify('error', 'Error', err.message)
    } finally { setNlBusy(false) }
  }

  return (
    <div className="veda-shell">
      {/* 1. EXACT COSMIC GRID HERO REPLICA */}
      <section className="veda-hero" aria-label="VEDA 2K26 AI Agent Challenge">
        <div className="veda-glow" aria-hidden="true" />

        <div className="veda-topbar">
          <span>VEDA &nbsp;/&nbsp; AI AGENT CHALLENGE</span>
          <nav className="veda-mini-nav" aria-label="Section links">
            <a href="#tracks">Tracks</a>
            <a href="#submit">Submit Agent</a>
            <a href="#leaderboard">Leaderboard</a>
            <a href="#mentor">Mentor Desk</a>
          </nav>
        </div>

        <div className="veda-hero-center">
          <VedaOrbitSeal />

          <div className="veda-eyebrow">
            <span className="veda-dot" aria-hidden="true" />
            <span>INITIALIZING EXPERIENCE</span>
          </div>

          <h1 className="veda-title">
            Welcome To<br />
            Day-2 Of AI<br />
            Agent Challenge
          </h1>

          <p className="veda-subtitle">
            Build intelligent ideas. Shape what<br />
            comes next.
          </p>

          <a href="#tracks" className="veda-enter-cue" aria-label="Scroll to challenges">
            <ArrowDown size={14} /> <span>Enter Day-2 Workspace</span>
          </a>
        </div>

        <div className="veda-progress-bar-row" aria-label="Initialization progress">
          <div className="veda-progress-track">
            <div className="veda-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="veda-progress-num">
            {String(progress).padStart(3, ' ')} /<br />100
          </span>
        </div>
      </section>

      {/* 2. DAY-2 CHALLENGE TRACKS */}
      <section id="tracks" className="veda-section">
        <div className="veda-container">
          <div className="veda-sec-head">
            <span className="veda-tag">● DAY-2 PROBLEM TRACKS</span>
            <h2>Choose Your Agent Track</h2>
            <div className="veda-filter-row">
              <div className="veda-search">
                <Search size={14} />
                <input type="search" placeholder="Search track..." value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <div className="veda-filter-tabs">
                {['All', 'Reasoning', 'Security', 'Automation', 'DevTools'].map((c) => (
                  <button key={c} type="button" className={catFilter === c ? 'is-on' : ''} onClick={() => setCatFilter(c)}>{c}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="veda-tracks-grid">
            {filteredChallenges.map((ch) => (
              <article key={ch.track_code} className="veda-card">
                <div className="vc-top">
                  <span className="vc-code">{ch.track_code} · {ch.category}</span>
                  <span className="vc-prize"><Trophy size={12} /> {ch.prize_pool}</span>
                </div>
                <h3>{ch.title}</h3>
                <p>{ch.description}</p>
                <div className="vc-tags">
                  {(ch.eval_focus || []).map((t) => <span key={t}>{t}</span>)}
                </div>
                <a href="#submit" className="vc-btn" onClick={() => setSub((p) => ({ ...p, track_title: ch.title }))}>
                  Select Track →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SUBMIT AI AGENT (Every Input Type + Uploads!) */}
      <section id="submit" className="veda-section alt">
        <div className="veda-container">
          <div className="veda-sec-head">
            <span className="veda-tag">● FINAL SUBMISSION ENGINE</span>
            <h2>Submit Your Day-2 AI Agent</h2>
            <p>All fields persist directly to Supabase (<code>aic_submissions</code>) and files upload to <code>aic-uploads</code>.</p>
          </div>

          {entryRef ? (
            <div className="veda-success">
              <CheckCircle2 size={40} className="ico-coral" />
              <h3>Agent Submission Logged!</h3>
              <p>Reference ID: <strong>{entryRef}</strong></p>
              <div className="veda-badge-preview" style={{ borderColor: sub.agent_accent_color }}>
                <span style={{ color: sub.agent_accent_color }}>VEDA 2K26 // DAY-2</span>
                <strong>{sub.agent_name}</strong>
                <small>{sub.team_name} · {sub.track_title}</small>
              </div>
              <button type="button" className="btn-veda-coral" onClick={() => setEntryRef('')}>Submit Another Agent</button>
            </div>
          ) : (
            <form className="veda-form-card" onSubmit={submitEntry}>
              <div className="veda-grid-3">
                <div className="veda-field"><label>Team Name *</label><input type="text" placeholder="e.g., Obsidian Minds" value={sub.team_name} onChange={(e) => setSub({ ...sub, team_name: e.target.value })} required /></div>
                <div className="veda-field"><label>Agent Name *</label><input type="text" placeholder="e.g., VeriCite v2" value={sub.agent_name} onChange={(e) => setSub({ ...sub, agent_name: e.target.value })} required /></div>
                <div className="veda-field"><label>Leader Name *</label><input type="text" value={sub.leader_name} onChange={(e) => setSub({ ...sub, leader_name: e.target.value })} required /></div>
                <div className="veda-field"><label>Leader Email *</label><input type="email" value={sub.leader_email} onChange={(e) => setSub({ ...sub, leader_email: e.target.value })} required /></div>
                <div className="veda-field"><label>Leader Mobile *</label><input type="tel" value={sub.leader_mobile} onChange={(e) => setSub({ ...sub, leader_mobile: e.target.value })} required /></div>
                <div className="veda-field"><label>Team Size (1–5)</label><input type="number" min="1" max="5" value={sub.team_size} onChange={(e) => setSub({ ...sub, team_size: e.target.value })} /></div>
                <div className="veda-field">
                  <label>Challenge Track</label>
                  <select value={sub.track_title} onChange={(e) => setSub({ ...sub, track_title: e.target.value })}>
                    {challenges.map((c) => <option key={c.track_code}>{c.title}</option>)}
                  </select>
                </div>
                <div className="veda-field">
                  <label>LLM / Model Stack</label>
                  <select value={sub.llm_provider} onChange={(e) => setSub({ ...sub, llm_provider: e.target.value })}>
                    <option>Gemini / Vertex</option><option>OpenAI GPT</option><option>Claude</option><option>Llama / Local Ollama</option><option>Hybrid Multi-Model</option>
                  </select>
                </div>
                <div className="veda-field">
                  <label>Department</label>
                  <select value={sub.department} onChange={(e) => setSub({ ...sub, department: e.target.value })}>
                    {['CSE', 'AI & ML', 'Data Science', 'IT', 'ECE', 'MCA', 'Other'].map((d) => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div className="veda-field"><label>GitHub Repo URL</label><input type="url" placeholder="https://github.com/..." value={sub.github_url} onChange={(e) => setSub({ ...sub, github_url: e.target.value })} /></div>
                <div className="veda-field"><label>Live Demo URL</label><input type="url" placeholder="https://..." value={sub.live_demo_url} onChange={(e) => setSub({ ...sub, live_demo_url: e.target.value })} /></div>
                <div className="veda-field">
                  <label>Agent Badge Accent</label>
                  <div className="veda-color-row">
                    <input type="color" value={sub.agent_accent_color} onChange={(e) => setSub({ ...sub, agent_accent_color: e.target.value })} />
                    <span style={{ background: sub.agent_accent_color }}>{sub.agent_accent_color.toUpperCase()}</span>
                  </div>
                </div>
                <div className="veda-field"><label>Preferred Jury Date</label><input type="date" value={sub.preferred_jury_date} onChange={(e) => setSub({ ...sub, preferred_jury_date: e.target.value })} /></div>
                <div className="veda-field"><label>Preferred Jury Time</label><input type="time" value={sub.preferred_jury_time} onChange={(e) => setSub({ ...sub, preferred_jury_time: e.target.value })} /></div>
                <div className="veda-field">
                  <div className="veda-range-head"><label>Readiness Score</label><strong>{sub.readiness_score}/10</strong></div>
                  <input type="range" min="1" max="10" value={sub.readiness_score} onChange={(e) => setSub({ ...sub, readiness_score: Number(e.target.value) })} />
                </div>
              </div>

              <div className="veda-grid-2">
                <div className="veda-field">
                  <label>Autonomy Tier</label>
                  <div className="veda-chips">
                    {['Copilot', 'Human-in-the-Loop', 'Fully Autonomous'].map((a) => (
                      <label key={a} className={`veda-chip ${sub.autonomy_tier === a ? 'is-on' : ''}`}>
                        <input type="radio" name="auto-tier" checked={sub.autonomy_tier === a} onChange={() => setSub({ ...sub, autonomy_tier: a })} />
                        <span>{a}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="veda-field">
                  <label>Primary Evaluation Focus</label>
                  <div className="veda-chips">
                    {EVAL_METRICS.map((m) => (
                      <label key={m} className={`veda-chip ${sub.eval_metrics.includes(m) ? 'is-on' : ''}`}>
                        <input type="checkbox" checked={sub.eval_metrics.includes(m)} onChange={() => setSub({ ...sub, eval_metrics: toggle(sub.eval_metrics, m) })} />
                        <span>{m}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="veda-field">
                <label>Frameworks &amp; Stack</label>
                <div className="veda-chips">
                  {FRAMEWORKS.map((f) => (
                    <label key={f} className={`veda-chip ${sub.frameworks_used.includes(f) ? 'is-on' : ''}`}>
                      <input type="checkbox" checked={sub.frameworks_used.includes(f)} onChange={() => setSub({ ...sub, frameworks_used: toggle(sub.frameworks_used, f) })} />
                      <span>{f}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="veda-grid-2">
                <label className="veda-drop">
                  <input type="file" accept=".pdf,.doc,.docx,image/*" onChange={(e) => setArchFile(e.target.files?.[0] || null)} />
                  <Upload size={17} />
                  <strong>{archFile ? archFile.name : 'Upload Architecture Diagram / PDF (max 5MB)'}</strong>
                  <span>Stored in Supabase aic-uploads</span>
                </label>
                <label className="veda-drop">
                  <input type="file" accept=".pdf,.ppt,.pptx,image/*" onChange={(e) => setDeckFile(e.target.files?.[0] || null)} />
                  <Upload size={17} />
                  <strong>{deckFile ? deckFile.name : 'Upload Demo Deck / Screenshot (optional)'}</strong>
                  <span>PDF, PPTX, PNG, JPG</span>
                </label>
              </div>

              <div className="veda-field"><label>Architecture &amp; Prompt Strategy *</label><textarea rows="3" placeholder="Outline your agent loop, tool calls, memory, and safety checks..." value={sub.architecture_notes} onChange={(e) => setSub({ ...sub, architecture_notes: e.target.value })} required /></div>

              <div className="veda-toggles">
                <label className="veda-toggle"><input type="checkbox" checked={sub.is_open_source} onChange={(e) => setSub({ ...sub, is_open_source: e.target.checked })} /><span className="veda-track" /><span>Open-source repo</span></label>
                <label className="veda-toggle"><input type="checkbox" checked={sub.has_guardrails} onChange={(e) => setSub({ ...sub, has_guardrails: e.target.checked })} /><span className="veda-track" /><span>Includes safety guardrails</span></label>
                <label className="veda-toggle"><input type="checkbox" checked={sub.need_mentor_review} onChange={(e) => setSub({ ...sub, need_mentor_review: e.target.checked })} /><span className="veda-track" /><span>Request pre-jury mentor check</span></label>
              </div>

              <div className="veda-submit-row">
                <span className="veda-secure"><ShieldCheck size={14} /> Direct Supabase Sync</span>
                <button type="submit" className="btn-veda-coral" disabled={subBusy}>
                  {subBusy ? <Loader2 size={15} className="spin" /> : <Send size={14} />}
                  <span>{subBusy ? 'Submitting...' : 'Submit Day-2 Agent'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 4. LEADERBOARD & MENTOR DESK */}
      <section id="leaderboard" className="veda-section">
        <div className="veda-container veda-grid-2-gap">
          <div className="veda-form-card">
            <span className="veda-tag">● LIVE EVALUATION</span>
            <h3>Day-2 Agent Leaderboard</h3>
            <div className="veda-lb-list">
              {leaderboard.map((row) => (
                <div key={row.team_code} className="veda-lb-row">
                  <span className="lb-idx">0{row.rank_order}</span>
                  <div className="lb-info">
                    <strong>{row.agent_name}</strong>
                    <small>{row.team_name} · {row.track_code}</small>
                  </div>
                  <div className="lb-pts">
                    <strong>{Number(row.score).toFixed(2)}</strong>
                    <small>{row.latency_ms}ms avg</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form id="mentor" className="veda-form-card veda-form-stack" onSubmit={submitMentor}>
            <span className="veda-tag">● MENTOR CHECKPOINT</span>
            <h3><Calendar size={17} /> Book a 15-Min Review</h3>
            <div className="veda-grid-2">
              <div className="veda-field"><label>Team Name *</label><input type="text" value={mnt.team_name} onChange={(e) => setMnt({ ...mnt, team_name: e.target.value })} required /></div>
              <div className="veda-field"><label>Email *</label><input type="email" value={mnt.leader_email} onChange={(e) => setMnt({ ...mnt, leader_email: e.target.value })} required /></div>
              <div className="veda-field"><label>Date</label><input type="date" value={mnt.preferred_date} onChange={(e) => setMnt({ ...mnt, preferred_date: e.target.value })} /></div>
              <div className="veda-field"><label>Time</label><input type="time" value={mnt.preferred_time} onChange={(e) => setMnt({ ...mnt, preferred_time: e.target.value })} /></div>
            </div>
            <div className="veda-field">
              <label>Review Topic</label>
              <select value={mnt.topic} onChange={(e) => setMnt({ ...mnt, topic: e.target.value })}>
                <option>Tool-Calling &amp; Guardrails</option><option>Evaluation Metrics</option><option>Deployment &amp; Latency</option><option>Pitch &amp; Demo Polish</option>
              </select>
            </div>
            <div className="veda-field"><div className="veda-range-head"><label>Urgency</label><strong>{mnt.urgency}/5</strong></div><input type="range" min="1" max="5" value={mnt.urgency} onChange={(e) => setMnt({ ...mnt, urgency: Number(e.target.value) })} /></div>
            <div className="veda-field"><label>Question *</label><textarea rows="2" value={mnt.question} onChange={(e) => setMnt({ ...mnt, question: e.target.value })} required /></div>
            <button type="submit" className="btn-veda-coral full" disabled={mntBusy}>{mntBusy ? 'Booking...' : 'Book Mentor Slot'}</button>
          </form>
        </div>
      </section>

      {/* 5. FEEDBACK & NEWSLETTER */}
      <section className="veda-section alt">
        <div className="veda-container veda-grid-2-gap">
          <form className="veda-form-card veda-form-stack" onSubmit={submitFeedback}>
            <span className="veda-tag">● FEEDBACK</span>
            <h3>Rate Day-2 Experience</h3>
            <div className="veda-stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" onClick={() => setFb({ ...fb, rating: n })} aria-label={`${n} star`}>
                  <Star size={20} fill={n <= fb.rating ? '#E0916F' : 'none'} color={n <= fb.rating ? '#E0916F' : '#6F6383'} />
                </button>
              ))}
              <span>{fb.rating}/5</span>
            </div>
            <div className="veda-field"><div className="veda-range-head"><label>NPS (0–10)</label><strong>{fb.nps_score}/10</strong></div><input type="range" min="0" max="10" value={fb.nps_score} onChange={(e) => setFb({ ...fb, nps_score: Number(e.target.value) })} /></div>
            <div className="veda-chips">
              {LIKED_TAGS.map((t) => (
                <label key={t} className={`veda-chip ${fb.liked_tags.includes(t) ? 'is-on' : ''}`}>
                  <input type="checkbox" checked={fb.liked_tags.includes(t)} onChange={() => setFb({ ...fb, liked_tags: toggle(fb.liked_tags, t) })} />
                  <span>{t}</span>
                </label>
              ))}
            </div>
            <label className="veda-toggle"><input type="checkbox" checked={fb.is_anonymous} onChange={(e) => setFb({ ...fb, is_anonymous: e.target.checked })} /><span className="veda-track" /><span>Anonymous</span></label>
            {!fb.is_anonymous && (
              <div className="veda-grid-2">
                <div className="veda-field"><input type="text" placeholder="Name" value={fb.full_name} onChange={(e) => setFb({ ...fb, full_name: e.target.value })} /></div>
                <div className="veda-field"><input type="email" placeholder="Email" value={fb.email} onChange={(e) => setFb({ ...fb, email: e.target.value })} /></div>
              </div>
            )}
            <div className="veda-field"><textarea rows="2" placeholder="Share thoughts..." value={fb.message} onChange={(e) => setFb({ ...fb, message: e.target.value })} required /></div>
            <div className="veda-submit-row">
              <label className="veda-file-chip"><input type="file" accept=".pdf,image/*" onChange={(e) => setFbFile(e.target.files?.[0] || null)} /><Upload size={14} /> {fbFile ? fbFile.name : 'Attach File'}</label>
              <button type="submit" className="btn-veda-coral" disabled={fbBusy}>{fbBusy ? 'Sending...' : 'Submit'}</button>
            </div>
          </form>

          <form className="veda-form-card veda-form-stack" onSubmit={submitNewsletter}>
            <span className="veda-tag">● CHALLENGE DISPATCH</span>
            <h3><Mail size={17} /> VEDA 2K26 Alerts</h3>
            <p className="veda-muted">Receive finalist announcements, Day-2 checkpoints, and prize ceremony schedules.</p>
            <div className="veda-field"><label>Name</label><input type="text" value={nl.full_name} onChange={(e) => setNl({ ...nl, full_name: e.target.value })} /></div>
            <div className="veda-field"><label>Email *</label><input type="email" value={nl.email} onChange={(e) => setNl({ ...nl, email: e.target.value })} required /></div>
            <div className="veda-chips">
              {['Live Updates', 'Daily Digest'].map((f) => (
                <label key={f} className={`veda-chip ${nl.frequency === f ? 'is-on' : ''}`}>
                  <input type="radio" name="anl-f" checked={nl.frequency === f} onChange={() => setNl({ ...nl, frequency: f })} />
                  <span>{f}</span>
                </label>
              ))}
            </div>
            <button type="submit" className="btn-veda-coral full" disabled={nlBusy}>{nlBusy ? 'Subscribing...' : 'Subscribe'}</button>
          </form>
        </div>
      </section>

      {toasts.length > 0 && (
        <div className="veda-toasts" role="status" aria-live="polite">
          {toasts.map((t) => (
            <div key={t.id} className={`veda-toast is-${t.type}`}>
              {t.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
              <div><strong>{t.title}</strong><span>{t.message}</span></div>
              <button type="button" onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))}><X size={14} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
