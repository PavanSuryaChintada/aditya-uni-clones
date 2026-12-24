import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Headphones, ArrowRight, Menu, X, Phone } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { HELP_DESK, telHref } from '../data/siteData'

const NAV_ITEMS = [
  { label: 'Themes', href: '/#themes', isHash: true },
  { label: 'Timeline', href: '/#timeline', isHash: true },
  { label: 'Schedule', href: '/event' },
  { label: 'Rules', href: '/rules' },
  { label: 'Advisory', href: '/advisory' },
  { label: 'Videos', href: '/videos' },
  { label: 'Shortlisted', href: '/shortlisted' },
  { label: 'FAQ', href: '/#faq', isHash: true },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const helpRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    function handleClick(e) {
      if (helpRef.current && !helpRef.current.contains(e.target)) {
        setHelpOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const isActive = (href) => !href.includes('#') && location.pathname === href

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line hwa-header-blur transition-all duration-300">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 xl:max-w-[1600px]">
        <BrandMark />

        <ul className="hidden items-center xl:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              {item.isHash ? (
                <a
                  className="group relative whitespace-nowrap rounded-lg px-2 py-2 font-label text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-950 transition hover:text-gold-bright 2xl:px-3 2xl:text-[13px] 2xl:tracking-[0.14em]"
                  href={item.href}
                >
                  {item.label}
                  <span className="absolute inset-x-2 -bottom-0.5 h-px origin-left scale-x-0 bg-gold-bright transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              ) : (
                <Link
                  className={`group relative whitespace-nowrap rounded-lg px-2 py-2 font-label text-[12px] font-semibold uppercase tracking-[0.1em] transition hover:text-gold-bright 2xl:px-3 2xl:text-[13px] 2xl:tracking-[0.14em] ${
                    isActive(item.href) ? 'text-gold-bright' : 'text-ink-950'
                  }`}
                  to={item.href}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-2 -bottom-0.5 h-px origin-left bg-gold-bright transition-transform duration-300 ${
                      isActive(item.href)
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden shrink-0 items-center gap-1 xl:flex 2xl:gap-2">
          <div className="relative" ref={helpRef}>
            <button
              type="button"
              aria-expanded={helpOpen}
              aria-haspopup="true"
              title="Help desk"
              onClick={() => setHelpOpen((o) => !o)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-2 py-2 font-label text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-950 transition hover:text-gold-bright 2xl:text-[13px] 2xl:tracking-[0.14em]"
            >
              <Headphones className="h-4 w-4" />
              Help desk
            </button>

            {helpOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl border border-line bg-white p-4 shadow-xl">
                <div className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-gold-bright">
                  Help desk
                </div>
                <p className="mt-1 text-xs text-ink-950/60">
                  Call our coordinators for registration or event help.
                </p>
                <ul className="mt-3 space-y-2">
                  {HELP_DESK.map((person) => (
                    <li key={person.phone}>
                      <a
                        href={telHref(person.phone)}
                        className="flex items-center justify-between rounded-xl border border-line px-3 py-2 text-sm transition hover:border-gold-bright"
                      >
                        <span className="font-semibold text-ink-950">{person.name}</span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-950/75">
                          <Phone className="h-3 w-3 text-gold-bright" />
                          {person.phone}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <Link
            className="whitespace-nowrap rounded-lg px-2 py-2 font-label text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-950 transition hover:text-gold-bright 2xl:text-[13px] 2xl:tracking-[0.14em]"
            to="/login"
          >
            Team login
          </Link>

          <Link
            className="btn-primary ml-1 whitespace-nowrap !px-4 !py-2.5 font-label text-[12px] uppercase tracking-[0.1em] 2xl:text-[13px] 2xl:tracking-[0.12em]"
            to="/register"
          >
            Register free
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-ink-950/15 xl:hidden"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? (
            <X className="h-5 w-5 text-ink-950" />
          ) : (
            <Menu className="h-5 w-5 text-ink-950" />
          )}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-line bg-paper px-5 pb-6 pt-4 xl:hidden">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                {item.isHash ? (
                  <a
                    href={item.href}
                    className="block rounded-lg px-3 py-2.5 font-label text-sm font-semibold uppercase tracking-[0.14em] text-ink-950 hover:bg-ink-950/5 hover:text-gold-bright"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    to={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-2.5 font-label text-sm font-semibold uppercase tracking-[0.14em] text-ink-950 hover:bg-ink-950/5 hover:text-gold-bright"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-line pt-4">
            <div className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-gold-bright">
              Help desk
            </div>
            <div className="mt-2 space-y-1.5">
              {HELP_DESK.map((person) => (
                <a
                  key={person.phone}
                  href={telHref(person.phone)}
                  className="flex items-center justify-between rounded-lg px-3 py-1.5 text-sm text-ink-950/80 hover:bg-ink-950/5"
                >
                  <span className="font-medium">{person.name}</span>
                  <span className="font-mono text-xs">{person.phone}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="btn-ghost w-full !py-2.5 font-label uppercase tracking-[0.12em]"
            >
              Team login
            </Link>
            <Link
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="btn-primary w-full !py-2.5 font-label uppercase tracking-[0.12em]"
            >
              Register free <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
