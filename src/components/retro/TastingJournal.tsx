import { useMemo, useState } from 'react'
import { Trash2 } from 'lucide-react'
import { useActiveParticipant, useTripStore } from '../../store/useTripStore'
import { formatCurrency } from '../../utils/calculations'

type Filter = 'all' | 'favorites' | 'bottles' | 'club'

export function TastingJournal() {
  const tastingLogs = useTripStore((s) => s.tastingLogs)
  const deleteLog = useTripStore((s) => s.deleteLog)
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
  const cellarSpend = tastingLogs.reduce(
    (sum, l) => sum + l.bottlesBought * l.bottlePrice,
    0,
  )
  const clubContenders = tastingLogs.filter((l) => l.tags.includes('Club Contender')).length

  return (
    <section className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Logged pours/dishes" value={String(tastingLogs.length)} />
        <Kpi label="Bottles brought home" value={String(bottles)} />
        <Kpi label="Cellar bottle spend" value={formatCurrency(cellarSpend)} />
        <Kpi label="Club contenders" value={String(clubContenders)} />
      </div>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value as Filter)}
        className="min-h-11 rounded-xl border border-parchment-200 bg-white px-3 text-sm"
      >
        <option value="all">All</option>
        <option value="favorites">5-Berry Favorites</option>
        <option value="bottles">Bottles Bought</option>
        <option value="club">Club Contenders</option>
      </select>

      <div className="space-y-3">
        {scoped.length === 0 && (
          <p className="rounded-xl border border-dashed border-parchment-300 bg-white/60 p-6 text-sm text-berry-700">
            No pours logged yet. Switch to Live On-Site and tap a signature chip.
          </p>
        )}
        {scoped.map((log) => (
          <article
            key={log.id}
            className="rounded-xl border border-parchment-200 bg-white/80 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-berry-600">
                  {log.venueName}
                </p>
                <h3 className="mt-1 font-semibold text-berry-950">{log.itemName}</h3>
                <p className="mt-1 text-sm text-berry-700">
                  {'★'.repeat(log.rating)}
                  {'☆'.repeat(5 - log.rating)}
                  {log.price > 0 ? ` · $${log.price}` : ''}
                  {log.bottlesBought > 0
                    ? ` · ${log.bottlesBought} btl @ $${log.bottlePrice}`
                    : ''}
                </p>
                {log.tags.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {log.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-berry-100 px-2 py-0.5 text-[11px] font-medium text-berry-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {log.note && <p className="mt-2 text-sm text-berry-800/80">{log.note}</p>}
              </div>
              <button
                type="button"
                onClick={() => deleteLog(log.id)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-berry-700 hover:bg-parchment-100"
                aria-label="Delete log"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-parchment-200 bg-white/80 p-4">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-berry-700/70">{label}</p>
      <p className="mt-1 font-serif text-2xl font-semibold tabular-nums text-berry-950">{value}</p>
    </div>
  )
}
