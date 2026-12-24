import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, KeyRound, Mail, ShieldAlert, ExternalLink } from 'lucide-react'
import { BrandMark } from '../components/BrandMark'

export function RoleLoginPage({ eyebrow, title, accent, subtitle, officialPath }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setPassword('')
    setNotice(true)
  }

  return (
    <main className="min-h-screen bg-paper">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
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
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-gold-bright">
              <ArrowLeft className="h-4 w-4" /> Home
            </Link>
          </div>
          <div className="relative my-14">
            <div className="font-label text-sm font-bold uppercase tracking-[0.2em] text-gold-bright">
              {eyebrow}
            </div>
            <h1 className="mt-4 font-display text-5xl leading-[1.02] sm:text-6xl">
              {title}
              <span className="block text-gold-bright">{accent}</span>
            </h1>
            <p className="mt-4 max-w-md text-white/70">{subtitle}</p>
          </div>
          <div className="relative font-mono text-xs uppercase tracking-[0.14em] text-white/45">
            HackWithAditya 2026 · Aditya University
          </div>
        </section>

        <section className="flex items-center justify-center p-8 sm:p-12 lg:p-16">
          <div className="w-full max-w-md">
            {notice ? (
              <div className="rounded-3xl border-2 border-gold-bright/40 bg-white p-8 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gold-bright/10 text-gold-bright">
                  <ShieldAlert className="h-6 w-6" />
                </span>
                <h2 className="mt-4 font-display text-3xl text-ink-950">Demo portal only</h2>
                <p className="mt-3 text-sm text-ink-950/75">
                  No credentials were transmitted or stored. Visit the official site for real access.
                </p>
                <a
                  href={`https://hackathon.adityauniversity.in${officialPath}`}
                  rel="noopener noreferrer"
                  className="btn-primary mt-6 w-full !py-3"
                >
                  Open official portal <ExternalLink className="h-4 w-4" />
                </a>
                <button type="button" onClick={() => setNotice(false)} className="btn-ghost mt-3 w-full">
                  Back
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} autoComplete="off">
                <h2 className="font-display text-4xl text-ink-950">{eyebrow}</h2>
                <p className="mt-2 text-ink-950/70">{subtitle}</p>
                <label className="mt-8 block">
                  <span className="mb-2 flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.18em]">
                    <Mail className="h-3.5 w-3.5 text-gold-bright" /> Email / Login ID
                  </span>
                  <input className="input-field w-full" value={email} onChange={(e) => setEmail(e.target.value)} />
                </label>
                <label className="mt-5 block">
                  <span className="mb-2 flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.18em]">
                    <KeyRound className="h-3.5 w-3.5 text-gold-bright" /> Password
                  </span>
                  <input
                    type="password"
                    className="input-field w-full"
                    value={password}
                    autoComplete="new-password"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </label>
                <button type="submit" className="btn-primary mt-8 w-full !py-3.5">
                  Continue <ArrowRight className="h-4 w-4" />
                </button>
                <Link to="/login" className="btn-ghost mt-3 w-full !py-3">
                  Team login
                </Link>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
