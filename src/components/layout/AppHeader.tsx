import { Plus, Wine } from 'lucide-react'
import { useActiveParticipant, useTripStore } from '../../store/useTripStore'
import type { PrimaryTab } from '../../types/trip'

const TABS: { id: PrimaryTab; label: string }[] = [
  { id: 'schedule', label: 'Schedule' },
  { id: 'explore', label: 'Explore' },
  { id: 'map', label: 'Map' },
  { id: 'notes', label: 'Notes & Clubs' },
]

interface AppHeaderProps {
  onAddGuest: () => void
}

export function AppHeader({ onAddGuest }: AppHeaderProps) {
  const activeTab = useTripStore((s) => s.activeTab)
  const setActiveTab = useTripStore((s) => s.setActiveTab)
  const participants = useTripStore((s) => s.participants)
  const activeParticipantId = useTripStore((s) => s.activeParticipantId)
  const setActiveParticipantId = useTripStore((s) => s.setActiveParticipantId)
  const tastingLogs = useTripStore((s) => s.tastingLogs)
  const openQuickLog = useTripStore((s) => s.openQuickLog)
  const participant = useActiveParticipant()

  return (
    <header className="safe-top sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="flex h-14 items-center gap-2 px-3.5 sm:h-16 sm:gap-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-pinot-800 text-white shadow-sm sm:h-9 sm:w-9">
            <Wine className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-tight text-slate-900 sm:hidden">
              Santa Ynez
            </p>
            <p className="hidden truncate text-sm font-bold tracking-tight text-slate-900 sm:block">
              Santa Ynez Wine Weekend
            </p>
            <p className="truncate text-[11px] font-medium text-slate-500 sm:text-xs">
              <span className="sm:hidden">Nov 27–29 · Los Alamos</span>
              <span className="hidden sm:inline">Nov 27–29, 2026 · Los Alamos base</span>
            </p>
          </div>
        </div>

        <nav className="mx-auto hidden items-center gap-1 rounded-full bg-slate-100 p-1 md:flex">
          {TABS.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition ${
                  active ? 'bg-white text-pinot-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
                {tab.id === 'notes' && tastingLogs.length > 0 && (
                  <span className="rounded-full bg-pinot-100 px-1.5 text-[10px] font-bold tabular-nums text-pinot-800">
                    {tastingLogs.length}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <div className="flex items-center rounded-full border border-slate-200 bg-slate-50 p-0.5">
            <select
              value={activeParticipantId}
              onChange={(e) => setActiveParticipantId(e.target.value)}
              className="max-w-[92px] truncate rounded-full border-0 bg-transparent py-1.5 pl-2.5 pr-1 text-xs font-semibold text-slate-800 outline-none sm:max-w-[130px]"
              aria-label="Viewing as"
            >
              {participants.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={onAddGuest}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm hover:text-pinot-800"
              aria-label="Add Guest"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => openQuickLog()}
            className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-full bg-pinot-800 px-3 text-xs font-semibold text-white shadow-sm active:scale-[0.98] sm:px-3.5"
          >
            <Plus className="h-3.5 w-3.5" />
            Log Pour
          </button>
        </div>
      </div>

      {participant.leavesEarlySun && (
        <div className="border-t border-amber-200/80 bg-amber-50 px-3.5 py-1.5 text-[11px] font-medium text-amber-950 sm:px-6 sm:text-xs">
          {participant.name} leaves after Grassini — Sunday PM stops dimmed · tasting baseline $210
        </div>
      )}
    </header>
  )
}
