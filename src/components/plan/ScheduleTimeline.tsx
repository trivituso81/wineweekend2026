import { useMemo, useState } from 'react'
import { getVenueById, VENUES } from '../../data'
import { useActiveParticipant, useTripStore } from '../../store/useTripStore'
import { isSundayPmVenue } from '../../utils/calculations'

const DAYS = [
  { id: 'all', label: 'All 3 Days' },
  { id: 'Fri 11/27', label: 'Fri 11/27' },
  { id: 'Sat 11/28', label: 'Sat 11/28' },
  { id: 'Sun 11/29', label: 'Sun 11/29' },
] as const

export function ScheduleTimeline() {
  const [dayFilter, setDayFilter] = useState<(typeof DAYS)[number]['id']>('all')
  const participant = useActiveParticipant()
  const shortlistIds = useTripStore((s) => s.shortlistIds)
  const setDossierVenueId = useTripStore((s) => s.setDossierVenueId)

  const scheduled = useMemo(
    () =>
      VENUES.filter(
        (v) =>
          v.scheduledDay !== 'Flexible' &&
          (dayFilter === 'all' || v.scheduledDay === dayFilter),
      ).sort((a, b) => a.slotOrder - b.slotOrder),
    [dayFilter],
  )

  const byDay = useMemo(() => {
    const groups: Record<string, typeof scheduled> = {
      'Fri 11/27': [],
      'Sat 11/28': [],
      'Sun 11/29': [],
    }
    for (const venue of scheduled) {
      if (groups[venue.scheduledDay]) groups[venue.scheduledDay].push(venue)
    }
    return groups
  }, [scheduled])

  const shortlistedBonus = shortlistIds
    .map((id) => getVenueById(id))
    .filter((v): v is NonNullable<typeof v> => !!v && v.scheduledDay === 'Flexible')

  const daysToShow =
    dayFilter === 'all' ? (['Fri 11/27', 'Sat 11/28', 'Sun 11/29'] as const) : ([dayFilter] as const)

  return (
    <div className="space-y-5">
      <div className="space-y-2 rounded-2xl border border-parchment-200 bg-white/80 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-berry-700">Logistical callouts</p>
        <ul className="space-y-2 text-sm leading-relaxed text-berry-900/85">
          <li>
            <strong>Friday:</strong> Grab a pastry box at Bob&apos;s Well Bread for the Bell Street house.
            Plenty on Bell supper is <em>Friday-only</em> (5:30–9 PM).
          </li>
          <li>
            <strong>Saturday:</strong> Confirm Horizon Cellars&apos; 11 AM early group unlock vs. 12 PM
            regular open. Lunch is 100% walkable around Grand Ave.
          </li>
          <li>
            <strong>Sunday:</strong> Claire &amp; Zach depart after Grassini&apos;s 11 AM tasting —
            Brave &amp; Maiden and La Tequila are optional for early leavers.
          </li>
        </ul>
      </div>

      <div className="flex flex-wrap gap-2">
        {DAYS.map((day) => (
          <button
            key={day.id}
            type="button"
            onClick={() => setDayFilter(day.id)}
            className={`min-h-11 rounded-xl px-3 text-sm font-semibold ${
              dayFilter === day.id
                ? 'bg-berry-800 text-white'
                : 'border border-parchment-200 bg-white text-berry-800'
            }`}
          >
            {day.label}
          </button>
        ))}
      </div>

      <div className={`grid gap-4 ${dayFilter === 'all' ? 'lg:grid-cols-3' : ''}`}>
        {daysToShow.map((day) => (
          <section key={day} className="rounded-2xl border border-parchment-200 bg-white/70 p-4">
            <h3 className="font-serif text-lg font-semibold text-berry-900">{day}</h3>
            <div className="mt-3 space-y-3">
              {byDay[day].map((venue) => {
                const dim = participant.leavesEarlySun && isSundayPmVenue(venue)
                return (
                  <button
                    key={venue.id}
                    type="button"
                    onClick={() => setDossierVenueId(venue.id)}
                    className={`w-full rounded-xl border border-parchment-200 bg-parchment-50 p-3 text-left transition hover:border-berry-300 ${
                      dim ? 'opacity-45' : ''
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wide text-oak-600">
                      {venue.scheduledTime}
                    </p>
                    <p className="mt-1 font-semibold text-berry-950">{venue.name}</p>
                    <p className="mt-1 text-xs text-berry-700">
                      {venue.town} · {venue.priceLabel}
                    </p>
                    {dim && (
                      <p className="mt-2 text-[11px] font-medium text-amber-800">
                        Dimmed — after {participant.name}&apos;s departure
                      </p>
                    )}
                  </button>
                )
              })}

              {shortlistedBonus
                .filter((v) => dayMatchesTown(day, v.town, v.hubId))
                .map((venue) => (
                  <button
                    key={`short-${venue.id}`}
                    type="button"
                    onClick={() => setDossierVenueId(venue.id)}
                    className="w-full rounded-xl border border-dashed border-berry-300 bg-berry-50/60 p-3 text-left"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-berry-600">
                      Shortlisted bonus
                    </p>
                    <p className="mt-1 font-semibold text-berry-950">{venue.name}</p>
                    <p className="mt-1 text-xs text-berry-700">{venue.town}</p>
                  </button>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

function dayMatchesTown(day: string, town: string, hubId: string): boolean {
  if (day === 'Fri 11/27') {
    return hubId === 'presquile' || hubId === 'los_alamos' || /Los Alamos|Santa Maria/i.test(town)
  }
  if (day === 'Sat 11/28') {
    return hubId === 'los_olivos' || /Los Olivos/i.test(town)
  }
  if (day === 'Sun 11/29') {
    return hubId === 'santa_ynez' || hubId === 'buellton' || /Santa Ynez|Buellton/i.test(town)
  }
  return false
}
