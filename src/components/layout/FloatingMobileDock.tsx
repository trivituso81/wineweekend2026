import { BookOpen, CalendarDays, Compass, Map } from 'lucide-react'
import { useTripStore } from '../../store/useTripStore'
import type { PrimaryTab } from '../../types/trip'

const TABS: { id: PrimaryTab; label: string; icon: typeof CalendarDays }[] = [
  { id: 'schedule', label: 'Schedule', icon: CalendarDays },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'map', label: 'Map', icon: Map },
  { id: 'notes', label: 'Notes', icon: BookOpen },
]

export function FloatingMobileDock() {
  const activeTab = useTripStore((s) => s.activeTab)
  const setActiveTab = useTripStore((s) => s.setActiveTab)
  const tastingLogs = useTripStore((s) => s.tastingLogs)

  return (
    <nav className="safe-floating-dock fixed inset-x-3.5 z-40 md:hidden">
      <div className="grid grid-cols-4 gap-1 rounded-full border border-white/15 bg-[#181114]/90 p-1.5 shadow-2xl backdrop-blur-2xl">
        {TABS.map((tab) => {
          const active = activeTab === tab.id
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-full px-1 text-[10px] font-semibold transition ${
                active ? 'bg-white/15 text-white' : 'text-white/55'
              }`}
            >
              <span className="relative">
                <Icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />
                {tab.id === 'notes' && tastingLogs.length > 0 && (
                  <span className="absolute -right-2 -top-1 rounded-full bg-pinot-600 px-1 text-[9px] font-bold text-white tabular-nums">
                    {tastingLogs.length}
                  </span>
                )}
              </span>
              {tab.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
