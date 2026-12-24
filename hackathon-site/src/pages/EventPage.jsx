import { useState, useEffect, useMemo } from 'react'
import {
  CalendarPlus,
  ArrowDown,
  Search,
  Users,
  Zap,
  Lock,
  Sparkles,
  Code2,
  Utensils,
  Flag,
  Flame,
  Star,
} from 'lucide-react'
import {
  EVENT,
  SCHEDULE_DAYS,
  SCHEDULE_CATS,
  SCHEDULE_CHECKPOINTS,
  SCHEDULE_HOW_IT_WORKS,
} from '../data/siteData'

const CAT_ICONS = {
  build: Code2,
  mentor: Users,
  challenge: Zap,
  fun: Sparkles,
  meal: Utensils,
}

const CAT_META = Object.fromEntries(SCHEDULE_CATS.map((c) => [c.id, c]))

function useCountdown(targetIso) {
  const [time, setTime] = useState({ days: '00', hours: '00', mins: '00', secs: '00' })
  useEffect(() => {
    const target = new Date(targetIso).getTime()
    function tick() {
      const diff = Math.max(0, target - Date.now())
      setTime({
        days: String(Math.floor(diff / 86400000)).padStart(2, '0'),
        hours: String(Math.floor((diff / 3600000) % 24)).padStart(2, '0'),
        mins: String(Math.floor((diff / 60000) % 60)).padStart(2, '0'),
        secs: String(Math.floor((diff / 1000) % 60)).padStart(2, '0'),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [targetIso])
  return time
}

function downloadIcs() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//HackWithAditya//2026//EN',
    'BEGIN:VEVENT',
    'UID:hackwithaditya-2026@adityauniversity.in',
    'DTSTAMP:20261201T000000Z',
    'DTSTART:20261218T113000Z',
    'DTEND:20261220T173000Z',
    'SUMMARY:HackWithAditya 2026 — 48-Hour Hackathon',
    'DESCRIPTION:National level 48-hour residential hackathon at Aditya University, Surampalem.',
    'LOCATION:Aditya University, Surampalem, Andhra Pradesh',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'hackwithaditya-2026.ics'
  a.click()
  URL.revokeObjectURL(url)
}

export function EventPage() {
  const [activeDay, setActiveDay] = useState('d1')
  const [activeCat, setActiveCat] = useState('all')
  const [query, setQuery] = useState('')
  const [highlightTitle, setHighlightTitle] = useState('')
  const countdown = useCountdown(EVENT.launchIso)

  const currentDay = SCHEDULE_DAYS.find((d) => d.id === activeDay) || SCHEDULE_DAYS[0]
  const flossa = SCHEDULE_DAYS.find((d) => d.id === 'flossa')

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    return currentDay.items.filter((item) => {
      if (activeCat !== 'all' && item.cat !== activeCat) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        (item.detail || '').toLowerCase().includes(q) ||
        item.time.toLowerCase().includes(q)
      )
    })
  }, [currentDay, activeCat, query])

  function jumpToCheckpoint(cp) {
    setActiveDay(cp.day)
    setActiveCat('all')
    setQuery('')
    setHighlightTitle(cp.match)
    document.getElementById('day-schedule')?.scrollIntoView({ behavior: 'smooth' })
  }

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
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-end">
            <div>
              <div className="font-label text-base font-bold uppercase tracking-[0.2em] text-gold-bright">
                Finale schedule
              </div>
              <h1 className="mt-4 font-display text-5xl leading-[1.02] sm:text-7xl">
                Four days.
                <span className="block text-gold-bright">Forty-eight hours.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
                National level 48-hour hackathon. Build, get mentored, take on surprise challenges
                and celebrate at the FLOSSA grand finale.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-white/75">
                <span className="rounded-full border border-white/15 px-3.5 py-1.5">
                  18–20 December 2026
                </span>
                <span className="rounded-full border border-white/15 px-3.5 py-1.5">
                  Aditya University, Surampalem
                </span>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#day-schedule"
                  className="btn-primary font-label uppercase tracking-[0.14em]"
                >
                  View full schedule <ArrowDown className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={downloadIcs}
                  className="btn-ghost-dark font-label uppercase tracking-[0.14em]"
                >
                  <CalendarPlus className="h-4 w-4" /> Add to calendar
                </button>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur">
              <div className="font-label text-xs font-bold uppercase tracking-[0.18em] text-gold-bright">
                Hackathon starts in
              </div>
              <div className="mt-4 grid grid-cols-4 gap-2.5 text-center">
                {[
                  { v: countdown.days, l: 'Days' },
                  { v: countdown.hours, l: 'Hours' },
                  { v: countdown.mins, l: 'Minutes' },
                  { v: countdown.secs, l: 'Seconds' },
                ].map((u) => (
                  <div key={u.l} className="rounded-xl border border-white/10 bg-black/40 py-3">
                    <div className="font-mono text-2xl font-bold text-white">{u.v}</div>
                    <div className="mt-1 font-label text-[9px] font-bold uppercase tracking-[0.14em] text-white/55">
                      {u.l}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-white/60">
                The 48-hour clock starts <strong className="text-white">Friday, 18 December, 5:00 PM IST</strong> and
                stops <strong className="text-white">Sunday, 20 December, 5:00 PM IST</strong>.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { n: '48', l: 'hours of building' },
              { n: '4', l: 'mentor connects' },
              { n: '3', l: 'surprise challenges' },
              { n: '1', l: 'grand finale · FLOSSA' },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="font-display text-4xl text-gold-bright">{s.n}</div>
                <div className="mt-1 font-label text-xs font-bold uppercase tracking-[0.16em] text-white/65">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 48-Hour Journey Map */}
      <section className="border-b border-line bg-white py-16">
        <div className="mx-auto max-w-7xl px-5">
          <div className="font-label text-xs font-bold uppercase tracking-[0.2em] text-gold-bright">
            The 48-hour journey
          </div>
          <h2 className="mt-2 font-display text-3xl text-ink-950 sm:text-4xl">
            Every checkpoint at a glance
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-950/65">
            Tap a marker to jump to it in the schedule. Shaded stretches are the overnight
            build-and-recharge windows. On a phone, swipe the timeline sideways.
          </p>

          <div className="hwa-scroll-x mt-8 overflow-x-auto pb-4">
            <div className="min-w-[820px]">
              <div className="flex justify-between font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink-950/55">
                <span>Fri 5 PM</span>
                <span>Fri 11 PM</span>
                <span>Sat 5 AM</span>
                <span>Sat 11 AM</span>
                <span>Sat 5 PM</span>
                <span>Sat 11 PM</span>
                <span>Sun 5 AM</span>
                <span>Sun 11 AM</span>
                <span>Sun 5 PM</span>
              </div>

              <div className="relative mt-4 h-12 rounded-xl border border-line bg-paper">
                {/* Overnight build/recharge shaded stretches */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 bg-ink-950/[0.06]"
                  style={{ left: '15%', width: '13%' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 bg-ink-950/[0.06]"
                  style={{ left: '66%', width: '13%' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-4 top-1/2 h-0.5 -translate-y-1/2 bg-ink-950/15"
                />

                {SCHEDULE_CHECKPOINTS.map((cp) => {
                  const color =
                    cp.kind === 'ms'
                      ? '#f47025'
                      : cp.kind === 'mentor'
                      ? '#2e7ce4'
                      : cp.kind === 'challenge'
                      ? '#c8102e'
                      : '#7c4dda'
                  return (
                    <button
                      key={cp.label}
                      type="button"
                      title={`${cp.label} · ${cp.time}`}
                      onClick={() => jumpToCheckpoint(cp)}
                      style={{ left: `calc(${cp.pos}% * 0.94 + 3%)`, backgroundColor: color }}
                      className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow transition hover:scale-125"
                    />
                  )
                })}
              </div>

              <div className="mt-5 flex flex-wrap gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-ink-950/75">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f47025]" /> Milestone
                </span>
                <span className="inline-flex items-center gap-1.5 text-ink-950/75">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2e7ce4]" /> Mentor connect
                </span>
                <span className="inline-flex items-center gap-1.5 text-ink-950/75">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#c8102e]" /> Surprise challenge
                </span>
                <span className="inline-flex items-center gap-1.5 text-ink-950/75">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#7c4dda]" /> Campfire night
                </span>
                <span className="inline-flex items-center gap-1.5 text-ink-950/75">
                  <span className="h-2.5 w-4 rounded bg-ink-950/15" /> Night: build or rest
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Day by Day Schedule */}
      <section id="day-schedule" className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="font-label text-xs font-bold uppercase tracking-[0.2em] text-gold-bright">
              Schedule
            </div>
            <h2 className="mt-2 font-display text-4xl text-ink-950 sm:text-5xl">Day by day</h2>
            <p className="mt-2 text-sm text-ink-950/65">
              All times are India Standard Time (IST). Fun activities are optional and carry no
              scoring advantage. The build hall stays open for all 48 hours.
            </p>
          </div>
        </div>

        {/* Day Tabs */}
        <div className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {SCHEDULE_DAYS.map((day) => {
            const active = day.id === activeDay
            return (
              <button
                key={day.id}
                type="button"
                onClick={() => {
                  setActiveDay(day.id)
                  setHighlightTitle('')
                }}
                className={`rounded-2xl border p-4 text-left transition ${
                  active
                    ? 'border-ink-950 bg-ink-950 text-white shadow'
                    : 'border-line bg-white text-ink-950 hover:border-gold-bright'
                }`}
              >
                <div
                  className={`font-mono text-[10px] font-bold uppercase tracking-[0.16em] ${
                    active ? 'text-gold-bright' : 'text-ink-950/50'
                  }`}
                >
                  {day.kicker}
                </div>
                <div className="mt-1 font-display text-lg uppercase leading-tight">{day.name}</div>
                <div className={`mt-1 text-xs ${active ? 'text-white/70' : 'text-ink-950/55'}`}>
                  {day.short}
                </div>
              </button>
            )
          })}
        </div>

        {/* Category Filters + Search */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCat('all')}
              className={`rounded-full px-3.5 py-1.5 font-label text-xs font-bold uppercase tracking-[0.12em] transition ${
                activeCat === 'all'
                  ? 'bg-ink-950 text-white'
                  : 'border border-line bg-white text-ink-950/75 hover:border-gold-bright'
              }`}
            >
              All
            </button>
            {SCHEDULE_CATS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className={`rounded-full px-3.5 py-1.5 font-label text-xs font-bold uppercase tracking-[0.12em] transition ${
                  activeCat === cat.id
                    ? 'bg-gold-bright text-white'
                    : 'border border-line bg-white text-ink-950/75 hover:border-gold-bright'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <label className="relative w-full sm:w-64">
            <span className="sr-only">Search the schedule</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-950/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the schedule"
              className="input-field w-full !pl-9 !py-2 text-sm"
            />
          </label>
        </div>

        {/* Current Day Header */}
        <div className="mt-8 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl text-gold-bright">{currentDay.num}</span>
            <div>
              <h3 className="font-display text-2xl uppercase text-ink-950">
                {currentDay.kicker} · {currentDay.name}
              </h3>
              <p className="text-sm text-ink-950/60">{currentDay.date}</p>
            </div>
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-950/55">
            {filteredItems.length} of {currentDay.items.length} items
          </span>
        </div>

        {/* Items */}
        <div className="mt-6 space-y-3">
          {filteredItems.map((item) => {
            const meta = CAT_META[item.cat] || { color: '#f47025', label: item.cat }
            const Icon = item.ms ? Flag : item.hl ? Flame : CAT_ICONS[item.cat] || Star
            const isHighlighted = highlightTitle && item.title === highlightTitle
            return (
              <div
                key={`${item.time}-${item.title}`}
                className={`flex flex-col gap-3 rounded-2xl border bg-white p-5 transition sm:flex-row sm:items-center sm:gap-6 ${
                  isHighlighted
                    ? 'border-gold-bright ring-2 ring-gold-bright/25'
                    : item.ms
                    ? 'border-gold-bright/60 bg-[#fff8f3]'
                    : item.hl
                    ? 'border-purple-400/50 bg-purple-50/40'
                    : 'border-line'
                }`}
              >
                <div className="flex items-center gap-3 sm:w-52 sm:shrink-0">
                  <span
                    style={{ backgroundColor: `${meta.color}18`, color: meta.color }}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold text-ink-950">{item.time}</span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-semibold text-ink-950">{item.title}</h4>
                    {item.opt && (
                      <span className="rounded-full bg-purple-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-purple-700">
                        Optional
                      </span>
                    )}
                    {item.par && (
                      <span className="rounded-full bg-blue-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-blue-700">
                        Parallel
                      </span>
                    )}
                  </div>
                  {item.detail && (
                    <p className="mt-1 text-sm text-ink-950/65">{item.detail}</p>
                  )}
                </div>

                <span
                  style={{ color: meta.color, borderColor: `${meta.color}40` }}
                  className="self-start whitespace-nowrap rounded-full border px-3 py-1 font-label text-[10px] font-bold uppercase tracking-[0.14em] sm:self-center"
                >
                  {meta.label}
                </span>
              </div>
            )
          })}
          {filteredItems.length === 0 && (
            <div className="rounded-2xl border border-dashed border-ink-950/20 py-12 text-center text-sm text-ink-950/60">
              No schedule items match your filter.
            </div>
          )}
        </div>
      </section>

      {/* How the 48 hours work */}
      <section className="border-y border-line bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="font-label text-xs font-bold uppercase tracking-[0.2em] text-gold-bright">
            How it works
          </div>
          <h2 className="mt-2 font-display text-3xl text-ink-950 sm:text-4xl">
            How the 48 hours work
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SCHEDULE_HOW_IT_WORKS.map((item) => {
              const Icon =
                item.cat === 'mentor'
                  ? Users
                  : item.cat === 'challenge'
                  ? Zap
                  : item.cat === 'build'
                  ? Lock
                  : Sparkles
              return (
                <div key={item.title} className="rounded-2xl border border-line bg-paper p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-bright/10 text-gold-bright">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-semibold text-ink-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-950/70">{item.body}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FLOSSA Grand Finale */}
      {flossa && (
        <section className="band-dark py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="font-label text-xs font-bold uppercase tracking-[0.2em] text-gold-bright">
                  Sunday · 20 December · 7–11 PM
                </div>
                <h2 className="mt-2 font-display text-5xl uppercase text-white sm:text-6xl">
                  FLOSSA
                </h2>
                <p className="mt-3 max-w-xl text-base text-white/75">
                  Grand Finale · Open Auditorium. Project showcases, cultural performances,
                  leadership messages, awards and the Moonlight Gala Dinner.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveDay('flossa')
                  document.getElementById('day-schedule')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-primary self-start font-label uppercase tracking-[0.14em]"
              >
                See the full programme
              </button>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {flossa.items.slice(0, 12).map((item) => (
                <div
                  key={`${item.time}-${item.title}`}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <div className="font-mono text-xs font-bold text-gold-bright">
                    {item.time.split('–')[0]}
                  </div>
                  <div className="mt-1 font-semibold text-white">{item.title}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
