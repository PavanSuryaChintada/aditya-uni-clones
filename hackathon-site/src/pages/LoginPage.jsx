import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  KeyRound,
  LogIn,
  IdCard,
  Mail,
  Eye,
  EyeOff,
  ShieldAlert,
  ExternalLink,
} from 'lucide-react'
import { BrandMark } from '../components/BrandMark'

const STEPS = [
  {
    icon: IdCard,
    t: 'Your login ID',
    d: 'Team lead: your Team ID (HWA26-XXXX). Members: your own ID (HWA26-XXXX-M1…). Your email works too.',
  },
  {
    icon: KeyRound,
    t: 'Set a password once',
    d: 'First time? We email a code to your own inbox, then you choose a password.',
  },
  {
    icon: LogIn,
    t: 'Log in with your password',
    d: 'No code needed after that. Forgot it? Reset it with a new code.',
  },
]

export function LoginPage() {
  const [params] = useSearchParams()
  const [loginId, setLoginId] = useState(params.get('id') || params.get('team') || '')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [demoNotice, setDemoNotice] = useState(false)

  const setPassHref = `/set-password${loginId.trim() ? `?id=${encodeURIComponent(loginId.trim())}` : ''}`

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (loginId.trim().length < 3) {
      setError('Enter your login ID or email.')
      return
    }
    if (!password) {
      setError('Enter your password.')
      return
    }
    // Zero-credential safety: never transmit or store plaintext passwords
    setPassword('')
    setDemoNotice(true)
  }

  return (
    <main className="min-h-screen bg-paper">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
        {/* Left dark column */}
        <section className="relative flex flex-col justify-between overflow-hidden bg-ink-950 p-8 text-white sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="relative flex items-center justify-between">
            <BrandMark light />
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-gold-bright"
            >
              <ArrowLeft className="h-4 w-4" /> Home
            </Link>
          </div>

          <div className="relative my-14">
            <div className="font-label text-sm font-bold uppercase tracking-[0.2em] text-gold-bright">
              Team login
            </div>
            <h1 className="mt-4 font-display text-5xl leading-[1.02] sm:text-6xl">
              Welcome
              <span className="block text-gold-bright">back, builder.</span>
            </h1>

            <ol className="mt-10 space-y-6">
              {STEPS.map((s) => {
                const Icon = s.icon
                return (
                  <li key={s.t} className="flex items-start gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-gold-bright/30 bg-gold-bright/10 text-gold-bright">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-semibold text-white">{s.t}</div>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">{s.d}</p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="relative font-mono text-xs uppercase tracking-[0.14em] text-white/45">
            HackWithAditya 2026 · Aditya University
          </div>
        </section>

        {/* Right white form column */}
        <section className="flex items-center justify-center p-8 sm:p-12 lg:p-16">
          <div className="w-full max-w-md">
            {demoNotice ? (
              <div className="rounded-3xl border-2 border-gold-bright/40 bg-white p-8 text-center shadow-sm">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gold-bright/10 text-gold-bright">
                  <ShieldAlert className="h-6 w-6" />
                </span>
                <h2 className="mt-4 font-display text-3xl text-ink-950">Demo login only</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-950/75">
                  This is an awareness clone. No login ID or password was transmitted or stored.
                  Always check the URL before signing in on{' '}
                  <strong className="font-mono">hackathon.adityauniversity.in</strong>.
                </p>
                <a
                  href="https://hackathon.adityauniversity.in/login"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6 w-full !py-3"
                >
                  Open official login <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setDemoNotice(false)}
                  className="btn-ghost mt-3 w-full !py-2.5 text-sm"
                >
                  Back to form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate autoComplete="off">
                <h2 className="font-display text-4xl text-ink-950">Log in</h2>
                <p className="mt-2 text-ink-950/70">
                  Every team member has their own login. Ask your team lead for your login ID if you
                  don&apos;t have it.
                </p>

                <label className="mt-8 block">
                  <span className="mb-2 flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.18em] text-ink-950">
                    <Mail className="h-3.5 w-3.5 text-gold-bright" /> Login ID or email
                  </span>
                  <input
                    className="input-field w-full font-mono tracking-wide"
                    value={loginId}
                    placeholder="HWA26-XXXX or HWA26-XXXX-M1"
                    autoComplete="username"
                    autoCapitalize="characters"
                    onChange={(e) => setLoginId(e.target.value)}
                  />
                </label>

                <label className="mt-5 block">
                  <span className="mb-2 flex items-center justify-between gap-2 font-label text-xs font-bold uppercase tracking-[0.18em] text-ink-950">
                    <span className="flex items-center gap-2">
                      <KeyRound className="h-3.5 w-3.5 text-gold-bright" /> Password
                    </span>
                    <Link
                      to={`${setPassHref}${setPassHref.includes('?') ? '&' : '?'}mode=forgot`}
                      className="normal-case tracking-normal text-gold-bright hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </span>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      className="input-field w-full !pr-11"
                      value={password}
                      autoComplete="new-password"
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-ink-950/50 hover:text-ink-950"
                      aria-label={showPass ? 'Hide password' : 'Show password'}
                    >
                      {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </label>

                {error && <p className="mt-4 text-sm text-red">{error}</p>}

                <button type="submit" className="btn-primary mt-8 w-full !py-3.5">
                  Log in <ArrowRight className="h-4 w-4" />
                </button>

                <Link to={setPassHref} className="btn-ghost mt-3 w-full !py-3">
                  First time? Set your password
                </Link>

                <p className="mt-6 text-center text-sm text-ink-950/70">
                  Haven&apos;t registered yet?{' '}
                  <Link to="/register" className="font-semibold text-gold-bright hover:underline">
                    Register for Level 1
                  </Link>
                </p>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
