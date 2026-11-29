import { BookOpen, CalendarDays, Compass, Map } from 'lucide-react'
import { useTripStore } from '../../store/useTripStore'
import type { PrimaryTab } from '../../types/trip'

const TABS: { id: PrimaryTab; label: string; icon: typeof CalendarDays }[] = [
  { id: 'schedule', label: 'Schedule', icon: CalendarDays },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'map', label: 'Map', icon: Map },
  { id: 'notes', label: 'Notes', icon: BookOpen },
]

export function MobileBottomNav() {
  const activeTab = useTripStore((s) => s.activeTab)
  const setActiveTab = useTripStore((s) => s.setActiveTab)
  const tastingLogs = useTripStore((s) => s.tastingLogs)

  return (
    <nav className="safe-bottom-nav fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/90 bg-white/95 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-4 gap-1 px-2 pt-1.5">
        {TABS.map((tab) => {
          const active = activeTab === tab.id
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-semibold transition ${
                active ? 'bg-pinot-50/60 text-pinot-800' : 'text-slate-500'
              }`}
            >
              <span className="relative">
                <Icon className="h-5 w-5" />
                {tab.id === 'notes' && tastingLogs.length > 0 && (
                  <span className="absolute -right-2 -top-1 rounded-full bg-pinot-800 px-1 text-[9px] font-bold text-white tabular-nums">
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
