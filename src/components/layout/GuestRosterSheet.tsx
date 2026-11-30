import { useState } from 'react'
import { X } from 'lucide-react'
import { useTripStore } from '../../store/useTripStore'

export function GuestRosterSheet() {
  const open = useTripStore((s) => s.isGuestRosterOpen)
  const closeGuestRoster = useTripStore((s) => s.closeGuestRoster)
  const addParticipant = useTripStore((s) => s.addParticipant)
  const addGuestsBulk = useTripStore((s) => s.addGuestsBulk)
  const participants = useTripStore((s) => s.participants)
  const totalGroupHeadcount = useTripStore((s) => s.totalGroupHeadcount)
  const setTotalGroupHeadcount = useTripStore((s) => s.setTotalGroupHeadcount)

  const [name, setName] = useState('')
  const [bulk, setBulk] = useState('')
  const [leavesEarlySun, setLeavesEarlySun] = useState(false)

  if (!open) return null

  const named = participants.filter((p) => p.id !== 'all')

  return (
    <div className="fixed inset-0 z-[55] flex items-end justify-center bg-obsidian-900/45 sm:items-center sm:p-6">
      <button type="button" className="absolute inset-0" aria-label="Close" onClick={closeGuestRoster} />
      <div className="safe-bottom-sheet relative max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-[30px] border border-stone-900/10 bg-[#FAF7F2] p-5 shadow-2xl sm:rounded-[28px]">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-stone-300 sm:hidden" />
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-obsidian-900">
              Guest roster
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Add yourself or the whole crew — bills split across total headcount.
            </p>
          </div>
          <button
            type="button"
            onClick={closeGuestRoster}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-stone-500 shadow-sm"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-4 flex items-center justify-between rounded-[18px] border border-stone-900/8 bg-white/90 px-4 py-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
              Total guests on trip
            </p>
            <p className="font-display text-3xl font-bold tabular-nums text-obsidian-900">
              {totalGroupHeadcount}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTotalGroupHeadcount(totalGroupHeadcount - 1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-lg font-semibold"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setTotalGroupHeadcount(totalGroupHeadcount + 1)}
              className="btn-pinot-luxe inline-flex h-11 w-11 items-center justify-center rounded-full text-lg font-semibold"
            >
              +
            </button>
          </div>
        </div>

        <label className="block text-sm font-semibold text-obsidian-900">
          Add your name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-stone-200 bg-white px-3 outline-none ring-pinot-600 focus:ring-2"
            placeholder="Your name"
          />
        </label>
        <label className="mt-3 flex min-h-11 items-center gap-3 text-sm text-stone-700">
          <input
            type="checkbox"
            checked={leavesEarlySun}
            onChange={(e) => setLeavesEarlySun(e.target.checked)}
            className="h-5 w-5 rounded border-stone-300 text-pinot-800"
          />
          Leaves early Sunday (after Grassini)
        </label>
        <button
          type="button"
          onClick={() => {
            addParticipant(name, leavesEarlySun)
            setName('')
          }}
          disabled={!name.trim()}
          className="btn-pinot-luxe mt-3 inline-flex min-h-[48px] w-full items-center justify-center rounded-full text-sm font-semibold disabled:opacity-40"
        >
          Add guest
        </button>

        <label className="mt-5 block text-sm font-semibold text-obsidian-900">
          Or paste the full group (comma-separated)
          <textarea
            value={bulk}
            onChange={(e) => setBulk(e.target.value)}
            rows={3}
            className="mt-1.5 w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 outline-none ring-pinot-600 focus:ring-2"
            placeholder="Alex, Jordan, Sam, Riley…"
          />
        </label>
        <button
          type="button"
          onClick={() => {
            addGuestsBulk(bulk, leavesEarlySun)
            setBulk('')
          }}
          disabled={!bulk.trim()}
          className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-stone-300 bg-white text-sm font-semibold text-obsidian-900 disabled:opacity-40"
        >
          Add rest of group
        </button>

        <div className="mt-5 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
            Named guests ({named.length})
          </p>
          {named.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between rounded-2xl border border-stone-900/8 bg-white/90 px-3 py-2.5"
            >
              <div>
                <p className="text-sm font-semibold text-obsidian-900">{p.name}</p>
                <p className="text-[11px] text-stone-500">
                  {p.role === 'organizer' ? 'Organizer' : 'Guest'}
                  {p.leavesEarlySun ? ' · Leaves early Sun' : ''}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
