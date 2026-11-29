import { useMemo, useState } from 'react'
import { Search, Star } from 'lucide-react'
import { VENUES } from '../../data'
import { useTripStore } from '../../store/useTripStore'
import type { VenueCategory } from '../../types/trip'

const CATEGORIES: { id: 'all' | VenueCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'scheduled-winery', label: 'Scheduled Wineries' },
  { id: 'estate-winery', label: 'Estate Wineries' },
  { id: 'los-olivos-winery', label: 'Los Olivos Rooms' },
  { id: 'breakfast-lunch', label: 'Breakfast / Lunch' },
  { id: 'scheduled-dinner', label: 'Dinners' },
  { id: 'brewery', label: 'Breweries' },
  { id: 'cocktail-bar', label: 'Cocktail Bars' },
]

export function VenueDirectory() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]['id']>('all')
  const [town, setTown] = useState('all')
  const [grape, setGrape] = useState('all')
  const [walkInOnly, setWalkInOnly] = useState(false)
  const [shortlistedOnly, setShortlistedOnly] = useState(false)
  const shortlistIds = useTripStore((s) => s.shortlistIds)
  const setDossierVenueId = useTripStore((s) => s.setDossierVenueId)
  const toggleShortlist = useTripStore((s) => s.toggleShortlist)

  const towns = useMemo(
    () => ['all', ...Array.from(new Set(VENUES.map((v) => v.town))).sort()],
    [],
  )
  const grapes = useMemo(
    () =>
      ['all', ...Array.from(new Set(VENUES.flatMap((v) => v.varietals))).sort()],
    [],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return VENUES.filter((venue) => {
      if (category !== 'all' && venue.category !== category) return false
      if (town !== 'all' && venue.town !== town) return false
      if (grape !== 'all' && !venue.varietals.includes(grape)) return false
      if (walkInOnly && !venue.walkInFriendly) return false
      if (shortlistedOnly && !shortlistIds.includes(venue.id)) return false
      if (!q) return true
      const hay = [
        venue.name,
        venue.town,
        venue.ava,
        venue.groundsAndVibe,
        venue.historyAndFarming,
        ...venue.varietals,
        ...venue.signatureItems.map((i) => i.name),
      ]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [query, category, town, grape, walkInOnly, shortlistedOnly, shortlistIds])

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-berry-600/60" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Grenache, Melville, walkable lunch…"
          className="min-h-11 w-full rounded-xl border border-parchment-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none ring-berry-500 focus:ring-2"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategory(c.id)}
            className={`min-h-11 rounded-xl px-3 text-xs font-semibold sm:text-sm ${
              category === c.id
                ? 'bg-berry-800 text-white'
                : 'border border-parchment-200 bg-white text-berry-800'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <select
          value={town}
          onChange={(e) => setTown(e.target.value)}
          className="min-h-11 rounded-xl border border-parchment-200 bg-white px-3 text-sm"
        >
          {towns.map((t) => (
            <option key={t} value={t}>
              {t === 'all' ? 'All towns / corridors' : t}
            </option>
          ))}
        </select>
        <select
          value={grape}
          onChange={(e) => setGrape(e.target.value)}
          className="min-h-11 rounded-xl border border-parchment-200 bg-white px-3 text-sm"
        >
          {grapes.map((g) => (
            <option key={g} value={g}>
              {g === 'all' ? 'All varietals' : g}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setWalkInOnly((v) => !v)}
          className={`min-h-11 rounded-xl px-3 text-sm font-semibold ${
            walkInOnly ? 'bg-vine-600 text-white' : 'border border-parchment-200 bg-white text-berry-800'
          }`}
        >
          Walk-In Friendly
        </button>
        <button
          type="button"
          onClick={() => setShortlistedOnly((v) => !v)}
          className={`min-h-11 rounded-xl px-3 text-sm font-semibold ${
            shortlistedOnly
              ? 'bg-berry-700 text-white'
              : 'border border-parchment-200 bg-white text-berry-800'
          }`}
        >
          Shortlisted Only
        </button>
      </div>

      <p className="text-sm text-berry-700">
        Showing <span className="font-semibold tabular-nums">{filtered.length}</span> of 31 venues
      </p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((venue) => {
          const starred = shortlistIds.includes(venue.id)
          return (
            <div
              key={venue.id}
              className="rounded-2xl border border-parchment-200 bg-white/80 p-4 transition hover:border-berry-300"
            >
              <div className="flex items-start justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setDossierVenueId(venue.id)}
                  className="min-w-0 flex-1 text-left"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-berry-600">
                    {venue.categoryLabel}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-berry-950">{venue.name}</h3>
                  <p className="mt-1 text-xs text-berry-700">
                    {venue.town}
                    {venue.walkInFriendly ? ' · Walk-in' : ''}
                  </p>
                  <p className="mt-2 text-sm font-medium text-oak-600">{venue.priceLabel}</p>
                </button>
                <button
                  type="button"
                  onClick={() => toggleShortlist(venue.id)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-berry-700 hover:bg-parchment-100"
                  aria-label={starred ? 'Remove from shortlist' : 'Add to shortlist'}
                >
                  <Star className={`h-5 w-5 ${starred ? 'fill-berry-700 text-berry-700' : ''}`} />
                </button>
              </div>
              {venue.varietals.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {venue.varietals.slice(0, 4).map((v) => (
                    <span key={v} className="rounded-full bg-parchment-100 px-2 py-0.5 text-[11px] text-berry-800">
                      {v}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
