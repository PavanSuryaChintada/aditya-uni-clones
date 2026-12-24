import { useState } from 'react'
import {
  Sparkles,
  Send,
  Upload,
  Star,
  ShieldCheck,
  Loader2,
  X,
  ExternalLink,
  Mail,
  CheckCircle2,
  LifeBuoy,
} from 'lucide-react'
import { supabase, uploadAuraFile } from '../lib/supabase'

const FEATURE_OPTIONS = [
  'Visual Accuracy',
  'Phishing Warning Popup',
  'AI Prompt Sandbox',
  'Dark Campus Theme',
  'Privacy Notice',
]

function toggleArr(arr, v) {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]
}

function generateSafeReply(prompt, mode) {
  const q = prompt.toLowerCase()
  if (q.includes('phish') || q.includes('fake') || q.includes('safe') || q.includes('url')) {
    return `[${mode}] Always verify every letter of the URL in your browser bar before signing in. Official Aditya University Aura lives at https://aura.adityauniversity.in (note the full spelling "university").`
  }
  if (q.includes('aura') || q.includes('login') || q.includes('password')) {
    return `[${mode}] This Aura demo NEVER stores, logs, or transmits usernames or passwords. Real accounts are provisioned solely by Aditya University administrators on the official domain.`
  }
  return `[${mode}] Thanks for testing the Aura Demo Prompt Studio! This response is simulated client-side for educational demonstration. Prompt saved (without any credentials) to Supabase.`
}

