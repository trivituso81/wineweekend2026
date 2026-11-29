import { useTripStore } from '../../store/useTripStore'
import type { PlanSubtab } from '../../types/trip'
import { AvaFieldGuide } from './AvaFieldGuide'
import { BudgetAndClubMatrix } from './BudgetAndClubMatrix'
import { ScheduleTimeline } from './ScheduleTimeline'
import { VenueDirectory } from './VenueDirectory'

const SUBTABS: { id: PlanSubtab; label: string }[] = [
  { id: 'schedule', label: 'Schedule' },
  { id: 'directory', label: 'Explore 31' },
  { id: 'terroir', label: 'AVA Guide' },
  { id: 'clubs', label: 'Budget & Clubs' },
]

export function PlanView() {
  const activePlanSubtab = useTripStore((s) => s.activePlanSubtab)
  const setActivePlanSubtab = useTripStore((s) => s.setActivePlanSubtab)

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-berry-950">Plan &amp; Explore</h2>
        <p className="mt-1 text-sm text-berry-700">
          Booked commitments, the 31-venue encyclopedia, terroir, and club math.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {SUBTABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActivePlanSubtab(tab.id)}
            className={`min-h-11 rounded-xl px-4 text-sm font-semibold ${
              activePlanSubtab === tab.id
                ? 'bg-berry-800 text-white'
                : 'border border-parchment-200 bg-white text-berry-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activePlanSubtab === 'schedule' && <ScheduleTimeline />}
      {activePlanSubtab === 'directory' && <VenueDirectory />}
      {activePlanSubtab === 'terroir' && <AvaFieldGuide />}
      {activePlanSubtab === 'clubs' && <BudgetAndClubMatrix />}
    </div>
  )
}
