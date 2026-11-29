import { useRef } from 'react'
import {
  Apple,
  ExternalLink,
  Heart,
  Navigation,
  Wine,
  X,
} from 'lucide-react'
import { getVenueById } from '../../data'
import { useTripStore } from '../../store/useTripStore'
import type { VenueSheetTab } from '../../types/trip'
import {
  appleMapsDirectionsUrl,
  googleMapsDirectionsUrl,
} from '../../utils/maps'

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
  const scrollRef = useRef<HTMLDivElement>(null)
  const touchStartY = useRef<number | null>(null)

  if (!venueId) return null
  const venue = getVenueById(venueId)
  if (!venue) return null

  const saved = shortlistIds.includes(venue.id)

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0]?.clientY ?? null
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartY.current
    touchStartY.current = null
    if (start == null) return
    const end = e.changedTouches[0]?.clientY ?? start
    const delta = end - start
    if (delta > 80 && (scrollRef.current?.scrollTop ?? 0) <= 0) {
      closeVenueSheet()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end bg-slate-950/40 sm:items-stretch">
      <button type="button" className="absolute inset-0" aria-label="Close" onClick={closeVenueSheet} />
      <div
        className="relative flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:max-h-none sm:max-w-xl sm:rounded-none sm:border-l"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="mx-auto mt-2 h-1.5 w-10 shrink-0 rounded-full bg-slate-300 sm:hidden" />

        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 pb-3 pt-2 sm:px-5 sm:pt-5">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-pinot-800">
              {venue.categoryLabel}
            </p>
            <h2 className="mt-0.5 text-xl font-bold tracking-tight text-slate-900">{venue.name}</h2>
            <p className="mt-1 text-xs text-slate-500">{venue.town} · {venue.priceLabel}</p>
          </div>
          <button
            type="button"
            onClick={closeVenueSheet}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-50"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 px-4 py-3 sm:px-5">
          <a
            href={googleMapsDirectionsUrl(venue.address)}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-xl bg-slate-50 px-1 text-[11px] font-semibold text-slate-800 sm:flex-row sm:gap-1.5 sm:text-xs"
          >
            <Navigation className="h-4 w-4 text-pinot-800" />
            Directions
          </a>
          <a
            href={appleMapsDirectionsUrl(venue.address)}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-xl bg-slate-50 px-1 text-[11px] font-semibold text-slate-800 sm:flex-row sm:gap-1.5 sm:text-xs"
          >
            <Apple className="h-4 w-4 text-pinot-800" />
            Apple Maps
          </a>
          <button
            type="button"
            onClick={() => toggleShortlist(venue.id)}
            className={`flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-xl px-1 text-[11px] font-semibold sm:flex-row sm:gap-1.5 sm:text-xs ${
              saved ? 'bg-pinot-50 text-pinot-800' : 'bg-slate-50 text-slate-800'
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-pinot-700 text-pinot-700' : 'text-pinot-800'}`} />
            Save
          </button>
          <button
            type="button"
            onClick={() => openQuickLog({ venueId: venue.id })}
            className="flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-xl bg-pinot-800 px-1 text-[11px] font-semibold text-white sm:flex-row sm:gap-1.5 sm:text-xs"
          >
            <Wine className="h-4 w-4" />
            Log Pour
          </button>
        </div>

        <div className="flex gap-1 overflow-x-auto border-b border-slate-100 px-3 no-scrollbar sm:px-5">
          {SHEET_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSheetTab(tab.id)}
              className={`min-h-10 shrink-0 whitespace-nowrap border-b-2 px-3 text-[11px] font-semibold sm:text-xs ${
                activeSheetTab === tab.id
                  ? 'border-pinot-800 text-pinot-800'
                  : 'border-transparent text-slate-500'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div ref={scrollRef} className="safe-bottom-sheet custom-scrollbar flex-1 overflow-y-auto px-4 py-4 sm:px-5">
          {activeSheetTab === 'overview' && (
            <div className="space-y-4 text-sm leading-relaxed text-slate-700">
              <Info label="Hours" value={venue.hours} />
              <Info label="Address" value={venue.address} />
              <Info label="Reservations" value={venue.reservationPolicy} />
              <Info label="Fee waiver" value={venue.waiverRule} />
              <Info label="Range" value={venue.bottleRange} />
              <div className="rounded-xl bg-pinot-50 px-3 py-3 text-pinot-900">
                <p className="text-[11px] font-bold uppercase tracking-wider">Insider tip</p>
                <p className="mt-1 text-sm">{venue.proTips}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {venue.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-700"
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
                    <span key={v} className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                      {v}
                    </span>
                  ))}
                </div>
              )}
              {venue.signatureItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{item.note}</p>
                    {item.price > 0 && (
                      <p className="mt-1 text-xs font-bold tabular-nums text-pinot-800">${item.price}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openQuickLog({
                        venueId: venue.id,
                        itemName: item.name,
                        price: item.price,
                      })
                    }
                    className="inline-flex min-h-10 shrink-0 items-center rounded-full bg-pinot-800 px-3 text-xs font-semibold text-white"
                  >
                    + Log
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeSheetTab === 'club' && (
            <div className="space-y-3">
              {!venue.wineClub && (
                <p className="text-sm text-slate-500">No wine club for this spot.</p>
              )}
              {venue.wineClub && (
                <>
                  <p className="text-sm text-slate-600">{venue.wineClub.summary}</p>
                  {venue.wineClub.tiers.map((tier) => (
                    <div key={tier.name} className="rounded-xl border border-slate-200 p-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="font-semibold text-slate-900">{tier.name}</p>
                        <p className="text-sm font-medium tabular-nums text-pinot-800">{tier.cost}</p>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">
                        {tier.bottles} · {tier.discountPct}% off · {tier.compTastings}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{tier.perks}</p>
                    </div>
                  ))}
                  <a
                    href={venue.wineClub.clubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-pinot-800"
                  >
                    Official club signup
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </>
              )}
            </div>
          )}

          {activeSheetTab === 'story' && (
            <div className="space-y-4 text-sm leading-relaxed text-slate-700">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Team</p>
                <p className="mt-1 font-medium text-slate-900">{venue.foundersAndTeam}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Grounds</p>
                <p className="mt-1">{venue.groundsAndVibe}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">History & farming</p>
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
      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</p>
      <p className="mt-1 text-slate-800">{value}</p>
    </div>
  )
}