export function PrivacyPolicyModal({ isOpen, onClose }) {
  if (!isOpen) return null
  return (
    <div className="aura-modal-backdrop" role="dialog" aria-modal="true" aria-label="Privacy Policy and Phishing Safety Notice">
      <div className="aura-modal">
        <div className="aura-modal-head">
          <div>
            <span className="aura-eyebrow">TRANSPARENCY &amp; SAFETY</span>
            <h2>Privacy Policy &amp; Demo Disclosure</h2>
          </div>
          <button type="button" className="aura-modal-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <div className="aura-modal-body">
          <p>
            This <strong>Aura UI replica</strong> is built intentionally as part of an educational
            <strong> phishing-prevention demonstration</strong> and is <strong>not intended to harm anyone</strong>.
          </p>
          <ul className="aura-policy-list">
            <li><strong>Zero Credential Capture:</strong> The Sign In form clears input locally and never sends or stores usernames or passwords to any database or server.</li>
            <li><strong>Non-Sensitive Demo Forms Only:</strong> Only the optional below-the-fold feedback, demo prompt studio, support inquiry, and newsletter forms connect to Supabase.</li>
            <li><strong>Official Portal Verification:</strong> Always access the real Aura AI Assistant at <code>https://aura.adityauniversity.in</code>.</li>
          </ul>
          <div className="aura-policy-actions">
            <a href="https://aura.adityauniversity.in" target="_blank" rel="noopener noreferrer" className="btn-aura-coral">
              Visit Official aura.adityauniversity.in <ExternalLink size={14} />
            </a>
            <button type="button" className="btn-aura-ghost" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function AuraDemoWorkspace({ safetyTips, onNotify }) {
  // 1. Prompt Studio state
  const [prompt, setPrompt] = useState('')
  const [promptCat, setPromptCat] = useState('Phishing Safety')
  const [modelMode, setModelMode] = useState('Balanced Assistant')
  const [creativity, setCreativity] = useState(0.6)
  const [safeMode, setSafeMode] = useState(true)
  const [promptRating, setPromptRating] = useState(5)
  const [lastReply, setLastReply] = useState('')
  const [promptBusy, setPromptBusy] = useState(false)

  // 2. Feedback state
  const [fb, setFb] = useState({
    is_anonymous: false,
    display_name: '',
    email: '',
    role_type: 'Student',
    category: 'UI / Demo Feedback',
    features_liked: ['Phishing Warning Popup', 'Dark Campus Theme'],
    rating: 5,
    nps_score: 9,
    theme_accent_color: '#E38559',
    preferred_session_date: '',
    preferred_session_time: '16:00',
    reference_url: '',
    message: '',
  })
  const [fbFile, setFbFile] = useState(null)
  const [fbBusy, setFbBusy] = useState(false)

  // 3. Support Request state
  const [sup, setSup] = useState({
    full_name: '',
    email: '',
    mobile: '',
    issue_type: 'General Question',
    priority: 3,
    subject: '',
    description: '',
    notify_email: true,
  })
  const [supBusy, setSupBusy] = useState(false)

  // 4. Newsletter state
  const [nlEmail, setNlEmail] = useState('')
  const [nlName, setNlName] = useState('')
  const [nlFreq, setNlFreq] = useState('Weekly')
  const [nlTopics, setNlTopics] = useState(['Phishing Safety', 'Aura AI'])
  const [nlBusy, setNlBusy] = useState(false)

  async function submitPrompt(e) {
    e.preventDefault()
    if (!prompt.trim()) return
    setPromptBusy(true)
    const reply = generateSafeReply(prompt.trim(), modelMode)
    const ref = `AURA-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      const { error } = await supabase.from('aura_demo_prompts').insert({
        prompt_ref: ref,
        category: promptCat,
        model_mode: modelMode,
        creativity_level: creativity,
        safe_mode: safeMode,
        prompt_text: prompt.trim(),
        response_preview: reply,
        rating: promptRating,
      })
      if (error) throw error
      setLastReply(reply)
      setPrompt('')
      onNotify({ type: 'success', title: 'Prompt Logged!', message: `Ref: ${ref} saved to Supabase.` })
    } catch (err) {
      onNotify({ type: 'error', title: 'Save Error', message: err.message })
    } finally {
      setPromptBusy(false)
    }
  }

  async function submitFeedback(e) {
    e.preventDefault()
    if (!fb.message.trim()) return
    setFbBusy(true)
    const ref = `AFDB-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      let att = { url: null, name: null, size: null }
      if (fbFile) att = await uploadAuraFile(fbFile, 'feedback')
      const { error } = await supabase.from('aura_feedback').insert({
        ticket_ref: ref,
        is_anonymous: fb.is_anonymous,
        display_name: fb.is_anonymous ? 'Anonymous' : fb.display_name.trim() || null,
        email: fb.is_anonymous ? null : fb.email.trim().toLowerCase() || null,
        role_type: fb.role_type,
        category: fb.category,
        features_liked: fb.features_liked,
        rating: fb.rating,
        nps_score: fb.nps_score,
        theme_accent_color: fb.theme_accent_color,
        preferred_session_date: fb.preferred_session_date || null,
        preferred_session_time: fb.preferred_session_time || null,
        reference_url: fb.reference_url.trim() || null,
        message: fb.message.trim(),
        attachment_url: att.url,
        attachment_name: att.name,
        attachment_size_bytes: att.size,
      })
      if (error) throw error
      onNotify({ type: 'success', title: 'Feedback Saved!', message: `Reference: ${ref}.` })
      setFb({ ...fb, message: '' })
      setFbFile(null)
    } catch (err) {
      onNotify({ type: 'error', title: 'Feedback Error', message: err.message })
    } finally {
      setFbBusy(false)
    }
  }

  async function submitSupport(e) {
    e.preventDefault()
    if (!sup.full_name.trim() || !sup.email.trim() || !sup.subject.trim() || !sup.description.trim()) return
    setSupBusy(true)
    const ref = `ASUP-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
    try {
      const { error } = await supabase.from('aura_support_requests').insert({
        ticket_ref: ref,
        ...sup,
        email: sup.email.trim().toLowerCase(),
      })
      if (error) throw error
      onNotify({ type: 'success', title: 'Support Ticket Created!', message: `Ticket: ${ref}.` })
      setSup({ ...sup, subject: '', description: '' })
    } catch (err) {
      onNotify({ type: 'error', title: 'Support Error', message: err.message })
    } finally {
      setSupBusy(false)
    }
  }

  async function submitNewsletter(e) {
    e.preventDefault()
    if (!nlEmail.trim()) return
    setNlBusy(true)
    try {
      const { error } = await supabase.from('aura_newsletter').insert({
        email: nlEmail.trim().toLowerCase(),
        display_name: nlName.trim() || null,
        frequency: nlFreq,
        topics: nlTopics,
      })
      if (error && error.code === '23505') {
        onNotify({ type: 'info', title: 'Already Subscribed', message: 'You are already subscribed to Aura safety alerts.' })
      } else if (error) {
        throw error
      } else {
        onNotify({ type: 'success', title: 'Subscribed!', message: `${nlFreq} updates sent to ${nlEmail}.` })
        setNlEmail('')
        setNlName('')
      }
    } catch (err) {
      onNotify({ type: 'error', title: 'Subscribe Error', message: err.message })
    } finally {
      setNlBusy(false)
    }
  }

  return (
    <main className="aura-workspace" id="demo-workspace">
      <div className="aura-container">
        {/* Safety Tips hydrated from Supabase */}
        <section className="aura-ws-section">
          <div className="aura-ws-head">
            <span className="aura-eyebrow">PHISHING PREVENTION CHECKLIST</span>
            <h2>How to Spot a Fake Login Portal</h2>
            <p>Never enter credentials into cloned login screens. Verify these signals every time you sign in.</p>
          </div>
          <div className="aura-tips-grid">
            {safetyTips.map((tip) => (
              <article key={tip.tip_key} className="aura-tip-card">
                <ShieldCheck size={20} className="aura-ico-coral" />
                <span className="aura-tip-cat">{tip.category}</span>
                <h3>{tip.title}</h3>
                <p>{tip.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Safe AI Prompt Sandbox (DB-integrated non-credential inputs) */}
        <section className="aura-ws-section">
          <div className="aura-card-panel">
            <div className="aura-panel-head">
              <Sparkles size={20} className="aura-ico-coral" />
              <div>
                <h3>Aura AI Demo Prompt Sandbox</h3>
                <span>Try a non-sensitive prompt — saves settings &amp; response preview to Supabase</span>
              </div>
            </div>

            <form className="aura-form-grid" onSubmit={submitPrompt}>
              <div className="aura-row-2">
                <div className="aura-field">
                  <label>Topic Category</label>
                  <div className="aura-pills">
                    {['Phishing Safety', 'Campus Info', 'Study Help', 'UI Feedback'].map((c) => (
                      <label key={c} className={`aura-pill ${promptCat === c ? 'is-on' : ''}`}>
                        <input type="radio" name="p-cat" checked={promptCat === c} onChange={() => setPromptCat(c)} />
                        <span>{c}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="aura-field">
                  <label htmlFor="p-model">Assistant Mode</label>
                  <select id="p-model" value={modelMode} onChange={(e) => setModelMode(e.target.value)}>
                    <option>Balanced Assistant</option>
                    <option>Cybersecurity Tutor</option>
                    <option>Concise Summary</option>
                  </select>
                </div>
              </div>

              <div className="aura-row-2">
                <div className="aura-field">
                  <div className="aura-range-lbl"><label>Creativity / Temperature</label><strong>{creativity.toFixed(1)}</strong></div>
                  <input type="range" min="0" max="1" step="0.1" value={creativity} onChange={(e) => setCreativity(Number(e.target.value))} />
                </div>
                <div className="aura-field">
                  <label>Response Rating</label>
                  <div className="aura-stars">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" onClick={() => setPromptRating(n)} aria-label={`${n} stars`}>
                        <Star size={20} fill={n <= promptRating ? '#E38559' : 'none'} color={n <= promptRating ? '#E38559' : '#64748B'} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="aura-field">
                <label>Your Prompt (do NOT paste passwords or private data) *</label>
                <textarea rows="2" placeholder="Ask e.g., How can I verify if aura.adityauniversity.in is real?" value={prompt} onChange={(e) => setPrompt(e.target.value)} required />
              </div>

              <div className="aura-actions-row">
                <label className="aura-toggle">
                  <input type="checkbox" checked={safeMode} onChange={(e) => setSafeMode(e.target.checked)} />
                  <span className="aura-toggle-track" />
                  <span>Strict Safe-Mode Filter</span>
                </label>
                <button type="submit" className="btn-aura-coral" disabled={promptBusy}>
                  {promptBusy ? <Loader2 size={15} className="spin" /> : <Send size={15} />}
                  <span>Run &amp; Save Demo Prompt</span>
                </button>
              </div>

              {lastReply && (
                <div className="aura-reply-box">
                  <CheckCircle2 size={16} />
                  <span>{lastReply}</span>
                </div>
              )}
            </form>
          </div>
        </section>

        {/* Feedback (All HTML input types!) + Support Inquiry */}
        <section className="aura-ws-section aura-two-col">
          <form className="aura-card-panel aura-form-grid" onSubmit={submitFeedback}>
            <span className="aura-eyebrow">ALL INPUT TYPES · DB INTEGRATED</span>
            <h3>Demo Feedback &amp; Session Request</h3>

            <label className="aura-toggle">
              <input type="checkbox" checked={fb.is_anonymous} onChange={(e) => setFb({ ...fb, is_anonymous: e.target.checked })} />
              <span className="aura-toggle-track" />
              <span>Submit anonymously</span>
            </label>

            {!fb.is_anonymous && (
              <div className="aura-row-2">
                <div className="aura-field"><label>Display Name</label><input type="text" placeholder="Optional" value={fb.display_name} onChange={(e) => setFb({ ...fb, display_name: e.target.value })} /></div>
                <div className="aura-field"><label>Email</label><input type="email" placeholder="Optional" value={fb.email} onChange={(e) => setFb({ ...fb, email: e.target.value })} /></div>
              </div>
            )}

            <div className="aura-row-2">
              <div className="aura-field">
                <label>Your Role</label>
                <div className="aura-pills">
                  {['Student', 'Faculty', 'Researcher'].map((r) => (
                    <label key={r} className={`aura-pill ${fb.role_type === r ? 'is-on' : ''}`}>
                      <input type="radio" name="fb-role" checked={fb.role_type === r} onChange={() => setFb({ ...fb, role_type: r })} />
                      <span>{r}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="aura-field">
                <label>Theme Accent Preview</label>
                <div className="aura-color-row">
                  <input type="color" value={fb.theme_accent_color} onChange={(e) => setFb({ ...fb, theme_accent_color: e.target.value })} aria-label="Accent color" />
                  <span style={{ background: fb.theme_accent_color }}>{fb.theme_accent_color.toUpperCase()}</span>
                </div>
              </div>
            </div>

            <div className="aura-row-3">
              <div className="aura-field"><label>Demo Date</label><input type="date" value={fb.preferred_session_date} onChange={(e) => setFb({ ...fb, preferred_session_date: e.target.value })} /></div>
              <div className="aura-field"><label>Demo Time</label><input type="time" value={fb.preferred_session_time} onChange={(e) => setFb({ ...fb, preferred_session_time: e.target.value })} /></div>
              <div className="aura-field"><label>Reference URL</label><input type="url" placeholder="https://..." value={fb.reference_url} onChange={(e) => setFb({ ...fb, reference_url: e.target.value })} /></div>
            </div>

            <div className="aura-row-2">
              <div className="aura-field">
                <div className="aura-range-lbl"><label>NPS Score (0–10)</label><strong>{fb.nps_score}/10</strong></div>
                <input type="range" min="0" max="10" value={fb.nps_score} onChange={(e) => setFb({ ...fb, nps_score: Number(e.target.value) })} />
              </div>
              <div className="aura-field">
                <label>Star Rating</label>
                <div className="aura-stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} type="button" onClick={() => setFb({ ...fb, rating: n })} aria-label={`${n} stars`}>
                      <Star size={20} fill={n <= fb.rating ? '#E38559' : 'none'} color={n <= fb.rating ? '#E38559' : '#64748B'} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="aura-field">
              <label>Features Liked</label>
              <div className="aura-pills">
                {FEATURE_OPTIONS.map((f) => (
                  <label key={f} className={`aura-pill ${fb.features_liked.includes(f) ? 'is-on' : ''}`}>
                    <input type="checkbox" checked={fb.features_liked.includes(f)} onChange={() => setFb({ ...fb, features_liked: toggleArr(fb.features_liked, f) })} />
                    <span>{f}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="aura-field">
              <label>Feedback Message *</label>
              <textarea rows="3" placeholder="Share suggestions for this awareness demo..." value={fb.message} onChange={(e) => setFb({ ...fb, message: e.target.value })} required />
            </div>

            <div className="aura-actions-row">
              <label className="aura-file-chip">
                <input type="file" accept=".pdf,image/*" onChange={(e) => setFbFile(e.target.files?.[0] || null)} />
                <Upload size={14} /> <span>{fbFile ? fbFile.name : 'Attach File (max 5MB)'}</span>
              </label>
              <button type="submit" className="btn-aura-coral" disabled={fbBusy}>
                {fbBusy ? <Loader2 size={15} className="spin" /> : <Send size={15} />}
                <span>Submit Feedback</span>
              </button>
            </div>
          </form>

          <div className="aura-right-stack">
            <form className="aura-card-panel aura-form-grid" onSubmit={submitSupport}>
              <div className="aura-panel-head">
                <LifeBuoy size={18} className="aura-ico-coral" />
                <div>
                  <h3>Support &amp; Demo Inquiry</h3>
                  <span>Non-credential requests stored in Supabase</span>
                </div>
              </div>

              <div className="aura-row-2">
                <div className="aura-field"><label>Name *</label><input type="text" value={sup.full_name} onChange={(e) => setSup({ ...sup, full_name: e.target.value })} required /></div>
                <div className="aura-field"><label>Email *</label><input type="email" value={sup.email} onChange={(e) => setSup({ ...sup, email: e.target.value })} required /></div>
                <div className="aura-field"><label>Mobile</label><input type="tel" value={sup.mobile} onChange={(e) => setSup({ ...sup, mobile: e.target.value })} /></div>
                <div className="aura-field">
                  <label>Issue Type</label>
                  <select value={sup.issue_type} onChange={(e) => setSup({ ...sup, issue_type: e.target.value })}>
                    <option>General Question</option>
                    <option>Report Demo Bug</option>
                    <option>Workshop Request</option>
                  </select>
                </div>
              </div>

              <div className="aura-field">
                <div className="aura-range-lbl"><label>Priority</label><strong>{sup.priority}/5</strong></div>
                <input type="range" min="1" max="5" value={sup.priority} onChange={(e) => setSup({ ...sup, priority: Number(e.target.value) })} />
              </div>
              <div className="aura-field"><label>Subject *</label><input type="text" value={sup.subject} onChange={(e) => setSup({ ...sup, subject: e.target.value })} required /></div>
              <div className="aura-field"><label>Description *</label><textarea rows="2" value={sup.description} onChange={(e) => setSup({ ...sup, description: e.target.value })} required /></div>

              <button type="submit" className="btn-aura-coral full" disabled={supBusy}>
                {supBusy ? <Loader2 size={15} className="spin" /> : <Send size={15} />}
                <span>Submit Support Inquiry</span>
              </button>
            </form>

            <form className="aura-card-panel aura-form-grid" onSubmit={submitNewsletter}>
              <div className="aura-panel-head">
                <Mail size={18} className="aura-ico-coral" />
                <div>
                  <h3>Cyber Safety Alerts</h3>
                  <span>Receive phishing-prevention tips</span>
                </div>
              </div>
              <div className="aura-row-2">
                <input className="aura-raw-input" type="text" placeholder="Display Name" value={nlName} onChange={(e) => setNlName(e.target.value)} />
                <input className="aura-raw-input" type="email" placeholder="Email *" value={nlEmail} onChange={(e) => setNlEmail(e.target.value)} required />
              </div>
              <div className="aura-nl-opts">
                {['Weekly', 'Monthly'].map((f) => (
                  <label key={f}><input type="radio" name="anl-f" checked={nlFreq === f} onChange={() => setNlFreq(f)} /> {f}</label>
                ))}
                <span>|</span>
                {['Phishing Safety', 'Aura AI'].map((t) => (
                  <label key={t}><input type="checkbox" checked={nlTopics.includes(t)} onChange={() => setNlTopics((p) => toggleArr(p, t))} /> {t}</label>
                ))}
              </div>
              <button type="submit" className="btn-aura-ghost full" disabled={nlBusy}>
                {nlBusy ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  )
}
