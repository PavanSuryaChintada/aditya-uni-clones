import { useState, useEffect, useCallback } from 'react'
import { ShieldAlert, ExternalLink, ChevronDown, CheckCircle2, AlertCircle, X } from 'lucide-react'
import { supabase } from './lib/supabase'
import { AdityaCornerLogo, AuraKnotLogo } from './components/AuraLogos'
import { PrivacyPolicyModal, AuraDemoWorkspace } from './components/AuraDemoWorkspace'

const FALLBACK_TIPS = [
  { tip_key: 'url-spell', title: 'Inspect Every Letter of the Domain', category: 'URL Verification', description: 'Phishing clones often swap or drop one letter (e.g., adityauniversty.in vs official adityauniversity.in). Always check before signing in.' },
  { tip_key: 'tls-not-enough', title: 'A Padlock Does Not Mean Official', category: 'Security Myth', description: 'Modern fake sites can also have HTTPS padlocks. The padlock only proves encryption, not that the domain belongs to Aditya University.' },
  { tip_key: 'no-real-pw', title: 'Never Reuse Campus Passwords', category: 'Account Hygiene', description: 'Avoid reusing your university login password across demo portals, apps, or third-party websites.' },
  { tip_key: 'bookmark-official', title: 'Bookmark Official Subdomains', category: 'Best Practice', description: 'Save https://aura.adityauniversity.in directly in your bookmarks instead of clicking forwarded links.' },
]

export default function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [demoWarning, setDemoWarning] = useState(false)
  const [policyOpen, setPolicyOpen] = useState(false)
  const [safetyTips, setSafetyTips] = useState(FALLBACK_TIPS)
  const [toasts, setToasts] = useState([])

  const notify = useCallback(({ type = 'success', title = '', message = '' }) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev, { id, type, title, message }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4500)
  }, [])

  useEffect(() => {
    let active = true
    supabase
      .from('aura_safety_tips')
      .select('*')
      .order('sort_order')
      .then(({ data }) => {
        if (active && data?.length) setSafetyTips(data)
      })
    return () => {
      active = false
    }
  }, [])

  // STRICTLY SAFE: Never transmit, log, or store any username/password!
  function handleSimulatedSignIn(e) {
    e.preventDefault()
    setPassword('')
    setUsername('')
    setDemoWarning(true)
    notify({
      type: 'info',
      title: 'Phishing Demo — Nothing Sent',
      message: 'Credentials were cleared locally and never transmitted or saved.',
    })
  }

  return (
    <div className="aura-page">
      {/* 1. EXACT FULL-VIEWPORT AURA LOGIN SCREEN REPLICA */}
      <section className="aura-hero-screen" aria-label="Aura Sign In Demonstration">
        <div
          className="aura-hero-bg"
          style={{ backgroundImage: 'url(/images/campus-aerial.jpg)' }}
          aria-hidden="true"
        />
        <div className="aura-hero-scrim" aria-hidden="true" />

        {/* Top-left Aditya University Logo */}
        <div className="aura-topbar">
          <AdityaCornerLogo />
        </div>

        {/* Centered Dark Sign-In Card */}
        <div className="aura-card-stage">
          <div className="aura-login-card">
            <AuraKnotLogo />

            <p className="aura-signin-heading">Sign in to continue</p>

            {demoWarning ? (
              <div className="aura-demo-alert" role="alert">
                <ShieldAlert size={22} className="aura-ico-coral" />
                <strong>Simulated Login Only</strong>
                <p>
                  No username or password was sent or saved. This page is a
                  phishing-prevention demonstration. Always verify{' '}
                  <code>aura.adityauniversity.in</code>.
                </p>
                <a
                  href="https://aura.adityauniversity.in"
                  rel="noopener noreferrer"
                  className="btn-aura-coral full"
                >
                  Go to Official Aura <ExternalLink size={14} />
                </a>
                <button
                  type="button"
                  className="btn-aura-link-dim"
                  onClick={() => setDemoWarning(false)}
                >
                  Return to preview
                </button>
              </div>
            ) : (
              <form className="aura-login-form" onSubmit={handleSimulatedSignIn} autoComplete="off">
                <label className="sr-only" htmlFor="aura-user">User Name</label>
                <input
                  id="aura-user"
                  type="text"
                  placeholder="User Name"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="aura-login-input is-focused-ring"
                  autoComplete="off"
                />

                <label className="sr-only" htmlFor="aura-pass">Password</label>
                <input
                  id="aura-pass"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="aura-login-input"
                  autoComplete="new-password"
                />

                <button type="submit" className="aura-signin-btn">
                  Sign in
                </button>
              </form>
            )}

            <p className="aura-admin-note">Accounts are created by an administrator.</p>

            <button
              type="button"
              className="aura-privacy-link"
              onClick={() => setPolicyOpen(true)}
            >
              Privacy Policy
            </button>
          </div>
        </div>

        {/* Subtle scroll cue to safe demo workspace below */}
        <a href="#demo-workspace" className="aura-scroll-cue">
          <span>Safety Tips &amp; Demo Forms</span>
          <ChevronDown size={16} />
        </a>
      </section>

      {/* 2. BELOW-THE-FOLD SAFE DEMO WORKSPACE & DB-INTEGRATED FORMS */}
      <AuraDemoWorkspace safetyTips={safetyTips} onNotify={notify} />

      <PrivacyPolicyModal isOpen={policyOpen} onClose={() => setPolicyOpen(false)} />

      {/* Toasts */}
      {toasts.length > 0 && (
        <div className="aura-toasts" role="status" aria-live="polite">
          {toasts.map((t) => (
            <div key={t.id} className={`aura-toast is-${t.type}`}>
              {t.type === 'error' ? <AlertCircle size={17} /> : <CheckCircle2 size={17} />}
              <div>
                <strong>{t.title}</strong>
                <span>{t.message}</span>
              </div>
              <button
                type="button"
                aria-label="Dismiss"
                onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))}
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
