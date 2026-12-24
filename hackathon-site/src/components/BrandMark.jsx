import { Link } from 'react-router-dom'

export function BrandMark({ light = false, to = '/' }) {
  return (
    <Link className="inline-flex items-center gap-2.5" to={to}>
      <svg viewBox="0 0 40 40" className="h-8 w-8 shrink-0" aria-hidden="true">
        <path
          d="M20 2 36 11v18L20 38 4 29V11z"
          fill="none"
          stroke="#f47025"
          strokeWidth="2.4"
        />
        <path
          d="M14 15v10M26 15v10M14 20h12"
          stroke="#f47025"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-label text-lg font-bold tracking-tight ${
          light ? 'text-paper' : 'text-ink-950'
        }`}
      >
        Hack<span className="text-gold-bright">WithAditya</span>
      </span>
    </Link>
  )
}
