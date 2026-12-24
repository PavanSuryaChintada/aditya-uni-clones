import { ADVISORY, EVENT } from '../data/siteData'

function MemberCard({ member, variant = 'light', compact = false }) {
  const isDark = variant === 'dark'
  return (
    <div
      className={`flex min-w-0 items-center rounded-2xl p-6 ${compact ? 'gap-4' : 'gap-5'} ${
        isDark ? 'bg-ink-950' : 'border border-ink-950/10 bg-white'
      }`}
    >
      <span
        className={`grid shrink-0 place-items-center rounded-full font-display ${
          compact ? 'h-14 w-14 text-lg' : 'h-16 w-16 text-xl'
        } ${
          isDark
            ? 'bg-gold-bright text-white'
            : 'border-2 border-gold-bright text-gold-bright'
        }`}
        aria-hidden="true"
      >
        {member.initials}
      </span>
      <div className="min-w-0">
        <div className="font-label text-sm font-bold uppercase tracking-[0.18em] text-gold-bright sm:text-base">
          {member.role}
        </div>
        <div
          className={`mt-1 font-display leading-tight ${
            compact ? 'text-xl' : 'text-2xl'
          } ${isDark ? 'text-white' : 'text-ink-950'}`}
        >
          {member.name}
        </div>
      </div>
    </div>
  )
}

export function AdvisoryPage() {
  return (
    <main className="min-h-screen bg-paper pt-[72px]">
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
              Advisory committee
            </div>
            <h1 className="mt-4 font-display text-5xl leading-[1.02] sm:text-7xl">
              The people
              <span className="block text-gold-bright">behind it.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
              {EVENT.name} {EVENT.year} is guided by the leadership of {EVENT.organizer}.
            </p>
          </div>
          <div className="self-start rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 lg:self-end">
            <div className="font-display text-3xl text-gold-bright">12</div>
            <div className="mt-0.5 font-label text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
              Committee members
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-5 py-16">
        {/* 01 University leadership */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-3xl leading-none text-gold-bright">01</span>
            <h2 className="font-display text-2xl text-ink-950 sm:text-3xl">
              University leadership
            </h2>
            <span className="h-px flex-1 bg-ink-950/10" />
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {ADVISORY.leadership[0].map((m) => (
                <MemberCard key={m.name} member={m} variant="dark" />
              ))}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {ADVISORY.leadership[1].map((m) => (
                <MemberCard key={m.name} member={m} />
              ))}
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {ADVISORY.leadership[2].map((m) => (
                <MemberCard key={m.name} member={m} compact />
              ))}
            </div>
          </div>
        </section>

        {/* 02 Convenor */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-3xl leading-none text-gold-bright">02</span>
            <h2 className="font-display text-2xl text-ink-950 sm:text-3xl">Convenor</h2>
            <span className="h-px flex-1 bg-ink-950/10" />
          </div>
          <div className="max-w-xl">
            <MemberCard member={ADVISORY.convenor} variant="dark" />
          </div>
        </section>

        {/* 03 Co-convenors */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-3xl leading-none text-gold-bright">03</span>
            <h2 className="font-display text-2xl text-ink-950 sm:text-3xl">Co-convenors</h2>
            <span className="h-px flex-1 bg-ink-950/10" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {ADVISORY.coConvenors.map((m) => (
              <MemberCard key={m.name} member={m} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
