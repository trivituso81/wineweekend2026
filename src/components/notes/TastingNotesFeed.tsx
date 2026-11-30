import { useMemo, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useActiveParticipant, useTripStore } from '../../store/useTripStore'
import { formatCurrency } from '../../utils/calculations'

type Filter = 'all' | 'favorites' | 'bottles' | 'club'

export function TastingNotesFeed() {
  const tastingLogs = useTripStore((s) => s.tastingLogs)
  const deleteLog = useTripStore((s) => s.deleteLog)
  const openQuickLog = useTripStore((s) => s.openQuickLog)
  const participant = useActiveParticipant()
  const [filter, setFilter] = useState<Filter>('all')

  const scoped = useMemo(() => {
    let logs = tastingLogs
    if (participant.role === 'guest') {
      logs = logs.filter(
        (l) => l.participantId === participant.id || l.participantId === 'group',
      )
    }
    if (filter === 'favorites') logs = logs.filter((l) => l.rating >= 5)
    if (filter === 'bottles') logs = logs.filter((l) => l.bottlesBought > 0)
    if (filter === 'club') logs = logs.filter((l) => l.tags.includes('Club Contender'))
    return logs
  }, [tastingLogs, participant, filter])

  const bottles = tastingLogs.reduce((sum, l) => sum + l.bottlesBought, 0)
  const cellarSpend = tastingLogs.reduce((sum, l) => sum + l.bottlesBought * l.bottlePrice, 0)
  const clubContenders = tastingLogs.filter((l) => l.tags.includes('Club Contender')).length

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Logged pours" value={String(tastingLogs.length)} />
        <Kpi label="Bottles home" value={String(bottles)} />
        <Kpi label="Cellar spend" value={formatCurrency(cellarSpend)} />
        <Kpi label="Club contenders" value={String(clubContenders)} accent />
      </div>

      <button
        type="button"
        onClick={() => openQuickLog()}
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-pinot-800 px-4 text-xs font-semibold text-white shadow-sm"
      >
        <Plus className="h-4 w-4" />
        Log a Wine or Dish
      </button>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value as Filter)}
        className="min-h-[42px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm sm:w-auto"
      >
        <option value="all">All</option>
        <option value="favorites">5-Berry Favorites</option>
        <option value="bottles">Bottles Bought</option>
        <option value="club">Club Contenders</option>
      </select>

      <div className="space-y-3">
        {scoped.length === 0 && (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-stone-500">
            No pours yet. Tap Log a Wine or Dish.
          </p>
        )}
        {scoped.map((log) => (
          <article key={log.id} className="surface-card p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                  {log.venueName}
                </p>
                <h3 className="mt-1 font-semibold text-stone-900">{log.itemName}</h3>
                <p className="mt-1 text-sm text-stone-600">
                  {'★'.repeat(log.rating)}
                  {'☆'.repeat(5 - log.rating)}
                  {log.price > 0 ? ` · $${log.price}` : ''}
                </p>
                {log.tags.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {log.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-pinot-50 px-2 py-0.5 text-[11px] font-medium text-pinot-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {log.note && <p className="mt-2 text-sm text-stone-600">{log.note}</p>}
              </div>
              <button
                type="button"
                onClick={() => deleteLog(log.id)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-stone-500"
                aria-label="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

function Kpi({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="surface-card p-3.5">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">{label}</p>
      <p
        className={`mt-0.5 font-display text-3xl font-bold tabular-nums ${
          accent ? 'text-pinot-800' : 'text-stone-900'
        }`}
      >
        {value}
      </p>
    </div>
  )
}
