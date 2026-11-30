import { useMemo, useState } from 'react'
import { Heart, Search } from 'lucide-react'
import { VENUES } from '../../data'
import { useTripStore } from '../../store/useTripStore'
import type { VenueCategory } from '../../types/trip'
import { editorialImageFallback, getVenueEditorialImage } from '../../utils/venueVisuals'
import { RegionsSubView } from './RegionsSubView'

type ExploreCat = 'all' | 'wineries' | 'lunch' | 'dinners' | 'bars' | 'avas'

const WINERY_CATS: VenueCategory[] = [
  'scheduled-winery',
  'estate-winery',
  'los-olivos-winery',
]

export function ExploreTab() {
  const [cat, setCat] = useState<ExploreCat>('all')
  const [query, setQuery] = useState('')
  const [town, setTown] = useState('all')
  const [grape, setGrape] = useState('all')
  const [walkInOnly, setWalkInOnly] = useState(false)
  const [savedOnly, setSavedOnly] = useState(false)
  const shortlistIds = useTripStore((s) => s.shortlistIds)
  const toggleShortlist = useTripStore((s) => s.toggleShortlist)
  const openVenueSheet = useTripStore((s) => s.openVenueSheet)

  const towns = useMemo(
    () => ['all', ...Array.from(new Set(VENUES.map((v) => v.town))).sort()],
    [],
  )
  const grapes = useMemo(
    () => ['all', ...Array.from(new Set(VENUES.flatMap((v) => v.varietals))).sort()],
    [],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return VENUES.filter((venue) => {
      if (cat === 'wineries' && !WINERY_CATS.includes(venue.category)) return false
      if (cat === 'lunch' && venue.category !== 'breakfast-lunch') return false
      if (cat === 'dinners' && venue.category !== 'scheduled-dinner') return false
      if (cat === 'bars' && !['brewery', 'cocktail-bar'].includes(venue.category)) return false
      if (town !== 'all' && venue.town !== town) return false
      if (grape !== 'all' && !venue.varietals.includes(grape)) return false
      if (walkInOnly && !venue.walkInFriendly) return false
      if (savedOnly && !shortlistIds.includes(venue.id)) return false
      if (!q) return true
      const hay = [venue.name, venue.town, venue.ava, venue.groundsAndVibe, ...venue.varietals]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [cat, query, town, grape, walkInOnly, savedOnly, shortlistIds])

  const pills: { id: ExploreCat; label: string }[] = [
    { id: 'all', label: 'All Places (31)' },
    { id: 'wineries', label: 'Wineries (17)' },
    { id: 'lunch', label: 'Bakery & Lunch (4)' },
    { id: 'dinners', label: 'Dinners (3)' },
    { id: 'bars', label: 'Breweries & Bars (7)' },
    { id: 'avas', label: 'Wine Regions (6 AVAs)' },
  ]

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-obsidian-900 sm:text-4xl">
          Explore
        </h2>
        <p className="mt-1 text-sm text-stone-600">31 curated stops across the valley.</p>
      </div>

      <div className="no-scrollbar -mx-3.5 flex gap-2 overflow-x-auto px-3.5 sm:mx-0 sm:px-0">
        {pills.map((pill) => (
          <button
            key={pill.id}
            type="button"
            onClick={() => setCat(pill.id)}
            className={`min-h-[38px] shrink-0 rounded-full px-3.5 text-xs font-semibold ${
              cat === pill.id
                ? 'bg-obsidian-900 text-white'
                : 'border border-pinot-200 bg-pinot-50 text-pinot-800'
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      {cat === 'avas' ? (
        <RegionsSubView />
      ) : (
        <>
          <div className="surface-card space-y-3 p-3.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search winery, Pinot, pizza, patio..."
                className="min-h-[42px] w-full rounded-full border border-stone-200 bg-white py-2 pl-9 pr-3 text-sm outline-none ring-pinot-600 focus:ring-2"
              />
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              <select
                value={town}
                onChange={(e) => setTown(e.target.value)}
                className="min-h-[42px] rounded-full border border-stone-200 bg-white px-3 text-xs font-medium"
              >
                {towns.map((t) => (
                  <option key={t} value={t}>
                    {t === 'all' ? 'All towns' : t}
                  </option>
                ))}
              </select>
              <select
                value={grape}
                onChange={(e) => setGrape(e.target.value)}
                className="min-h-[42px] rounded-full border border-stone-200 bg-white px-3 text-xs font-medium"
              >
                {grapes.map((g) => (
                  <option key={g} value={g}>
                    {g === 'all' ? 'All grapes' : g}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setWalkInOnly((v) => !v)}
                className={`min-h-[42px] rounded-full px-3 text-xs font-semibold ${
                  walkInOnly ? 'bg-obsidian-900 text-white' : 'border border-stone-200 bg-white'
                }`}
              >
                Walk-In OK
              </button>
              <button
                type="button"
                onClick={() => setSavedOnly((v) => !v)}
                className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-3 text-xs font-semibold ${
                  savedOnly
                    ? 'bg-pinot-50 text-pinot-800 ring-1 ring-pinot-200'
                    : 'border border-stone-200 bg-white'
                }`}
              >
                <Heart className="h-3.5 w-3.5 text-pinot-600" />
                Saved ♥
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((venue) => {
              const saved = shortlistIds.includes(venue.id)
              const photo = getVenueEditorialImage(venue)
              const badge = venue.scheduledDay !== 'Flexible'
                ? 'Booked'
                : venue.walkInFriendly
                  ? 'Walk-In OK'
                  : 'Res Needed'
              return (
                <article
                  key={venue.id}
                  className="surface-card surface-card-interactive group overflow-hidden"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={photo}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={editorialImageFallback}
                    />
                    <div className="card-photo-scrim absolute inset-0" />
                    <span className="glass-pill-light absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                      {badge}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleShortlist(venue.id)}
                      className="glass-pill-light absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full"
                      aria-label={saved ? 'Unsave' : 'Save'}
                    >
                      <Heart className={`h-4 w-4 ${saved ? 'fill-white' : ''}`} />
                    </button>
                    <p className="absolute bottom-3 left-3 text-xs font-semibold text-white">
                      {venue.town}
                    </p>
                  </div>
                  <div className="p-4">
                    <button
                      type="button"
                      onClick={() => openVenueSheet(venue.id)}
                      className="w-full text-left"
                    >
                      <h3 className="font-display text-2xl font-bold tracking-tight text-obsidian-900">
                        {venue.name}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-sm text-stone-600">
                        {venue.groundsAndVibe}
                      </p>
                    </button>
                    {venue.varietals.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {venue.varietals.slice(0, 3).map((v) => (
                          <span
                            key={v}
                            className="rounded-full bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-700"
                          >
                            {v}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-stone-700">{venue.priceLabel}</p>
                      <button
                        type="button"
                        onClick={() => openVenueSheet(venue.id)}
                        className="text-xs font-semibold text-pinot-800"
                      >
                        Explore →
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
