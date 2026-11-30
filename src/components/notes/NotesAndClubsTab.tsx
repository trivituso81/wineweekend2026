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
      <div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-obsidian-900 sm:text-4xl">
          Notes &amp; Clubs
        </h2>
        <p className="mt-1 text-sm text-stone-600">Journal, club math, and settling the weekend tabs.</p>
      </div>

      <div className="grid w-full grid-cols-3 gap-1 rounded-full bg-white/80 p-1 shadow-sm">
        {SEGMENTS.map((seg) => (
          <button
            key={seg.id}
            type="button"
            onClick={() => setNotesSegment(seg.id)}
            className={`min-h-[40px] rounded-full px-1 text-[11px] font-semibold sm:text-xs ${
              notesSegment === seg.id
                ? 'bg-obsidian-900 text-white shadow-sm'
                : 'text-stone-600'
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
