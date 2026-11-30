import { useMemo, useState } from 'react'
import { Navigation } from 'lucide-react'
import { VENUES } from '../../data'
import { useActiveParticipant, useTripStore } from '../../store/useTripStore'
import { isSundayPmVenue } from '../../utils/calculations'
import { googleMapsDirectionsUrl } from '../../utils/maps'
import {
  editorialImageFallback,
  getVenueEditorialImage,
  HERO_TERRACE_IMAGE,
} from '../../utils/venueVisuals'
import { LiveGuideBar } from './LiveGuideBar'

const DAYS = ['Fri 11/27', 'Sat 11/28', 'Sun 11/29', 'All 3 Days'] as const

export function ScheduleTab() {
  const scheduleDay = useTripStore((s) => s.scheduleDay)
  const setScheduleDay = useTripStore((s) => s.setScheduleDay)
  const setActiveTab = useTripStore((s) => s.setActiveTab)
  const openVenueSheet = useTripStore((s) => s.openVenueSheet)
  const openGuestRoster = useTripStore((s) => s.openGuestRoster)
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
      <section className="relative min-h-[300px] overflow-hidden rounded-[26px] shadow-2xl sm:min-h-[350px] sm:rounded-[32px]">
        <img
          src={HERO_TERRACE_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          onError={editorialImageFallback}
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="relative flex min-h-[300px] flex-col justify-end p-5 sm:min-h-[350px] sm:p-8">
          <span className="glass-pill-light mb-4 inline-flex w-fit rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]">
            Thanksgiving Weekend · Nov 27–29, 2026
          </span>
          <h1 className="font-display text-4xl font-bold leading-[0.95] text-white sm:text-6xl">
            Santa Ynez{' '}
            <em className="font-medium not-italic italic text-pinot-100">Wine Country</em>
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            A golden-hour getaway curated by Claire, Zach, Debi &amp; Mara — for the whole crew
            staying on Bell Street in Los Alamos.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={openGuestRoster}
              className="inline-flex min-h-[40px] items-center rounded-full bg-white px-4 text-xs font-semibold text-obsidian-900 shadow-sm"
            >
              Add Your Name / Crew
            </button>
            <button
              type="button"
              onClick={() => setTipsOpen((v) => !v)}
              className="glass-pill-light inline-flex min-h-[40px] items-center rounded-full px-4 text-xs font-semibold"
            >
              Weekend House Tips (3)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('explore')}
              className="glass-pill-light inline-flex min-h-[40px] items-center rounded-full px-4 text-xs font-semibold"
            >
              Browse 23 Bonus Spots
            </button>
          </div>
          {tipsOpen && (
            <ul className="mt-4 space-y-2 rounded-2xl border border-white/15 bg-black/25 px-4 py-3 text-xs leading-relaxed text-white/90 backdrop-blur-md">
              <li>Friday: pastry box at Bob&apos;s; Plenty on Bell is Friday-only supper.</li>
              <li>Saturday: confirm Horizon&apos;s 11 AM early unlock; lunch is walkable on Grand Ave.</li>
              <li>Sunday: Claire &amp; Zach leave after Grassini — Brave &amp; Maiden / La Tequila optional.</li>
            </ul>
          )}
        </div>
      </section>

      <LiveGuideBar />

      <div className="grid w-full grid-cols-4 gap-1.5">
        {DAYS.map((day) => {
          const active = scheduleDay === day
          const short =
            day === 'Fri 11/27' ? 'Fri' : day === 'Sat 11/28' ? 'Sat' : day === 'Sun 11/29' ? 'Sun' : 'All'
          return (
            <button
              key={day}
              type="button"
              onClick={() => setScheduleDay(day)}
              className={`min-h-[40px] rounded-full px-1 text-[11px] font-semibold sm:px-3 sm:text-xs ${
                active ? 'bg-obsidian-900 text-white' : 'bg-white/90 text-stone-700 shadow-sm'
              }`}
            >
              <span className="sm:hidden">{short}</span>
              <span className="hidden sm:inline">{day}</span>
            </button>
          )
        })}
      </div>

      <div className="space-y-4">
        {stops.map((venue) => {
          const dim = participant.leavesEarlySun && isSundayPmVenue(venue)
          const photo = getVenueEditorialImage(venue)
          return (
            <article
              key={venue.id}
              className={`surface-card surface-card-interactive overflow-hidden ${dim ? 'opacity-45' : ''}`}
            >
              <div className="flex flex-col sm:flex-row">
                <div className="relative h-40 shrink-0 overflow-hidden sm:h-auto sm:w-52">
                  <img
                    src={photo}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    onError={editorialImageFallback}
                  />
                  <span className="glass-pill-light absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                    {venue.scheduledTime}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-pinot-800">
                    {venue.scheduledDay} · {venue.town}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-obsidian-900 sm:text-[26px]">
                    {venue.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-stone-600">{venue.groundsAndVibe}</p>
                  <p className="mt-2 text-xs font-semibold text-stone-700">{venue.priceLabel}</p>
                  <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                    <button
                      type="button"
                      onClick={() => openVenueSheet(venue.id)}
                      className="btn-pinot-luxe inline-flex min-h-[42px] items-center justify-center rounded-full px-3 text-xs font-semibold"
                    >
                      Details &amp; Menu
                    </button>
                    <a
                      href={googleMapsDirectionsUrl(venue.address)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 text-xs font-semibold text-obsidian-900"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      Directions
                    </a>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
