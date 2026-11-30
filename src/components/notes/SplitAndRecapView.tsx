import { useMemo, useRef, useState } from 'react'
import { Copy, Download, Trash2, Upload } from 'lucide-react'
import { useActiveParticipant, useTripStore } from '../../store/useTripStore'
import { formatCurrencyExact, splitExpenses } from '../../utils/calculations'
import { copyTextWithFallback } from '../../utils/maps'

export function SplitAndRecapView() {
  const participants = useTripStore((s) => s.participants)
  const sharedExpenses = useTripStore((s) => s.sharedExpenses)
  const memoryNotes = useTripStore((s) => s.memoryNotes)
  const tastingLogs = useTripStore((s) => s.tastingLogs)
  const addExpense = useTripStore((s) => s.addExpense)
  const deleteExpense = useTripStore((s) => s.deleteExpense)
  const addMemory = useTripStore((s) => s.addMemory)
  const deleteMemory = useTripStore((s) => s.deleteMemory)
  const exportTripState = useTripStore((s) => s.exportTripState)
  const importTripState = useTripStore((s) => s.importTripState)
  const showToast = useTripStore((s) => s.showToast)
  const openGuestRoster = useTripStore((s) => s.openGuestRoster)
  const totalGroupHeadcount = useTripStore((s) => s.totalGroupHeadcount)
  const setTotalGroupHeadcount = useTripStore((s) => s.setTotalGroupHeadcount)
  const participant = useActiveParticipant()

  const guests = participants.filter((p) => p.role === 'guest' || p.role === 'organizer')
  const [desc, setDesc] = useState('')
  const [amount, setAmount] = useState(0)
  const [payerId, setPayerId] = useState(guests[0]?.id ?? '')
  const [sundayPm, setSundayPm] = useState(false)
  const [memory, setMemory] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const settlements = useMemo(
    () => splitExpenses(sharedExpenses, participants, totalGroupHeadcount),
    [sharedExpenses, participants, totalGroupHeadcount],
  )

  const copyRecap = async () => {
    const favorites = tastingLogs
      .filter((l) => l.rating >= 5)
      .map((l) => `★ ${l.itemName} @ ${l.venueName}`)
    const bottles = tastingLogs.reduce((sum, l) => sum + l.bottlesBought, 0)
    const memories = memoryNotes.map((m) => {
      const author = participants.find((p) => p.id === m.authorId)?.name ?? 'Guest'
      return `“${m.text}” — ${author}`
    })
    const recap = [
      'Santa Ynez Wine Weekend Recap',
      'Nov 27–29, 2026',
      '',
      `Top-rated pours (${favorites.length}):`,
      ...(favorites.length ? favorites : ['(none yet)']),
      '',
      `Bottles brought home: ${bottles}`,
      '',
      'Memories:',
      ...(memories.length ? memories : ['(add a highlight)']),
    ].join('\n')
    const ok = await copyTextWithFallback(recap)
    showToast(ok ? 'Group recap copied' : 'Copy failed')
  }

  return (
    <div className="space-y-5">
      <section className="surface-card p-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-obsidian-900">
              Expense splitter
            </h3>
            <p className="mt-1 text-xs text-stone-500">
              Splits across {totalGroupHeadcount} total guests · Sunday PM excludes early leavers.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTotalGroupHeadcount(totalGroupHeadcount - 1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-lg font-semibold"
            >
              −
            </button>
            <span className="font-display min-w-[2rem] text-center text-3xl font-bold tabular-nums text-obsidian-900">
              {totalGroupHeadcount}
            </span>
            <button
              type="button"
              onClick={() => setTotalGroupHeadcount(totalGroupHeadcount + 1)}
              className="btn-pinot-luxe inline-flex h-10 w-10 items-center justify-center rounded-full text-lg font-semibold"
            >
              +
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={openGuestRoster}
          className="mt-3 inline-flex min-h-[40px] items-center rounded-full border border-stone-200 bg-white px-3.5 text-xs font-semibold text-obsidian-900"
        >
          + Add Rest of Group
        </button>

        <label className="mt-4 block text-sm font-semibold text-obsidian-900">
          Description
          <input
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Bob's Well Bread pastry box"
            className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-stone-200 bg-white px-3"
          />
        </label>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <label className="text-sm font-semibold text-stone-800">
            Amount
            <input
              type="number"
              min={0}
              step={0.01}
              value={amount || ''}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-stone-200 bg-white px-3 tabular-nums"
            />
          </label>
          <label className="text-sm font-semibold text-stone-800">
            Paid by
            <select
              value={payerId}
              onChange={(e) => setPayerId(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-stone-200 bg-white px-3 text-sm"
            >
              {guests.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="mt-3 flex min-h-11 items-center gap-3 text-sm text-stone-700">
          <input
            type="checkbox"
            checked={sundayPm}
            onChange={(e) => setSundayPm(e.target.checked)}
            className="h-5 w-5 rounded text-pinot-800"
          />
          Sunday PM item — exclude Claire &amp; Zach
        </label>
        <button
          type="button"
          onClick={() => {
            if (!desc.trim() || amount <= 0 || !payerId) return
            addExpense({ desc: desc.trim(), amount, payerId, sundayPm })
            setDesc('')
            setAmount(0)
            setSundayPm(false)
          }}
          disabled={!desc.trim() || amount <= 0}
          className="btn-pinot-luxe mt-3 inline-flex min-h-11 items-center justify-center rounded-full px-4 text-sm font-semibold text-white disabled:opacity-40"
        >
          Add shared bill
        </button>

        <div className="mt-4 space-y-2">
          {sharedExpenses.map((expense) => {
            const payer = guests.find((g) => g.id === expense.payerId)
            return (
              <div
                key={expense.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-3"
              >
                <div>
                  <p className="font-semibold text-stone-900">{expense.desc}</p>
                  <p className="mt-1 text-sm text-stone-600">
                    {formatCurrencyExact(expense.amount)} · {payer?.name}
                    {expense.sundayPm ? ' · Sunday PM' : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteExpense(expense.id)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-stone-500"
                  aria-label="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )
          })}
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
            Net settlement
          </p>
          <div className="mt-3 space-y-2">
            {settlements.map((line) => (
              <div key={line.participantId} className="flex items-center justify-between text-sm">
                <span className="font-medium text-stone-900">{line.name}</span>
                <span
                  className={`font-semibold tabular-nums ${
                    line.net >= 0 ? 'text-emerald-700' : 'text-pinot-800'
                  }`}
                >
                  {line.net >= 0
                    ? `Owed +${formatCurrencyExact(line.net)}`
                    : `Owes ${formatCurrencyExact(Math.abs(line.net))}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-card p-4">
        <h3 className="text-base font-bold tracking-tight text-stone-900">Memory wall</h3>
        <textarea
          value={memory}
          onChange={(e) => setMemory(e.target.value)}
          rows={3}
          placeholder="Weekend highlight…"
          className="mt-3 w-full rounded-2xl border border-stone-200 bg-white px-3 py-2"
        />
        <button
          type="button"
          onClick={() => {
            addMemory(memory, participant.role === 'guest' ? participant.id : 'group')
            setMemory('')
          }}
          disabled={!memory.trim()}
          className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl btn-pinot-luxe px-4 text-sm font-semibold text-white disabled:opacity-40"
        >
          Save memory
        </button>
        <div className="mt-3 space-y-2">
          {memoryNotes.map((note) => {
            const author = participants.find((p) => p.id === note.authorId)?.name ?? 'Guest'
            return (
              <div
                key={note.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-3"
              >
                <div>
                  <p className="text-sm text-stone-900">“{note.text}”</p>
                  <p className="mt-1 text-xs font-medium text-stone-500">— {author}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteMemory(note.id)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-stone-500"
                  aria-label="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )
          })}
        </div>
      </section>

      <section className="surface-card p-4">
        <h3 className="text-base font-bold tracking-tight text-stone-900">Sync &amp; share</h3>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <button
            type="button"
            onClick={copyRecap}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-3 text-sm font-semibold text-white"
          >
            <Copy className="h-4 w-4" />
            Copy Group Recap
          </button>
          <button
            type="button"
            onClick={() => {
              const blob = new Blob([exportTripState()], { type: 'application/json' })
              const url = URL.createObjectURL(blob)
              const a = document.createElement('a')
              a.href = url
              a.download = 'santa-ynez-wine-weekend.json'
              a.click()
              URL.revokeObjectURL(url)
              showToast('Trip JSON exported')
            }}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-stone-800"
          >
            <Download className="h-4 w-4" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-stone-800"
          >
            <Upload className="h-4 w-4" />
            Import
          </button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={async (e) => {
            const file = e.target.files?.[0]
            if (!file) return
            importTripState(await file.text())
          }}
        />
      </section>
    </div>
  )
}
