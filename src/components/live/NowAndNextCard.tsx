import { Apple, Copy, MapPinned, Navigation, ScrollText, Wine } from 'lucide-react'
import { getVenueById, LIVE_MOMENTS } from '../../data'
import { useTripStore } from '../../store/useTripStore'
import {
  appleMapsDirectionsUrl,
  copyTextWithFallback,
  googleMapsDirectionsUrl,
} from '../../utils/maps'

interface NowAndNextCardProps {
  onOpenCheatSheet: () => void
  onScrollToLogger: () => void
}

export function NowAndNextCard({ onOpenCheatSheet, onScrollToLogger }: NowAndNextCardProps) {
  const liveMomentKey = useTripStore((s) => s.liveMomentKey)
  const setLiveMomentKey = useTripStore((s) => s.setLiveMomentKey)
  const setDossierVenueId = useTripStore((s) => s.setDossierVenueId)
  const showToast = useTripStore((s) => s.showToast)

  const moment = LIVE_MOMENTS.find((m) => m.key === liveMomentKey) ?? LIVE_MOMENTS[0]
  const venue = getVenueById(moment.venueId)

  const copyAddress = async () => {
    if (!venue) return
    const ok = await copyTextWithFallback(venue.address)
    showToast(ok ? 'Address copied' : 'Could not copy address')
  }

  return (
    <section className="overflow-hidden rounded-2xl berry-gradient text-white shadow-lg">
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-white/70">Now &amp; Next</p>
            <h3 className="mt-1 font-serif text-2xl font-semibold leading-tight">{moment.headline}</h3>
          </div>
          <label className="block text-xs font-medium text-white/80">
            Jump to moment
            <select
              value={moment.key}
              onChange={(e) => setLiveMomentKey(e.target.value)}
              className="mt-1 min-h-11 w-full min-w-[12rem] rounded-xl border-0 bg-white/15 px-3 text-sm text-white outline-none backdrop-blur"
            >
              {LIVE_MOMENTS.map((m) => (
                <option key={m.key} value={m.key} className="text-berry-950">
                  {m.headline}
                </option>
              ))}
            </select>
          </label>
        </div>

        {venue && (
          <div className="mt-4 rounded-xl bg-white/10 p-4 backdrop-blur-sm">
            <p className="font-semibold">{venue.name}</p>
            <p className="mt-1 text-sm text-white/85">{venue.address}</p>
            <p className="mt-1 text-sm text-white/75">{venue.hours}</p>
          </div>
        )}

        <ul className="mt-4 space-y-2 text-sm text-white/90">
          {moment.checklist.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-oak-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-sm font-medium text-oak-500">Up next: {moment.nextLabel}</p>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {venue && (
            <>
              <a
                href={googleMapsDirectionsUrl(venue.address)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-white/15 px-2 text-xs font-semibold"
              >
                <Navigation className="h-4 w-4" />
                Google Maps
              </a>
              <a
                href={appleMapsDirectionsUrl(venue.address)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-white/15 px-2 text-xs font-semibold"
              >
                <Apple className="h-4 w-4" />
                Apple Maps
              </a>
              <button
                type="button"
                onClick={copyAddress}
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-white/15 px-2 text-xs font-semibold"
              >
                <Copy className="h-4 w-4" />
                Copy Address
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => {
              if (venue) {
                setDossierVenueId(venue.id)
                onOpenCheatSheet()
              }
            }}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-white/15 px-2 text-xs font-semibold"
          >
            <ScrollText className="h-4 w-4" />
            Full Cheat Sheet
          </button>
        </div>

        <button
          type="button"
          onClick={onScrollToLogger}
          className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-berry-900"
        >
          <Wine className="h-4 w-4" />
          Log a Pour Here
          <MapPinned className="h-4 w-4 opacity-50" />
        </button>
      </div>
    </section>
  )
}
