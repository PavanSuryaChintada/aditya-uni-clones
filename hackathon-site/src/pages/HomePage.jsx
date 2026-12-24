import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Zap,
  BrainCircuit,
  Sprout,
  HeartPulse,
  BatteryCharging,
  Bot,
  Waves,
  ShieldCheck,
  Lightbulb,
  Users,
  Rocket,
  Trophy,
  Check,
  Home,
  Shirt,
  Award,
  Handshake,
  Crown,
  Cpu,
  HardDrive,
  Star,
  ThumbsUp,
  Tag,
  Moon,
  Bug,
  Flame,
  Feather,
  Compass,
  Briefcase,
  ClipboardList,
  Mic,
  Calendar,
  Info,
  Sparkles,
  QrCode,
  Gamepad2,
  Timer,
  Brain,
  Utensils,
  Sun,
  TrainFront,
  ChevronDown,
  Phone,
} from 'lucide-react'
import {
  EVENT,
  HELP_DESK,
  telHref,
  THEMES,
  LEVELS,
  TIMELINE,
  PERKS,
  PRIZE_CATEGORIES,
  FUN_AWARDS,
  STARTUPS,
  COMMUNITY_GROUPS,
  VENUE,
  FAQS,
} from '../data/siteData'

const THEME_ICONS = {
  brain: BrainCircuit,
  sprout: Sprout,
  heart: HeartPulse,
  battery: BatteryCharging,
  bot: Bot,
  waves: Waves,
  shield: ShieldCheck,
  lightbulb: Lightbulb,
}

const PERK_ICONS = { home: Home, shirt: Shirt, award: Award, handshake: Handshake }
const PRIZE_ICONS = { crown: Crown, cpu: Cpu, heart: HeartPulse, harddrive: HardDrive, star: Star, thumbsup: ThumbsUp }
const FUN_ICONS = { tag: Tag, moon: Moon, bug: Bug, flame: Flame, feather: Feather }
const STARTUP_ICONS = { briefcase: Briefcase, clipboard: ClipboardList, mic: Mic, rocket: Rocket }
const COMM_ICONS = {
  sparkles: Sparkles,
  qr: QrCode,
  gamepad: Gamepad2,
  bug: Bug,
  timer: Timer,
  brain: Brain,
  mic: Mic,
  moon: Moon,
  utensils: Utensils,
  sun: Sun,
}

