import { useRef } from 'react'
import { Apple, ExternalLink, Heart, Navigation, Wine, X } from 'lucide-react'
import { getVenueById } from '../../data'
import { useTripStore } from '../../store/useTripStore'
import type { VenueSheetTab } from '../../types/trip'
import { appleMapsDirectionsUrl, googleMapsDirectionsUrl } from '../../utils/maps'
import { editorialImageFallback, getVenueEditorialImage } from '../../utils/venueVisuals'

const SHEET_TABS: { id: VenueSheetTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'menu', label: 'Wines & Menu' },
  { id: 'club', label: 'Wine Club' },
  { id: 'story', label: 'Story' },
]

export function VenueSheet() {
  const venueId = useTripStore((s) => s.activeSheetVenueId)
  const activeSheetTab = useTripStore((s) => s.activeSheetTab)
  const setActiveSheetTab = useTripStore((s) => s.setActiveSheetTab)
  const closeVenueSheet = useTripStore((s) => s.closeVenueSheet)
  const shortlistIds = useTripStore((s) => s.shortlistIds)
  const toggleShortlist = useTripStore((s) => s.toggleShortlist)
  const openQuickLog = useTripStore((s) => s.openQuickLog)
  const setNotesSegment = useTripStore((s) => s.setNotesSegment)
  const setActiveTab = useTripStore((s) => s.setActiveTab)
  const scrollRef = useRef<HTMLDivElement>(null)
  const touchStartY = useRef<number | null>(null)

  if (!venueId) return null
  const venue = getVenueById(venueId)
  if (!venue) return null
  const saved = shortlistIds.includes(venue.id)
  const photo = getVenueEditorialImage(venue)

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end bg-obsidian-900/45 sm:items-stretch">
      <button type="button" className="absolute inset-0" aria-label="Close" onClick={closeVenueSheet} />
      <div
        className="relative flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-[30px] border border-stone-900/10 bg-[#FAF7F2] shadow-2xl sm:max-h-none sm:h-full sm:max-w-xl sm:rounded-none sm:border-l"
        onTouchStart={(e) => {
          touchStartY.current = e.touches[0]?.clientY ?? null
        }}
        onTouchEnd={(e) => {
          const start = touchStartY.current
          touchStartY.current = null
          if (start == null) return
          const end = e.changedTouches[0]?.clientY ?? start
          if (end - start > 80 && (scrollRef.current?.scrollTop ?? 0) <= 0) closeVenueSheet()
        }}
      >
        <div className="relative h-44 shrink-0 overflow-hidden sm:h-48">
          <img
            src={photo}
            alt=""
            className="h-full w-full object-cover"
            onError={editorialImageFallback}
          />
          <div className="hero-scrim absolute inset-0" />
          <div className="absolute left-1/2 top-2.5 h-1.5 w-10 -translate-x-1/2 rounded-full bg-white/45 sm:hidden" />
          <button
            type="button"
            onClick={closeVenueSheet}
            className="glass-pill-light absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <div className="mb-2 flex flex-wrap gap-2">
              <span className="glass-pill-light rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                {venue.categoryLabel}
              </span>
              <span className="glass-pill-light rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                {venue.ava}
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              {venue.name}
            </h2>
            <p className="mt-1 text-xs font-medium text-white/80">
              {venue.town} · {venue.priceLabel}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 px-4 py-3">
          <a
            href={googleMapsDirectionsUrl(venue.address)}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-2xl bg-white px-1 text-[11px] font-semibold text-obsidian-900 shadow-sm"
          >
            <Navigation className="h-4 w-4 text-pinot-800" />
            Directions
          </a>
          <a
            href={appleMapsDirectionsUrl(venue.address)}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-2xl bg-white px-1 text-[11px] font-semibold text-obsidian-900 shadow-sm"
          >
            <Apple className="h-4 w-4 text-pinot-800" />
            Apple Maps
          </a>
          <button
            type="button"
            onClick={() => toggleShortlist(venue.id)}
            className={`flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[11px] font-semibold shadow-sm ${
              saved ? 'bg-pinot-50 text-pinot-800' : 'bg-white text-obsidian-900'
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-pinot-700 text-pinot-700' : 'text-pinot-800'}`} />
            Save
          </button>
          <button
            type="button"
            onClick={() => openQuickLog({ venueId: venue.id })}
            className="btn-pinot-luxe flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[11px] font-semibold"
          >
            <Wine className="h-4 w-4" />
            Log Pour
          </button>
        </div>

        <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pb-2">
          {SHEET_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSheetTab(tab.id)}
              className={`min-h-9 shrink-0 rounded-full px-3 text-[11px] font-semibold sm:text-xs ${
                activeSheetTab === tab.id
                  ? 'bg-obsidian-900 text-white'
                  : 'bg-white text-stone-600 shadow-sm'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div ref={scrollRef} className="safe-bottom-sheet flex-1 overflow-y-auto px-4 py-3">
          {activeSheetTab === 'overview' && (
            <div className="space-y-4 text-sm leading-relaxed text-stone-700">
              <Info label="Hours" value={venue.hours} />
              <Info label="Address" value={venue.address} />
              <Info label="Reservations" value={venue.reservationPolicy} />
              <Info label="Fee waiver" value={venue.waiverRule} />
              <div className="rounded-2xl bg-pinot-50 px-3.5 py-3 text-pinot-950">
                <p className="text-[11px] font-bold uppercase tracking-wider">Insider tip</p>
                <p className="mt-1">{venue.proTips}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {venue.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 text-xs font-semibold"
                  >
                    {link.label}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {activeSheetTab === 'menu' && (
            <div className="space-y-2">
              {venue.varietals.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {venue.varietals.map((v) => (
                    <span
                      key={v}
                      className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-stone-700 shadow-sm"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              )}
              {venue.signatureItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-stone-900/8 bg-white/90 p-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-obsidian-900">{item.name}</p>
                    <p className="mt-0.5 text-xs text-stone-500">{item.note}</p>
                    {item.price > 0 && (
                      <p className="mt-1 text-xs font-bold tabular-nums text-pinot-800">${item.price}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openQuickLog({ venueId: venue.id, itemName: item.name, price: item.price })
                    }
                    className="btn-pinot-luxe inline-flex min-h-10 shrink-0 items-center rounded-full px-3 text-xs font-semibold"
                  >
                    + Log
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeSheetTab === 'club' && (
            <div className="space-y-3">
              {!venue.wineClub && <p className="text-sm text-stone-500">No wine club for this spot.</p>}
              {venue.wineClub && (
                <>
                  <p className="text-sm text-stone-600">{venue.wineClub.summary}</p>
                  {venue.wineClub.tiers.map((tier) => (
                    <div key={tier.name} className="rounded-2xl border border-stone-900/8 bg-white/90 p-3.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="font-semibold text-obsidian-900">{tier.name}</p>
                        <p className="text-sm font-medium tabular-nums text-pinot-800">{tier.cost}</p>
                      </div>
                      <p className="mt-1 text-xs text-stone-600">
                        {tier.bottles} · {tier.discountPct}% off · {tier.compTastings}
                      </p>
                      <p className="mt-1 text-xs text-stone-500">{tier.perks}</p>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      closeVenueSheet()
                      setActiveTab('notes')
                      setNotesSegment('clubs')
                    }}
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-pinot-800"
                  >
                    ROI Check →
                  </button>
                  <a
                    href={venue.wineClub.clubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-obsidian-900"
                  >
                    Official signup
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </>
              )}
            </div>
          )}

          {activeSheetTab === 'story' && (
            <div className="space-y-4 text-sm leading-relaxed text-stone-700">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">Team</p>
                <p className="mt-1 font-medium text-obsidian-900">{venue.foundersAndTeam}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">Grounds</p>
                <p className="mt-1">{venue.groundsAndVibe}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                  History & farming
                </p>
                <p className="mt-1">{venue.historyAndFarming}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">{label}</p>
      <p className="mt-1 text-obsidian-900">{value}</p>
    </div>
  )
}
