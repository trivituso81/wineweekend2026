import { useState } from 'react'
import { Apple, ChevronDown, Copy, Navigation, Wine } from 'lucide-react'
import { getVenueById, LIVE_MOMENTS } from '../../data'
import { useTripStore } from '../../store/useTripStore'
import {
  appleMapsDirectionsUrl,
  copyTextWithFallback,
  googleMapsDirectionsUrl,
} from '../../utils/maps'

export function LiveGuideBar() {
  const liveMomentKey = useTripStore((s) => s.liveMomentKey)
  const setLiveMomentKey = useTripStore((s) => s.setLiveMomentKey)
  const openVenueSheet = useTripStore((s) => s.openVenueSheet)
  const openQuickLog = useTripStore((s) => s.openQuickLog)
  const showToast = useTripStore((s) => s.showToast)
  const [expanded, setExpanded] = useState(false)

  const moment = LIVE_MOMENTS.find((m) => m.key === liveMomentKey) ?? LIVE_MOMENTS[0]
  const venue = getVenueById(moment.venueId)

  return (
    <section className="rounded-[22px] bg-gradient-to-r from-[#181114] via-[#2B131D] to-[#181114] text-white shadow-lg">
      <div className="p-3.5 sm:p-4">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-pinot-200">Up Next</p>
        </div>
        <h3 className="mt-2 font-display text-2xl font-semibold leading-snug sm:text-[28px]">
          {moment.headline}
        </h3>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {venue && (
            <a
              href={googleMapsDirectionsUrl(venue.address)}
              target="_blank"
              rel="noreferrer"
              className="glass-pill-light inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full px-3 text-xs font-semibold"
            >
              <Navigation className="h-3.5 w-3.5" />
              Directions
            </a>
          )}
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="btn-pinot-luxe inline-flex min-h-[38px] items-center justify-center gap-1 rounded-full px-3 text-xs font-semibold"
          >
            Arrival Checklist
            <ChevronDown className={`h-3.5 w-3.5 transition ${expanded ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {expanded && (
          <div className="mt-4 space-y-3 border-t border-white/10 pt-3">
            <select
              value={moment.key}
              onChange={(e) => setLiveMomentKey(e.target.value)}
              className="min-h-[42px] w-full rounded-2xl border-0 bg-white/10 px-3 text-xs font-medium text-white outline-none"
            >
              {LIVE_MOMENTS.map((m) => (
                <option key={m.key} value={m.key} className="text-obsidian-900">
                  {m.headline}
                </option>
              ))}
            </select>
            {venue && <p className="text-xs text-white/70">{venue.hours}</p>}
            <p className="text-xs font-semibold text-pinot-200">Up next: {moment.nextLabel}</p>
            <ul className="space-y-1.5 text-xs text-white/85">
              {moment.checklist.slice(0, 3).map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pinot-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {venue && (
                <>
                  <a
                    href={appleMapsDirectionsUrl(venue.address)}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-pill-light inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-3 text-xs font-semibold"
                  >
                    <Apple className="h-3.5 w-3.5" />
                    Apple Maps
                  </a>
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await copyTextWithFallback(venue.address)
                      showToast(ok ? 'Address copied' : 'Copy failed')
                    }}
                    className="glass-pill-light inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-3 text-xs font-semibold"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy Address
                  </button>
                  <button
                    type="button"
                    onClick={() => openVenueSheet(venue.id)}
                    className="glass-pill-light inline-flex min-h-[42px] items-center justify-center rounded-full px-3 text-xs font-semibold"
                  >
                    Place Details &amp; Wines
                  </button>
                  <button
                    type="button"
                    onClick={() => openQuickLog({ venueId: venue.id })}
                    className="btn-pinot-luxe inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-3 text-xs font-semibold"
                  >
                    <Wine className="h-3.5 w-3.5" />
                    Log Pour Here
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