function useCountdown(targetIso) {
  const [time, setTime] = useState({ days: '00', hours: '00', mins: '00', secs: '00' })

  useEffect(() => {
    const target = new Date(targetIso).getTime()
    function tick() {
      const diff = Math.max(0, target - Date.now())
      const d = Math.floor(diff / (1000 * 60 * 60 * 24))
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24)
      const m = Math.floor((diff / (1000 * 60)) % 60)
      const s = Math.floor((diff / 1000) % 60)
      setTime({
        days: String(d).padStart(2, '0'),
        hours: String(h).padStart(2, '0'),
        mins: String(m).padStart(2, '0'),
        secs: String(s).padStart(2, '0'),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [targetIso])

  return time
}

function Orbit48Seal() {
  return (
    <svg width="168" height="184" viewBox="0 0 180 196" fill="none" aria-hidden="true">
      <defs>
        <path id="hwaOrbitPath" d="M 90, 98 m -54, 0 a 54,54 0 1,1 108,0 a 54,54 0 1,1 -108,0" />
      </defs>
      <polygon
        points="90,14 160,54 160,142 90,182 20,142 20,54"
        stroke="rgba(11,11,15,0.14)"
        strokeWidth="1"
        fill="rgba(250,250,247,0.7)"
      />
      <polyline points="20,76 20,54 90,14" stroke="#f47025" strokeWidth="1.4" fill="none" />
      <circle cx="90" cy="14" r="3" fill="#f47025" />
      <rect x="17" y="130" width="6" height="6" fill="#0b0b0f" />
      <g className="hwa-spin-slow" style={{ transformOrigin: '90px 98px' }}>
        <text
          fill="#0b0b0f"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="2.4"
        >
          <textPath href="#hwaOrbitPath" startOffset="2%">
            CODE · CREATE · COMPETE · CONQUER ·
          </textPath>
        </text>
      </g>
      <circle cx="90" cy="98" r="37" fill="#f47025" />
      <text
        x="90"
        y="99"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="28"
        fontWeight="700"
        fontFamily="Chakra Petch, sans-serif"
      >
        48
      </text>
      <text
        x="90"
        y="116"
        textAnchor="middle"
        fill="rgba(255,255,255,0.95)"
        fontSize="9.5"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1.8"
      >
        HOURS
      </text>
    </svg>
  )
}

export function HomePage() {
  const [activeTheme, setActiveTheme] = useState(0)
  const [openFaq, setOpenFaq] = useState(0)
  const countdown = useCountdown(EVENT.launchIso)
  const rulerTicks = Array.from({ length: 13 }, (_, i) => i)

  const timelineGroups = [
    {
      num: '01',
      title: 'Level 1',
      sub: 'Free · prototype screening',
      items: TIMELINE.filter((t) => t.level === 1),
    },
    {
      num: '02',
      title: 'Level 2',
      sub: 'Shortlist · ₹800 per member',
      items: TIMELINE.filter((t) => t.level === 2),
    },
    {
      num: '03',
      title: 'The event',
      sub: 'On-site · Aditya University',
      items: TIMELINE.filter((t) => t.level === 3),
    },
  ]

  let timelineIndex = 0

  return (
    <main className="min-h-screen bg-paper pt-[72px]">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden border-b border-line bg-paper">
        {/* Subtle blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(11,11,15,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,11,15,0.04) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
          }}
        />
        {/* Warm orange radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(244,112,37,0.18) 0%, rgba(244,112,37,0) 68%)',
          }}
        />

        {/* Corner annotations */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-8 top-6 hidden font-mono text-[11px] uppercase leading-[1.85] tracking-[0.12em] text-ink-950/75 lg:block"
        >
          <div className="flex items-center gap-2 font-semibold text-ink-950">
            <span className="inline-block h-2 w-2 bg-gold-bright" />
            Edition 01
          </div>
          <div>AU · HWA · 2026</div>
          <div>Level 1 → Level 2</div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-6 hidden text-right lg:block"
        >
          <div className="font-mono text-sm font-bold uppercase leading-[1.35] tracking-[0.14em] text-ink-950">
            Prototype <span className="text-gold-bright">→</span>
            <br />
            Product
          </div>
          <div className="mt-2 flex justify-end gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="h-1 w-4 bg-ink-950" />
            ))}
            <span className="h-1 w-4 bg-gold-bright" />
            <span className="h-1 w-4 bg-gold-bright" />
          </div>
        </div>

        {/* Left orbit seal + vertical stats */}
        <div className="pointer-events-none absolute left-6 top-[290px] hidden -translate-y-1/2 xl:block">
          <Orbit48Seal />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-20 left-8 hidden border-l border-ink-950/20 pl-3 font-mono text-xs uppercase leading-[2.2] tracking-[0.12em] text-ink-950/80 xl:block"
        >
          <div>
            <span className="font-display text-lg text-gold-bright">08</span> Themes
          </div>
          <div>
            <span className="font-display text-lg text-gold-bright">02</span> Levels
          </div>
          <div>
            <span className="font-display text-lg text-gold-bright">48</span> Hours
          </div>
        </div>

        {/* Right 00H-48H ruler */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-[310px] hidden -translate-y-1/2 flex-col gap-3.5 xl:flex"
        >
          {rulerTicks.map((t) => {
            const label = t === 0 ? '00H' : t === 6 ? '24H' : t === 12 ? '48H' : ''
            const major = t === 0 || t === 6 || t === 12
            return (
              <div key={t} className="flex items-center gap-2.5">
                <span
                  className={
                    major ? 'h-[1.5px] w-5 bg-ink-950' : 'h-px w-2.5 bg-ink-950/35'
                  }
                />
                {label && (
                  <span
                    className={`font-mono text-[10px] font-bold ${
                      t === 12 ? 'text-gold-bright' : 'text-ink-950'
                    }`}
                  >
                    {label}
                  </span>
                )}
              </div>
            )
          })}
        </div>

        {/* Main poster center */}
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-5 pb-14 pt-12 text-center sm:pt-14">
          {/* University | DoTT lockup */}
          <div className="flex items-center justify-center gap-5 sm:gap-7">
            <img
              src="/logos/university.png"
              alt="Aditya University"
              className="h-12 w-auto object-contain sm:h-16"
            />
            <span className="h-10 w-[1.5px] bg-gold-bright/70 sm:h-12" />
            <img
              src="/logos/dott.png"
              alt="DoTT"
              className="h-10 w-auto object-contain sm:h-14"
            />
          </div>

          <h2 className="mt-7 font-display text-2xl font-bold uppercase tracking-[0.26em] text-ink-950 sm:text-4xl lg:text-[2.6rem]">
            Aditya University
          </h2>

          <div className="mt-3 flex w-full max-w-xl items-center gap-4 font-mono text-xs font-bold uppercase tracking-[0.26em] text-ink-950">
            <span className="h-[1.5px] flex-1 bg-gold-bright" />
            <span>Presents</span>
            <span className="h-[1.5px] flex-1 bg-gold-bright" />
          </div>

          <h1 className="mt-2 font-display text-5xl font-bold uppercase leading-[0.98] tracking-[0.03em] sm:text-7xl lg:text-[5.75rem]">
            <span className="text-ink-950">Hackwith</span>
            <span className="text-gold-bright">aditya</span>
          </h1>

          <div className="mt-3 flex w-full max-w-2xl items-center gap-5">
            <span className="h-px flex-1 border-t border-dashed border-ink-950/35" />
            <span className="hwa-year-outline font-mono text-3xl font-bold tracking-[0.42em] pl-[0.42em] sm:text-4xl">
              2026
            </span>
            <span className="h-px flex-1 border-t border-dashed border-ink-950/35" />
          </div>

          <p className="mt-5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink-950 sm:text-sm">
            Great builds start <span className="text-gold-bright">before</span> the hackathon
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-950">
            <span>18–20 December 2026</span>
            <span>·</span>
            <span className="rounded-full bg-gold-bright px-3.5 py-1 font-bold text-white">
              48 Hours
            </span>
            <span>·</span>
            <span>On-site, residential</span>
          </div>

          {/* Association / Collaboration strip */}
          <div className="mt-8 flex w-full max-w-3xl flex-col items-center justify-center gap-6 rounded-xl border border-gold-bright/20 bg-[#fff2e8]/80 px-6 py-5 sm:flex-row sm:gap-10">
            <div className="flex flex-col items-center gap-1.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#c4520f]">
                In association with
              </span>
              <div className="flex items-center gap-2.5">
                <span className="inline-block h-4 w-7 rounded-full border-[4px] border-[#e02424]" />
                <span className="font-display text-lg font-bold tracking-[0.06em] text-ink-950">
                  Oracle Academy
                </span>
              </div>
            </div>

            <span className="hidden h-10 w-px bg-ink-950/15 sm:block" />

            <div className="flex flex-col items-center gap-1.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#c4520f]">
                In collaboration with
              </span>
              <div className="flex items-center gap-2.5">
                <img
                  src="/logos/openai.png"
                  alt="OpenAI Student Collective"
                  className="h-7 w-7 rounded-md object-contain"
                />
                <span className="font-display text-lg font-bold tracking-[0.06em] text-ink-950">
                  OpenAI Student Collective
                </span>
              </div>
            </div>
          </div>

          {/* Prize Pool + Register CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-4 rounded-xl border-2 border-ink-950 bg-white px-6 py-3 shadow-[0_4px_0_rgba(244,112,37,0.8)]">
              <span className="text-left font-mono text-[11px] font-bold uppercase leading-tight tracking-[0.14em] text-ink-950/75">
                Prize
                <br />
                Pool
              </span>
              <span className="h-7 w-[1.5px] bg-gold-bright" />
              <span className="font-display text-2xl font-bold tracking-[0.04em] text-ink-950 sm:text-3xl">
                {EVENT.prizePoolShort}
              </span>
            </div>

            <Link
              to="/register"
              className="inline-flex items-center gap-2.5 rounded-full bg-ink-950 px-8 py-4 font-label text-sm font-bold uppercase tracking-[0.16em] text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-gold-bright"
            >
              <Zap className="h-4 w-4 text-gold-bright" />
              Register for Level 1
            </Link>
          </div>

          {/* Live countdown */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-ink-950/70">
              HackWithAditya starts in
            </span>
            <div className="flex items-center gap-2.5">
              {[
                { val: countdown.days, lbl: 'Days' },
                { val: countdown.hours, lbl: 'Hours' },
                { val: countdown.mins, lbl: 'Mins' },
                { val: countdown.secs, lbl: 'Secs' },
              ].map((u) => (
                <div
                  key={u.lbl}
                  className="min-w-[58px] rounded-xl border border-line bg-white px-3 py-2 text-center shadow-sm"
                >
                  <div className="font-mono text-xl font-bold leading-none text-ink-950">
                    {u.val}
                  </div>
                  <div className="mt-1 font-label text-[10px] font-bold uppercase tracking-[0.14em] text-ink-950/55">
                    {u.lbl}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 01 THEMES ================= */}
      <div className="band-dark">
        <section id="themes" className="relative mx-auto max-w-7xl px-5 py-24">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="font-label text-base font-bold uppercase tracking-[0.2em] text-gold-bright">
                01 Themes
              </div>
              <h2 className="mt-5 font-display text-5xl leading-[1.02] text-white sm:text-6xl">
                Seven tracks.
                <span className="block text-gold-bright">Plus open innovation.</span>
              </h2>
            </div>
            <p className="max-w-sm text-lg leading-relaxed text-white/75">
              Every team registers under one theme. Choose the track your prototype fits best — or
              Open Innovation if it fits none of them. You&apos;ll select it in the registration
              form.
            </p>
          </div>

          <div className="mt-14 flex flex-col gap-3 xl:h-[520px] xl:flex-row xl:gap-2.5">
            {THEMES.map((theme, idx) => {
              const Icon = THEME_ICONS[theme.icon] || Lightbulb
              const isOpen = idx === activeTheme
              return (
                <div
                  key={theme.id}
                  onClick={() => setActiveTheme(idx)}
                  className={`theme-pillar relative min-w-0 cursor-pointer overflow-hidden rounded-3xl border ${
                    isOpen
                      ? 'border-gold-bright bg-gold-bright text-ink-950 xl:flex-[5]'
                      : 'border-white/10 bg-white/[0.04] text-white hover:border-white/25 xl:flex-1'
                  }`}
                >
                  {isOpen ? (
                    <div className="flex h-full flex-col p-7 sm:p-9">
                      <div className="flex items-start justify-between gap-4">
                        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink-950 text-gold-bright">
                          <Icon className="h-7 w-7" />
                        </span>
                        <span className="font-display text-6xl leading-none text-ink-950/15 sm:text-7xl">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-6 font-display text-3xl leading-tight text-ink-950 sm:text-4xl">
                        {theme.title}
                      </h3>
                      <p className="mt-3 max-w-lg text-lg leading-relaxed text-ink-950/90">
                        {theme.desc}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {theme.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-ink-950/25 px-3.5 py-1.5 font-label text-xs font-bold uppercase tracking-[0.14em] text-ink-950"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/register?theme=${theme.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="mt-8 inline-flex items-center gap-2 self-start font-label text-sm font-bold uppercase tracking-[0.16em] text-ink-950 hover:underline xl:mt-auto"
                      >
                        Choose this theme when registering
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  ) : (
                    <button
                      type="button"
                      aria-expanded={false}
                      className="flex h-full w-full items-center gap-4 p-5 text-left xl:flex-col xl:items-center xl:justify-between xl:px-2 xl:py-6"
                    >
                      <span className="font-label text-sm font-bold text-gold-bright">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-xl uppercase leading-[1.05] tracking-[0.04em] text-white xl:max-h-[380px] xl:text-xl writing-vertical-xl">
                        {theme.title}
                      </span>
                      <span className="ml-auto grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 text-gold-bright xl:ml-0">
                        <Icon className="h-4 w-4" />
                      </span>
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      </div>

      {/* ================= 02 HOW IT WORKS ================= */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="text-center">
          <div className="font-label text-base font-bold uppercase tracking-[0.2em] text-gold-bright">
            02 How it works
          </div>
          <h2 className="mt-4 font-display text-5xl leading-[1.02] text-ink-950 sm:text-6xl">
            One registration. <span className="text-gold-bright">Two levels.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-950/75">
            Free to enter at Level 1 — you only pay if you&apos;re shortlisted for the 48-hour
            build.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            { n: 1, icon: Users, title: 'Form your team', desc: '4–6 builders. The lead registers everyone at once.' },
            { n: 2, icon: Rocket, title: 'Submit for Level 1', desc: 'Free. Send your working prototype for screening.' },
            { n: 3, icon: Trophy, title: 'Build at Level 2', desc: 'Shortlisted? Confirm your seat and build for 48 hours.' },
          ].map((step) => {
            const StepIcon = step.icon
            return (
              <div
                key={step.n}
                className="flex items-start gap-4 rounded-2xl border border-line bg-white p-6 shadow-sm"
              >
                <div className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink-950 text-gold-bright">
                  <StepIcon className="h-5 w-5" />
                  <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-gold-bright font-mono text-[10px] font-bold text-white">
                    {step.n}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-ink-950">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-950/70">{step.desc}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Level 01 */}
          <div className="flex flex-col rounded-3xl border-2 border-gold-bright/80 bg-white p-8 shadow-sm sm:p-10">
            <div className="flex items-center justify-between">
              <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-gold-bright">
                Level 01
              </span>
              <span className="rounded-full bg-gold-bright px-4 py-1 font-label text-xs font-bold uppercase tracking-[0.14em] text-white">
                Free
              </span>
            </div>
            <h3 className="mt-4 font-display text-3xl uppercase text-ink-950 sm:text-4xl">
              {LEVELS[0].title}
            </h3>
            <ul className="mt-6 flex-1 space-y-3.5">
              {LEVELS[0].points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-ink-950/85">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-bright/15 text-gold-bright">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/register"
              className="btn-primary mt-8 self-start font-label uppercase tracking-[0.14em]"
            >
              Register for Level 1 <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Level 02 */}
          <div className="flex flex-col rounded-3xl bg-ink-950 p-8 text-white sm:p-10">
            <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-gold-bright">
              Level 02
            </span>
            <h3 className="mt-4 font-display text-3xl uppercase text-white sm:text-4xl">
              {LEVELS[1].title}
            </h3>
            <span className="mt-4 inline-flex self-start rounded-full border border-white/20 px-4 py-1 font-mono text-xs font-bold uppercase tracking-[0.12em] text-white">
              {LEVELS[1].price}
            </span>
            <ul className="mt-6 flex-1 space-y-3.5">
              {LEVELS[1].points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-white/85">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-bright text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-white/10 pt-5 font-mono text-xs uppercase tracking-[0.14em] text-white/60">
              By invitation · {EVENT.dates.label} · {EVENT.venue}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 03 IMPORTANT DATES ================= */}
      <section id="timeline" className="bg-[#ffe9d8] py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="font-label text-base font-bold uppercase tracking-[0.2em] text-gold-bright">
                03 Important dates
              </div>
              <h2 className="mt-4 font-display text-5xl leading-[1.02] text-ink-950 sm:text-6xl">
                Two levels.
                <span className="block text-gold-bright">One road.</span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-ink-950/80">
              Level 1 closes on <strong>25 November, 11:59 p.m. IST</strong>. All Level 2 places
              are now <strong>filled and payments are closed</strong>. Confirmed teams build on-site
              for 48 hours from <strong>18 December</strong>. All times IST.
            </p>
          </div>

          {/* 3-phase bar */}
          <div className="mt-10 grid overflow-hidden rounded-2xl border border-line bg-white md:grid-cols-3">
            {[
              { n: '01', title: 'Level 1', sub: 'Oct – Nov', dark: false },
              { n: '02', title: 'Level 2', sub: 'Dec 1 – 9', dark: false },
              { n: '03', title: 'The event', sub: 'Dec 12 – 20', dark: true },
            ].map((p) => (
              <div
                key={p.n}
                className={`flex items-center gap-4 px-6 py-5 ${
                  p.dark ? 'bg-ink-950 text-white' : 'border-b border-line md:border-b-0 md:border-r'
                }`}
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold-bright font-mono text-xs font-bold text-white">
                  {p.n}
                </span>
                <div>
                  <div className="font-label text-sm font-bold uppercase tracking-[0.14em]">
                    {p.title}
                  </div>
                  <div className={`font-mono text-xs ${p.dark ? 'text-white/65' : 'text-ink-950/60'}`}>
                    {p.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Vertical alternating spine */}
          <div className="relative mt-16">
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-6 top-0 w-px border-l-2 border-dashed border-gold-bright/50 md:left-1/2 md:-translate-x-1/2"
            />

            <div className="space-y-12">
              {timelineGroups.map((group) => (
                <div key={group.num} className="space-y-8">
                  <div className="relative flex items-center gap-4 md:justify-center">
                    <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-ink-950 bg-gold-bright font-display text-lg font-bold text-ink-950">
                      {group.num}
                    </span>
                    <div className="md:absolute md:left-[calc(50%+36px)]">
                      <div className="font-display text-2xl uppercase text-ink-950">
                        {group.title}
                      </div>
                      <div className="font-mono text-xs uppercase tracking-[0.12em] text-ink-950/70">
                        {group.sub}
                      </div>
                    </div>
                  </div>

                  {group.items.map((item) => {
                    const isLeft = timelineIndex % 2 === 0
                    timelineIndex += 1
                    return (
                      <div
                        key={item.title}
                        className={`relative grid items-center gap-4 pl-16 md:grid-cols-2 md:pl-0 ${
                          isLeft ? '' : ''
                        }`}
                      >
                        {/* Date badge on spine */}
                        <div
                          className={`absolute left-0 top-1/2 z-10 -translate-y-1/2 overflow-hidden rounded-xl border bg-white text-center shadow-sm md:left-1/2 md:-translate-x-1/2 ${
                            item.keyDeadline ? 'border-gold-bright' : 'border-ink-950'
                          }`}
                          style={{ width: 68 }}
                        >
                          <div
                            className={`px-1 py-0.5 font-mono text-[9px] font-bold uppercase leading-tight ${
                              item.keyDeadline
                                ? 'bg-gold-bright text-white'
                                : 'bg-ink-950 text-white'
                            }`}
                          >
                            {item.month}
                          </div>
                          <div className="py-1 font-display text-lg font-bold leading-none text-ink-950">
                            {item.day}
                          </div>
                        </div>

                        <div
                          className={`${
                            isLeft
                              ? 'md:col-start-1 md:pr-14 md:text-right'
                              : 'md:col-start-2 md:pl-14 md:text-left'
                          }`}
                        >
                          <div
                            className={`rounded-2xl bg-white p-6 shadow-sm ${
                              item.keyDeadline
                                ? isLeft
                                  ? 'border-r-4 border-gold-bright'
                                  : 'border-l-4 border-gold-bright'
                                : isLeft
                                ? 'border-r-4 border-ink-950'
                                : 'border-l-4 border-ink-950'
                            }`}
                          >
                            <div
                              className={`font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${
                                item.keyDeadline || item.proposed
                                  ? 'text-gold-bright'
                                  : 'text-ink-950/60'
                              }`}
                            >
                              <span className="text-ink-950">{item.levelLabel}</span>
                              {item.proposed && ' · Proposed'}
                              {item.keyDeadline && ' ■ Key deadline'}
                            </div>
                            <h3 className="mt-1.5 font-display text-2xl uppercase text-ink-950">
                              {item.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-ink-950/75">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 04 WHAT YOU GET ================= */}
      <div className="band-dark">
        <section className="mx-auto max-w-7xl px-5 py-24">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="font-label text-base font-bold uppercase tracking-[0.2em] text-gold-bright">
                04 What you get
              </div>
              <h2 className="mt-4 font-display text-5xl leading-[1.02] text-white sm:text-6xl">
                Everything&apos;s
                <span className="block text-gold-bright">covered.</span>
              </h2>
            </div>
            <div className="max-w-sm border-l-2 border-gold-bright pl-5">
              <div className="font-label text-xs font-bold uppercase tracking-[0.18em] text-white">
                Included with Level 2
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Your ₹800 per member covers the essentials, so your team can spend all 48 hours
                building.
              </p>
            </div>
          </div>

          <div className="mt-12 grid overflow-hidden rounded-3xl border border-white/10 md:grid-cols-2 lg:grid-cols-4">
            {PERKS.map((perk, i) => {
              const Icon = PERK_ICONS[perk.icon] || Award
              return (
                <div
                  key={perk.title}
                  className={`flex flex-col justify-between p-8 transition ${
                    i === 3
                      ? 'border-t-2 border-gold-bright bg-gold-bright/[0.08]'
                      : 'border-b border-white/10 md:border-r lg:border-b-0'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold-bright text-ink-950">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span
                      className={`font-display text-4xl ${
                        i === 3 ? 'text-gold-bright/50' : 'text-white/20'
                      }`}
                    >
                      0{i + 1}
                    </span>
                  </div>
                  <div className="mt-10">
                    <h3 className="font-display text-2xl uppercase text-white">{perk.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{perk.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <a
            href="#venue"
            className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gold-bright/40 bg-gold-bright/[0.06] px-6 py-4 transition hover:bg-gold-bright/10"
          >
            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-white/85">
              Samalkota to campus shuttles are free.
            </span>
            <span className="inline-flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.16em] text-gold-bright">
              Venue &amp; travel <ArrowRight className="h-4 w-4" />
            </span>
          </a>
        </section>
      </div>

      {/* ================= 05 PRIZES ================= */}
      <section id="prizes" className="bg-gold-bright py-24 text-ink-950">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="font-label text-base font-bold uppercase tracking-[0.2em] text-ink-950/80">
                05 Prizes
              </div>
              <h2 className="mt-4 font-display text-5xl leading-[1.02] text-ink-950 sm:text-7xl">
                {EVENT.prizePoolDisplay}
                <span className="block text-white">On the line.</span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-ink-950/90">
              A total cash prize pool across six judged categories, plus fun awards for the moments
              that make the weekend. Winners are decided live by the jury at{' '}
              <strong>Aditya University</strong>.
            </p>
          </div>

          {/* Bento cards */}
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            <div className="flex flex-col justify-between rounded-3xl bg-[#fff8f3] p-8 lg:row-span-2">
              <span className="font-label text-xs font-bold uppercase tracking-[0.18em] text-ink-950/65">
                Total prize pool
              </span>
              <div className="my-8 font-display text-7xl font-bold leading-none text-ink-950">
                ₹5L
              </div>
              <p className="text-sm text-ink-950/75">Cash prizes, split across the categories below.</p>
            </div>

            <div className="flex items-end justify-between rounded-3xl bg-[#fff8f3] p-7">
              <div>
                <div className="font-label text-xs font-bold uppercase tracking-[0.18em] text-ink-950/65">
                  Judged categories
                </div>
                <div className="mt-2 font-display text-5xl leading-none text-ink-950">06</div>
              </div>
              <p className="max-w-[140px] text-right text-xs text-ink-950/70">
                From engineering to user impact
              </p>
            </div>

            <div className="flex items-end justify-between rounded-3xl bg-[#fff8f3] p-7">
              <div>
                <div className="font-label text-xs font-bold uppercase tracking-[0.18em] text-ink-950/65">
                  Fun awards
                </div>
                <div className="mt-2 font-display text-5xl leading-none text-ink-950">05</div>
              </div>
              <p className="max-w-[150px] text-right text-xs text-ink-950/70">
                Night Owl, Best Duck and more
              </p>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-4 rounded-3xl bg-[#fff8f3] p-7 lg:col-span-2">
              <div>
                <div className="font-label text-xs font-bold uppercase tracking-[0.18em] text-ink-950/65">
                  Final judging
                </div>
                <div className="mt-2 font-display text-4xl leading-none text-ink-950 sm:text-5xl">
                  Dec 18–20
                </div>
              </div>
              <p className="max-w-xs text-right text-xs text-ink-950/75">
                48 hours on-site, ending with a top-8 finalist showcase and four-minute demos.
              </p>
            </div>
          </div>

          {/* Prize categories */}
          <div className="mt-4 rounded-3xl bg-[#fff8f3] p-8 sm:p-10">
            <div className="font-label text-xs font-bold uppercase tracking-[0.18em] text-ink-950/65">
              Prize categories
            </div>
            <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {PRIZE_CATEGORIES.map((cat) => {
                const Icon = PRIZE_ICONS[cat.icon] || Crown
                return (
                  <div key={cat.title} className="flex items-start gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-gold-bright/30 bg-gold-bright/10 text-gold-bright">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-ink-950">{cat.title}</h3>
                      <p className="mt-0.5 text-xs text-ink-950/70">{cat.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <span className="font-label text-xs font-bold uppercase tracking-[0.18em] text-ink-950/65">
                Fun awards
              </span>
              {FUN_AWARDS.map((award) => {
                const Icon = FUN_ICONS[award.icon] || Tag
                return (
                  <span
                    key={award.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-950"
                  >
                    <Icon className="h-3.5 w-3.5 text-gold-bright" />
                    {award.label}
                  </span>
                )
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink-950/15 pt-8">
            <p className="max-w-md text-sm font-medium text-ink-950">
              Level 1 is free. Get shortlisted and compete on-site at{' '}
              <strong>Aditya University, 18–20 December 2026.</strong>
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-7 py-3.5 font-label text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-ink-950"
            >
              Register your team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= 06 STARTUPS & CAREERS ================= */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="font-label text-base font-bold uppercase tracking-[0.2em] text-gold-bright">
              06 Startups &amp; careers
            </div>
            <h2 className="mt-4 font-display text-5xl leading-[1.02] text-ink-950 sm:text-6xl">
              Meet the room.
              <span className="block text-gold-bright">Find your next move.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-ink-950/75">{STARTUPS.intro}</p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.1fr_1.6fr]">
          <div className="flex flex-col justify-between rounded-3xl border-t-4 border-gold-bright bg-ink-950 p-8 text-white sm:p-10">
            <div>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold-bright text-ink-950">
                <Compass className="h-6 w-6" />
              </span>
              <div className="mt-8 font-label text-xs font-bold uppercase tracking-[0.2em] text-gold-bright">
                Featured
              </div>
              <h3 className="mt-2 font-display text-4xl uppercase leading-tight text-white">
                {STARTUPS.featured.title}
              </h3>
              <p className="mt-3 text-white/75">{STARTUPS.featured.desc}</p>
            </div>
            <div className="mt-10 inline-flex items-center gap-2 self-start rounded-full border border-white/15 px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-white/85">
              <Calendar className="h-3.5 w-3.5 text-gold-bright" />
              {STARTUPS.featured.time}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {STARTUPS.items.map((item) => {
              const Icon = STARTUP_ICONS[item.icon] || Briefcase
              return (
                <div
                  key={item.no}
                  className="flex flex-col justify-between rounded-3xl border border-line bg-white p-7"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-bright/10 text-gold-bright">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-3xl text-ink-950/15">{item.no}</span>
                  </div>
                  <div className="mt-8">
                    <h3 className="font-semibold text-ink-950">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-950/70">{item.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-gold-bright/30 bg-gold-bright/[0.04] px-5 py-3.5 text-xs text-ink-950/75">
          <Info className="h-4 w-4 shrink-0 text-gold-bright" />
          <span>{STARTUPS.disclaimer}</span>
        </div>
      </section>

      {/* ================= 07 COMMUNITY ================= */}
      <div className="band-dark">
        <section className="mx-auto max-w-7xl px-5 py-24">
          <div className="text-center">
            <div className="font-label text-base font-bold uppercase tracking-[0.2em] text-gold-bright">
              07 Community
            </div>
            <h2 className="mt-4 font-display text-5xl leading-[1.02] text-white sm:text-6xl">
              The weekend, <span className="text-gold-bright">off the clock.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-white/70">
              Fun events are optional and carry no scoring advantage. The build hall stays open for
              all 48 hours.
            </p>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {COMMUNITY_GROUPS.map((group) => (
              <div
                key={group.kicker}
                className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
              >
                <div
                  className={`flex items-center justify-between px-6 py-5 ${
                    group.accent
                      ? 'bg-gold-bright text-ink-950'
                      : 'border-b border-white/10 text-white'
                  }`}
                >
                  <div className="font-display text-2xl uppercase">{group.kicker}</div>
                  <span
                    className={`font-label text-[11px] font-bold uppercase tracking-[0.16em] ${
                      group.accent ? 'text-ink-950/80' : 'text-gold-bright'
                    }`}
                  >
                    {group.sub}
                  </span>
                </div>
                <div className="divide-y divide-white/10 px-6">
                  {group.items.map((item) => {
                    const Icon = COMM_ICONS[item.icon] || Sparkles
                    return (
                      <div key={item.title} className="flex items-start gap-4 py-5">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold-bright/30 text-gold-bright">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="font-semibold text-white">{item.title}</h3>
                          <p className="mt-1 text-xs leading-relaxed text-white/65">{item.desc}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 py-6 text-center">
            {[
              { v: '48H', l: 'build hall open' },
              { v: '100%', l: 'optional' },
              { v: '0', l: 'scoring impact' },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl text-gold-bright sm:text-4xl">{s.v}</div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ================= 08 PARTNERS ================= */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="font-label text-base font-bold uppercase tracking-[0.2em] text-gold-bright">
              08 Partners
            </div>
            <h2 className="mt-4 font-display text-5xl leading-[1.02] text-ink-950 sm:text-6xl">
              Backed by <span className="text-gold-bright">the builders.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-ink-950/75">
            HackWithAditya 2026 is held in association with Oracle Academy, in collaboration with
            the OpenAI Student Collective. Further partners will be announced separately.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="flex flex-col justify-between rounded-3xl border border-line bg-white p-8">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gold-bright">
              In association with
            </span>
            <div className="mt-8 flex items-center gap-3">
              <span className="inline-block h-5 w-8 rounded-full border-[5px] border-[#e02424]" />
              <span className="font-display text-2xl uppercase text-ink-950">Oracle Academy</span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-line bg-white p-8">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gold-bright">
              In collaboration with
            </span>
            <div className="mt-8 flex items-center gap-3">
              <img
                src="/logos/openai.png"
                alt="OpenAI Student Collective"
                className="h-9 w-9 rounded-lg object-contain"
              />
              <span className="font-display text-2xl uppercase text-ink-950">
                OpenAI Student Collective
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-dashed border-ink-950/25 bg-ink-950/[0.02] p-8">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ink-950/55">
              More partners coming soon
            </span>
            <p className="mt-8 text-sm text-ink-950/65">
              Further partners will be announced separately.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 09 VENUE & TRAVEL ================= */}
      <section id="venue" className="border-y border-line bg-white py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="font-label text-base font-bold uppercase tracking-[0.2em] text-gold-bright">
            09 Venue &amp; travel
          </div>
          <h2 className="mt-4 font-display text-5xl leading-[1.02] text-ink-950 sm:text-6xl">
            Getting <span className="text-gold-bright">there.</span>
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            {/* Shuttle boarding pass */}
            <div className="overflow-hidden rounded-3xl border-2 border-ink-950 bg-paper">
              <div className="flex items-center justify-between bg-ink-950 px-6 py-4 text-white">
                <span className="inline-flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.18em]">
                  <TrainFront className="h-4 w-4 text-gold-bright" />
                  Free shuttle · Pass
                </span>
                <span className="font-mono text-xs font-bold text-gold-bright">HWA-2026</span>
              </div>
              <div className="p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-950/55">
                      From
                    </div>
                    <div className="font-display text-3xl uppercase text-ink-950">Samalkot</div>
                  </div>
                  <ArrowRight className="h-6 w-6 text-gold-bright" />
                  <div className="sm:text-right">
                    <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-950/55">
                      To
                    </div>
                    <div className="font-display text-3xl uppercase text-ink-950">
                      {VENUE.venue}
                    </div>
                  </div>
                </div>
                <p className="mt-6 border-t border-dashed border-ink-950/20 pt-5 text-sm leading-relaxed text-ink-950/75">
                  {VENUE.shuttle}
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-line bg-white px-4 py-3">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-950/55">
                      Arrive
                    </div>
                    <div className="font-display text-xl text-ink-950">18 Dec</div>
                  </div>
                  <div className="rounded-xl border border-line bg-white px-4 py-3">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-950/55">
                      Return
                    </div>
                    <div className="font-display text-xl text-ink-950">21 Dec</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex-1 rounded-3xl border border-line bg-paper p-7">
                <h3 className="font-display text-xl uppercase text-ink-950">
                  On-site, residential
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-950/75">
                  The build runs fully on campus at {VENUE.venue} for all 48 hours.
                </p>
              </div>
              <div className="flex-1 rounded-3xl border border-line bg-paper p-7">
                <h3 className="font-display text-xl uppercase text-ink-950">Travel cost</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-950/75">{VENUE.note}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 10 FAQ ================= */}
      <section id="faq" className="mx-auto max-w-4xl px-5 py-24">
        <div className="text-center">
          <div className="font-label text-base font-bold uppercase tracking-[0.2em] text-gold-bright">
            10 FAQ
          </div>
          <h2 className="mt-4 font-display text-5xl leading-[1.02] text-ink-950 sm:text-6xl">
            Everything you need to know.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-ink-950/70">
            Still stuck after reading these? Call the help desk:{' '}
            {HELP_DESK.map((p, i) => (
              <span key={p.phone}>
                <a href={telHref(p.phone)} className="font-semibold text-ink-950 hover:text-gold-bright">
                  <Phone className="mr-1 inline h-3 w-3 text-gold-bright" />
                  {p.name} — {p.phone}
                </a>
                {i < HELP_DESK.length - 1 ? ' · ' : ''}
              </span>
            ))}
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = openFaq === i
            return (
              <div
                key={faq.q}
                className={`overflow-hidden rounded-2xl border bg-white transition ${
                  isOpen ? 'border-gold-bright' : 'border-line'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs font-bold text-gold-bright">
                      0{i + 1}
                    </span>
                    <span className="font-semibold text-ink-950">{faq.q}</span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-ink-950/50 transition-transform ${
                      isOpen ? 'rotate-180 text-gold-bright' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-line px-6 pb-5 pt-4 pl-14 text-sm leading-relaxed text-ink-950/75">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="border-t border-line bg-[#fff2e8] py-24 text-center">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-display text-5xl uppercase leading-[1.02] text-ink-950 sm:text-7xl">
            Your team. Your code.
            <span className="block text-gold-bright">Your moment.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-lg text-ink-950/75">
            Level 1 is free. Assemble 4–6 builders and register in under five minutes.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/register" className="btn-primary !px-8 !py-3.5 font-label uppercase tracking-[0.14em]">
              Register your team <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/login" className="btn-ghost !px-8 !py-3.5 font-label uppercase tracking-[0.14em]">
              Team login
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
