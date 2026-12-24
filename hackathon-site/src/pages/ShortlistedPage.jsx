import { useState, useEffect, useMemo } from 'react'
import { Search, Loader2, ChevronLeft, ChevronRight } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { EVENT } from '../data/siteData'

const PAGE_SIZE = 20

export function ShortlistedPage() {
  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  useEffect(() => {
    const id = setTimeout(() => {
      setQuery(searchInput.trim().toLowerCase())
      setPage(1)
    }, 250)
    return () => clearTimeout(id)
  }, [searchInput])

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      try {
        const { data, error: err } = await supabase
          .from('codeforge_shortlisted_teams')
          .select('team_code, team_name, institution, state, sort_order')
          .order('sort_order', { ascending: true })
          .order('team_name', { ascending: true })
        if (err) throw err
        if (active) {
          setTeams(data || [])
          setError('')
        }
      } catch (err) {
        if (active) setError(err.message || 'Could not load shortlisted teams.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [])

  const filtered = useMemo(() => {
    if (!query) return teams
    return teams.filter(
      (t) =>
        (t.team_code || '').toLowerCase().includes(query) ||
        (t.team_name || '').toLowerCase().includes(query) ||
        (t.institution || '').toLowerCase().includes(query) ||
        (t.state || '').toLowerCase().includes(query)
    )
  }, [teams, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const startIdx = (safePage - 1) * PAGE_SIZE
  const pageTeams = filtered.slice(startIdx, startIdx + PAGE_SIZE)
  const endIdx = Math.min(filtered.length, startIdx + pageTeams.length)

  function goPage(next) {
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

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
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:py-20">
          <div className="font-label text-base font-bold uppercase tracking-[0.2em] text-gold-bright">
            Level 2
          </div>
          <h1 className="mt-4 font-display text-5xl leading-[1.02] sm:text-7xl">
            Shortlisted
            <span className="block text-gold-bright">teams.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
            Teams confirmed for Level 2 of {EVENT.name} {EVENT.year} (registration fee paid). Search
            by team ID, team name, college or state.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm text-ink-950/70">
            {!loading ? (
              <>
                <b className="font-mono text-lg text-ink-950">{teams.length}</b> teams confirmed
              </>
            ) : (
              '\u00A0'
            )}
          </div>
          <label className="relative w-full sm:w-80">
            <span className="sr-only">Search shortlisted teams</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-950/40" />
            <input
              className="input-field w-full !pl-9"
              placeholder="Team ID, name, college or state"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </label>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-ink-950 text-white">
                <tr>
                  <th className="w-14 px-4 py-3 font-label text-xs font-bold uppercase tracking-[0.15em]">
                    #
                  </th>
                  <th className="px-4 py-3 font-label text-xs font-bold uppercase tracking-[0.15em]">
                    Team ID
                  </th>
                  <th className="px-4 py-3 font-label text-xs font-bold uppercase tracking-[0.15em]">
                    Team name
                  </th>
                  <th className="px-4 py-3 font-label text-xs font-bold uppercase tracking-[0.15em]">
                    College
                  </th>
                  <th className="px-4 py-3 font-label text-xs font-bold uppercase tracking-[0.15em]">
                    State
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {!loading &&
                  !error &&
                  pageTeams.map((team, idx) => (
                    <tr key={team.team_code} className="hover:bg-gold-bright/5">
                      <td className="px-4 py-3 font-mono text-ink-950/50">{startIdx + idx + 1}</td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold text-ink-950">
                        {team.team_code}
                      </td>
                      <td className="px-4 py-3 font-semibold text-ink-950">{team.team_name}</td>
                      <td className="px-4 py-3 text-ink-950/80">{team.institution}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-ink-950/80">
                        {team.state || '—'}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          {loading && (
            <div className="flex items-center justify-center gap-2 py-16 text-sm text-ink-950/60">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading shortlisted teams…
            </div>
          )}

          {error && !loading && (
            <div className="py-12 text-center text-sm text-red">{error}</div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="py-12 text-center text-sm text-ink-950/60">
              {query
                ? `No team matches “${searchInput.trim()}”.`
                : 'No teams have been confirmed yet.'}
            </div>
          )}
        </div>

        {!loading && !error && filtered.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-950/70">
            <div>
              Showing <b className="text-ink-950">{startIdx + 1}–{endIdx}</b> of{' '}
              <b className="text-ink-950">{filtered.length}</b>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goPage(safePage - 1)}
                disabled={safePage <= 1}
                className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-2 font-semibold text-ink-950 transition hover:border-gold-bright disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>
              <span className="px-2 font-mono">
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                onClick={() => goPage(safePage + 1)}
                disabled={safePage >= totalPages}
                className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-2 font-semibold text-ink-950 transition hover:border-gold-bright disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  )
}
