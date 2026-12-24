import { useState, useMemo, useEffect } from 'react'
import { Search, X, ArrowRight } from 'lucide-react'
import { supabase } from '../lib/supabase'

const CATEGORIES = ['All', 'Programs', 'Leadership', 'Offices', 'Accreditations', 'Events', 'Facilities']

export function SearchOverlay({
  isOpen,
  onClose,
  data,
  onNavigate,
  onSelectProgram,
}) {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('All')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const pool = []

    ;(data.programs || []).forEach((p) => {
      pool.push({
        id: `prog-${p.id}`,
        category: 'Programs',
        title: p.title,
        subtitle: `${p.level} · ${p.discipline} · ${p.duration}`,
        action: () => {
          onNavigate('programs', p.level === 'Executive' ? 'Executive' : p.level)
          onSelectProgram?.(p)
        },
      })
    })
    ;(data.leadership || []).forEach((l) => {
      pool.push({
        id: `lead-${l.id}`,
        category: 'Leadership',
        title: l.full_name,
        subtitle: `${l.designation} · ${l.department || ''}`,
        action: () => onNavigate('about', 'leadership'),
      })
    })
    ;(data.offices || []).forEach((o) => {
      pool.push({
        id: `off-${o.id}`,
        category: 'Offices',
        title: o.office_name,
        subtitle: `${o.head_name} · ${o.location}`,
        action: () => onNavigate('about', 'offices'),
      })
    })
    ;(data.accreditations || []).forEach((a) => {
      pool.push({
        id: `acc-${a.id}`,
        category: 'Accreditations',
        title: `${a.title} — ${a.grade_or_rank}`,
        subtitle: a.authority,
        action: () => onNavigate('about', 'accreditations'),
      })
    })
    ;(data.events || []).forEach((ev) => {
      pool.push({
        id: `ev-${ev.id}`,
        category: 'Events',
        title: ev.title,
        subtitle: `${ev.category} · ${ev.event_date}`,
        action: () => onNavigate('about', 'overview'),
      })
    })
    ;(data.facilities || []).forEach((f) => {
      pool.push({
        id: `fac-${f.id}`,
        category: 'Facilities',
        title: f.name,
        subtitle: `${f.category} · ${f.capacity}`,
        action: () => onNavigate('facilities', 'campus'),
      })
    })

    return pool.filter((item) => {
      const catOk = cat === 'All' || item.category === cat
      if (!catOk) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      )
    })
  }, [query, cat, data, onNavigate, onSelectProgram])

  useEffect(() => {
    if (!isOpen) return
    const q = query.trim()
    if (q.length < 3) return
    const timer = setTimeout(() => {
      supabase.from('search_logs').insert({
        query: q,
        results_count: results.length,
        category_filter: cat,
      }).then(() => {})
    }, 650)
    return () => clearTimeout(timer)
  }, [query, cat, results.length, isOpen])

  if (!isOpen) return null

  return (
    <div className="search-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Search site">
      <div className="search-panel" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-row">
          <Search size={20} className="search-lead-icon" />
          <input
            type="search"
            autoFocus
            placeholder="Search programs, leadership, NAAC, labs, offices, events…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close search">
            <X size={20} />
          </button>
        </div>

        <div className="search-cats">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`cat-chip ${cat === c ? 'is-active' : ''}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="search-results">
          {results.slice(0, 14).map((r) => (
            <button
              key={r.id}
              type="button"
              className="search-result-item"
              onClick={() => {
                r.action()
                onClose()
              }}
            >
              <div>
                <span className="res-cat">{r.category}</span>
                <strong>{r.title}</strong>
                <small>{r.subtitle}</small>
              </div>
              <ArrowRight size={16} />
            </button>
          ))}
          {!results.length && (
            <div className="search-empty">No matches found for “{query}”.</div>
          )}
        </div>
      </div>
    </div>
  )
}
