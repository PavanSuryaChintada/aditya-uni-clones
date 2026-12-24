import { Link } from 'react-router-dom'
import { ArrowRight, Check, ShieldAlert } from 'lucide-react'
import { RULES_DATA } from '../data/siteData'

const SECTIONS = [
  { id: 'checklist', num: '01', title: 'Level 1 submission checklist' },
  { id: 'ownership', num: '02', title: 'Ownership verification' },
  { id: 'screening', num: '03', title: 'Screening weights' },
  { id: 'judging', num: '04', title: 'Final judging weights' },
  { id: 'fairplay', num: '05', title: 'Fair play' },
  { id: 'ai', num: '06', title: 'AI tool policy' },
  { id: 'ip', num: '07', title: 'Intellectual property' },
  { id: 'refunds', num: '08', title: 'Changes & refunds' },
  { id: 'conduct', num: '09', title: 'Code of conduct & safety' },
]

function BulletList({ items }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-ink-950/80">
          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-bright/15 text-gold-bright">
            <Check className="h-3.5 w-3.5" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function WeightBars({ items }) {
  return (
    <div className="mt-6 space-y-4">
      {items.map((w) => (
        <div key={w.label}>
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-ink-950">{w.label}</span>
            <span className="font-mono font-bold text-gold-bright">{w.value}%</span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-ink-950/10">
            <div
              className="h-full rounded-full bg-gold-bright"
              style={{ width: `${Math.min(100, w.value * 2.4)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export function RulesPage() {
  return (
    <main className="min-h-screen bg-paper pt-[72px]">
      {/* Dark Hero */}
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 py-16 sm:py-20 lg:flex-row lg:items-end">
          <div>
            <div className="font-label text-base font-bold uppercase tracking-[0.2em] text-gold-bright">
              Rulebook
            </div>
            <h1 className="mt-4 font-display text-5xl leading-[1.02] sm:text-7xl">
              Rules &amp;
              <span className="block text-gold-bright">eligibility.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
              Everything that governs Level 1 submission, screening, judging, fair play and safety.
            </p>
          </div>

          <div className="flex gap-3 self-start lg:self-end">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4">
              <div className="font-display text-3xl text-gold-bright">09</div>
              <div className="mt-0.5 font-label text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
                Sections
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4">
              <div className="font-display text-3xl text-gold-bright">4–6</div>
              <div className="mt-0.5 font-label text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
                Team size
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content with Sticky TOC */}
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[270px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-[96px] rounded-2xl border border-line bg-white p-6">
            <div className="font-label text-xs font-bold uppercase tracking-[0.2em] text-gold-bright">
              Contents
            </div>
            <nav className="mt-4 space-y-1.5">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="flex items-center gap-3 rounded-lg px-2 py-1.5 text-sm text-ink-950/75 transition hover:bg-ink-950/5 hover:text-gold-bright"
                >
                  <span className="font-mono text-xs font-bold text-gold-bright">{s.num}</span>
                  <span>{s.title}</span>
                </a>
              ))}
            </nav>
            <Link
              to="/register"
              className="btn-primary mt-6 w-full !py-2.5 text-xs font-label uppercase tracking-[0.14em]"
            >
              Register for Level 1 <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>

        <div className="space-y-8">
          <section id="checklist" className="scroll-mt-24 rounded-3xl border border-line bg-white p-8">
            <span className="font-mono text-xs font-bold text-gold-bright">01</span>
            <h2 className="mt-1 font-display text-3xl text-ink-950">Level 1 submission checklist</h2>
            <BulletList items={RULES_DATA.checklist} />
          </section>

          <section id="ownership" className="scroll-mt-24 rounded-3xl border border-line bg-white p-8">
            <span className="font-mono text-xs font-bold text-gold-bright">02</span>
            <h2 className="mt-1 font-display text-3xl text-ink-950">Ownership verification</h2>
            <BulletList items={RULES_DATA.ownership} />
          </section>

          <section id="screening" className="scroll-mt-24 rounded-3xl border border-line bg-white p-8">
            <span className="font-mono text-xs font-bold text-gold-bright">03</span>
            <h2 className="mt-1 font-display text-3xl text-ink-950">Screening weights</h2>
            <WeightBars items={RULES_DATA.screeningWeights} />
          </section>

          <section id="judging" className="scroll-mt-24 rounded-3xl border border-line bg-white p-8">
            <span className="font-mono text-xs font-bold text-gold-bright">04</span>
            <h2 className="mt-1 font-display text-3xl text-ink-950">Final judging weights</h2>
            <WeightBars items={RULES_DATA.finalWeights} />
          </section>

          <section id="fairplay" className="scroll-mt-24 rounded-3xl border border-line bg-white p-8">
            <span className="font-mono text-xs font-bold text-gold-bright">05</span>
            <h2 className="mt-1 font-display text-3xl text-ink-950">Fair play</h2>
            <BulletList items={RULES_DATA.fairPlay} />
          </section>

          <section id="ai" className="scroll-mt-24 rounded-3xl border border-line bg-white p-8">
            <span className="font-mono text-xs font-bold text-gold-bright">06</span>
            <h2 className="mt-1 font-display text-3xl text-ink-950">AI tool policy</h2>
            <BulletList items={RULES_DATA.aiPolicy} />
          </section>

          <section id="ip" className="scroll-mt-24 rounded-3xl border border-line bg-white p-8">
            <span className="font-mono text-xs font-bold text-gold-bright">07</span>
            <h2 className="mt-1 font-display text-3xl text-ink-950">Intellectual property</h2>
            <p className="mt-4 text-ink-950/80">{RULES_DATA.ip}</p>
          </section>

          <section id="refunds" className="scroll-mt-24 rounded-3xl border border-line bg-white p-8">
            <span className="font-mono text-xs font-bold text-gold-bright">08</span>
            <h2 className="mt-1 font-display text-3xl text-ink-950">Changes &amp; refunds</h2>
            <p className="mt-4 text-ink-950/80">{RULES_DATA.refunds}</p>
          </section>

          <section
            id="conduct"
            className="scroll-mt-24 rounded-3xl border-2 border-red/25 bg-white p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-xs font-bold text-gold-bright">09</span>
                <h2 className="mt-1 font-display text-3xl text-ink-950">
                  Code of conduct &amp; safety
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red/10 px-3.5 py-1 font-mono text-xs font-bold uppercase text-red">
                <ShieldAlert className="h-3.5 w-3.5" /> Zero tolerance
              </span>
            </div>
            <BulletList items={RULES_DATA.conduct} />
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-ink-950 p-8 text-white">
            <div>
              <div className="font-label text-xs font-bold uppercase tracking-[0.2em] text-gold-bright">
                All clear?
              </div>
              <h3 className="mt-1 font-display text-3xl">Register your team for Level 1.</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/register" className="btn-primary font-label uppercase tracking-[0.14em]">
                Register <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/event" className="btn-ghost-dark font-label uppercase tracking-[0.14em]">
                View schedule
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
