import { useMemo, useState } from 'react'
import { ChevronDown, Navigation } from 'lucide-react'
import { VENUES } from '../../data'
import { useActiveParticipant, useTripStore } from '../../store/useTripStore'
import { isSundayPmVenue } from '../../utils/calculations'
import { googleMapsDirectionsUrl } from '../../utils/maps'
import { LiveGuideBar } from './LiveGuideBar'

const DAYS = ['Fri 11/27', 'Sat 11/28', 'Sun 11/29', 'All 3 Days'] as const

export function ScheduleTab() {
  const scheduleDay = useTripStore((s) => s.scheduleDay)
  const setScheduleDay = useTripStore((s) => s.setScheduleDay)
  const setActiveTab = useTripStore((s) => s.setActiveTab)
  const openVenueSheet = useTripStore((s) => s.openVenueSheet)
  const participant = useActiveParticipant()
  const [tipsOpen, setTipsOpen] = useState(false)

  const stops = useMemo(() => {
    const scheduled = VENUES.filter((v) => v.scheduledDay !== 'Flexible').sort(
      (a, b) => a.slotOrder - b.slotOrder,
    )
    if (scheduleDay === 'All 3 Days') return scheduled
    return scheduled.filter((v) => v.scheduledDay === scheduleDay)
  }, [scheduleDay])

  return (
    <div className="space-y-4">
      <LiveGuideBar />

      <section className="surface-card p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">Weekend Itinerary</h2>
            <p className="mt-0.5 text-xs text-slate-500">Booked stops for Nov 27–29, 2026</p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('explore')}
            className="inline-flex min-h-[38px] items-center rounded-full bg-pinot-50 px-3.5 text-xs font-semibold text-pinot-800"
          >
            Browse 23 Bonus Spots
          </button>
        </div>

        <button
          type="button"
          onClick={() => setTipsOpen((v) => !v)}
          className="mt-3 inline-flex min-h-10 w-full items-center justify-between rounded-xl bg-slate-50 px-3 text-left text-xs font-semibold text-slate-700"
        >
          Weekend House Tips (3)
          <ChevronDown className={`h-4 w-4 transition ${tipsOpen ? 'rotate-180' : ''}`} />
        </button>
        {tipsOpen && (
          <ul className="mt-2 space-y-2 rounded-xl bg-slate-50 px-3 py-3 text-xs leading-relaxed text-slate-600">
            <li>Friday: pastry box at Bob&apos;s; Plenty on Bell is Friday-only supper.</li>
            <li>Saturday: confirm Horizon&apos;s 11 AM early unlock; lunch is walkable on Grand Ave.</li>
            <li>Sunday: Claire &amp; Zach leave after Grassini — Brave &amp; Maiden / La Tequila optional.</li>
          </ul>
        )}

        <div className="mt-4 grid w-full grid-cols-4 gap-1 sm:inline-flex sm:w-auto sm:gap-1.5">
          {DAYS.map((day) => {
            const active = scheduleDay === day
            const short =
              day === 'Fri 11/27'
                ? 'Fri'
                : day === 'Sat 11/28'
                  ? 'Sat'
                  : day === 'Sun 11/29'
                    ? 'Sun'
                    : 'All'
            return (
              <button
                key={day}
                type="button"
                onClick={() => setScheduleDay(day)}
                className={`min-h-[40px] rounded-xl px-1 text-[11px] font-semibold sm:px-3 sm:text-xs ${
                  active ? 'bg-pinot-800 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                <span className="sm:hidden">{short}</span>
                <span className="hidden sm:inline">{day}</span>
              </button>
            )
          })}
        </div>
      </section>

      <div className="space-y-3">
        {stops.map((venue) => {
          const dim = participant.leavesEarlySun && isSundayPmVenue(venue)
          return (
            <article
              key={venue.id}
              className={`surface-card p-4 ${dim ? 'opacity-45' : ''}`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-pinot-800">
                  {venue.scheduledTime}
                </p>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-600">
                  {venue.scheduledDay}
                </span>
              </div>
              <h3 className="mt-2 text-base font-bold tracking-tight text-slate-900">{venue.name}</h3>
              <p className="mt-1 text-xs text-slate-500">
                {venue.town} · {venue.priceLabel}
              </p>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">{venue.groundsAndVibe}</p>
              {dim && (
                <p className="mt-2 text-[11px] font-semibold text-amber-700">
                  After {participant.name}&apos;s departure
                </p>
              )}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => openVenueSheet(venue.id)}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-slate-900 px-3 text-xs font-semibold text-white"
                >
                  Details &amp; Menu
                </button>
                <a
                  href={googleMapsDirectionsUrl(venue.address)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Directions
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
