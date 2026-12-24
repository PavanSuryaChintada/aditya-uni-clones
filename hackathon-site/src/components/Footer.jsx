import { Link } from 'react-router-dom'
import { CalendarDays, MapPin, ArrowRight, ArrowUpRight, ArrowUp, Phone } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { EVENT, HELP_DESK, telHref } from '../data/siteData'

function FooterLink({ to, href, children }) {
  const cls =
    'group inline-flex items-center gap-1.5 font-label text-sm font-semibold uppercase tracking-[0.14em] text-white/75 transition-colors hover:text-gold-bright'
  const arrow = (
    <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
  )
  if (href) {
    return (
      <a className={cls} href={href}>
        {children}
        {arrow}
      </a>
    )
  }
  return (
    <Link className={cls} to={to}>
      {children}
      {arrow}
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-white">
      <span className="absolute inset-x-0 top-0 h-1 bg-gold-bright" />

      <div className="mx-auto max-w-7xl px-5 pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <BrandMark light />
            <p className="mt-5 max-w-sm leading-relaxed text-white/70">{EVENT.tagline}</p>

            <ul className="mt-6 space-y-2.5 font-label text-sm font-semibold uppercase tracking-[0.14em] text-white">
              <li className="flex items-center gap-2.5">
                <CalendarDays className="h-4 w-4 text-gold-bright" />
                {EVENT.dates.label}
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-gold-bright" />
                {EVENT.venue}
              </li>
            </ul>

            <Link
              className="btn-primary mt-8 font-label uppercase tracking-[0.15em]"
              to="/register"
            >
              Register for Level 1
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h4 className="font-label text-xs font-bold uppercase tracking-[0.22em] text-gold-bright">
                Event
              </h4>
              <ul className="mt-5 space-y-3.5">
                <li><FooterLink href="/#themes">Themes</FooterLink></li>
                <li><FooterLink href="/#timeline">Timeline</FooterLink></li>
                <li><FooterLink to="/event">Event schedule</FooterLink></li>
                <li><FooterLink to="/rules">Rules &amp; eligibility</FooterLink></li>
                <li><FooterLink to="/advisory">Advisory committee</FooterLink></li>
                <li><FooterLink to="/videos">Videos</FooterLink></li>
                <li><FooterLink href="/#faq">FAQ</FooterLink></li>
              </ul>
            </div>

            <div>
              <h4 className="font-label text-xs font-bold uppercase tracking-[0.22em] text-gold-bright">
                Participants
              </h4>
              <ul className="mt-5 space-y-3.5">
                <li><FooterLink to="/register">Register team</FooterLink></li>
                <li><FooterLink to="/login">Team login</FooterLink></li>
                <li><FooterLink to="/shortlisted">Shortlisted</FooterLink></li>
                <li><FooterLink href="/#prizes">Prizes</FooterLink></li>
                <li><FooterLink href="/#venue">Venue &amp; travel</FooterLink></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-label text-xs font-bold uppercase tracking-[0.22em] text-gold-bright">
                Organisers
              </h4>
              <ul className="mt-5 space-y-3.5">
                <li><FooterLink to="/admin">Admin panel</FooterLink></li>
                <li><FooterLink to="/panel">Review panel login</FooterLink></li>
                <li><FooterLink to="/evaluator">Evaluator login</FooterLink></li>
              </ul>

              <h4 className="mt-8 font-label text-xs font-bold uppercase tracking-[0.22em] text-gold-bright">
                Help desk
              </h4>
              <ul className="mt-4 space-y-2.5">
                {HELP_DESK.map((person) => (
                  <li key={person.phone}>
                    <a
                      href={telHref(person.phone)}
                      className="inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-gold-bright"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold-bright" />
                      <span>
                        {person.name} · <span className="font-mono">{person.phone}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 overflow-hidden border-t border-white/10 pt-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="font-display text-4xl uppercase leading-none tracking-tight text-white/90 sm:text-6xl">
              Hack<span className="text-gold-bright">WithAditya</span>{' '}
              <span className="text-white/25">{EVENT.year}</span>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-label text-xs font-bold uppercase tracking-[0.16em] text-white/80 transition hover:border-gold-bright hover:text-gold-bright"
            >
              Back to top <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/55">
            <span>
              © {EVENT.year} {EVENT.name} · {EVENT.organizer}
            </span>
            <span>
              Prepared by <strong className="text-white/85">{EVENT.preparedBy}</strong>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
