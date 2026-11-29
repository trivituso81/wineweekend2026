import { useTripStore } from '../../store/useTripStore'
import type { NotesSegment } from '../../types/trip'
import { SplitAndRecapView } from './SplitAndRecapView'
import { TastingNotesFeed } from './TastingNotesFeed'
import { UnifiedClubsAndBudget } from './UnifiedClubsAndBudget'

const SEGMENTS: { id: NotesSegment; label: string; short: string }[] = [
  { id: 'journal', label: 'Tasting Notes', short: 'Notes' },
  { id: 'clubs', label: 'Clubs & Budget', short: 'Clubs' },
  { id: 'split', label: 'Split & Recap', short: 'Split' },
]

export function NotesAndClubsTab() {
  const notesSegment = useTripStore((s) => s.notesSegment)
  const setNotesSegment = useTripStore((s) => s.setNotesSegment)

  return (
    <div className="space-y-4">
      <div className="grid w-full grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
        {SEGMENTS.map((seg) => (
          <button
            key={seg.id}
            type="button"
            onClick={() => setNotesSegment(seg.id)}
            className={`min-h-[40px] rounded-lg px-1 text-[11px] font-semibold sm:text-xs ${
              notesSegment === seg.id
                ? 'bg-white text-pinot-800 shadow-sm'
                : 'text-slate-600'
            }`}
          >
            <span className="sm:hidden">{seg.short}</span>
            <span className="hidden sm:inline">{seg.label}</span>
          </button>
        ))}
      </div>

      {notesSegment === 'journal' && <TastingNotesFeed />}
      {notesSegment === 'clubs' && <UnifiedClubsAndBudget />}
      {notesSegment === 'split' && <SplitAndRecapView />}
    </div>
  )
}
