import { useMemo, useState } from 'react'
import { Trash2 } from 'lucide-react'
import { useTripStore } from '../../store/useTripStore'
import { formatCurrencyExact, splitExpenses } from '../../utils/calculations'

export function ExpenseSplitter() {
  const participants = useTripStore((s) => s.participants)
  const sharedExpenses = useTripStore((s) => s.sharedExpenses)
  const addExpense = useTripStore((s) => s.addExpense)
  const deleteExpense = useTripStore((s) => s.deleteExpense)

  const guests = participants.filter((p) => p.role === 'guest')
  const [desc, setDesc] = useState('')
  const [amount, setAmount] = useState(0)
  const [payerId, setPayerId] = useState(guests[0]?.id ?? '')
  const [sundayPm, setSundayPm] = useState(false)

  const settlements = useMemo(
    () => splitExpenses(sharedExpenses, participants),
    [sharedExpenses, participants],
  )

  const submit = () => {
    if (!desc.trim() || amount <= 0 || !payerId) return
    addExpense({ desc: desc.trim(), amount, payerId, sundayPm })
    setDesc('')
    setAmount(0)
    setSundayPm(false)
  }

  return (
    <section className="rounded-2xl border border-parchment-200 bg-white/80 p-5">
      <h3 className="font-serif text-xl font-semibold text-berry-950">Expense splitter</h3>
      <p className="mt-1 text-sm text-berry-700">
        Fair group tabs with a Sunday PM opt-out for Claire &amp; Zach.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-medium text-berry-900 sm:col-span-2">
          Description
          <input
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Bob's Well Bread pastry box"
            className="mt-1.5 min-h-11 w-full rounded-xl border border-parchment-200 bg-white px-3 text-sm"
          />
        </label>
        <label className="text-sm font-medium text-berry-900">
          Amount
          <input
            type="number"
            min={0}
            step={0.01}
            value={amount || ''}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="mt-1.5 min-h-11 w-full rounded-xl border border-parchment-200 bg-white px-3 tabular-nums"
          />
        </label>
        <label className="text-sm font-medium text-berry-900">
          Paid by
          <select
            value={payerId}
            onChange={(e) => setPayerId(e.target.value)}
            className="mt-1.5 min-h-11 w-full rounded-xl border border-parchment-200 bg-white px-3 text-sm"
          >
            {guests.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-3 flex min-h-11 items-center gap-3 text-sm text-berry-900">
        <input
          type="checkbox"
          checked={sundayPm}
          onChange={(e) => setSundayPm(e.target.checked)}
          className="h-5 w-5 rounded border-parchment-300"
        />
        Sunday PM item — exclude Claire &amp; Zach from split
      </label>

      <button
        type="button"
        onClick={submit}
        disabled={!desc.trim() || amount <= 0}
        className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-berry-800 px-4 text-sm font-semibold text-white disabled:opacity-40"
      >
        Add shared bill
      </button>

      <div className="mt-5 space-y-2">
        {sharedExpenses.length === 0 && (
          <p className="text-sm text-berry-700">No shared bills yet.</p>
        )}
        {sharedExpenses.map((expense) => {
          const payer = guests.find((g) => g.id === expense.payerId)
          return (
            <div
              key={expense.id}
              className="flex items-start justify-between gap-3 rounded-xl border border-parchment-200 bg-parchment-50 p-3"
            >
              <div>
                <p className="font-semibold text-berry-950">{expense.desc}</p>
                <p className="mt-1 text-sm text-berry-700">
                  {formatCurrencyExact(expense.amount)} · paid by {payer?.name ?? 'Guest'}
                  {expense.sundayPm ? ' · Sunday PM (early leavers excluded)' : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => deleteExpense(expense.id)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-berry-700"
                aria-label="Delete expense"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          )
        })}
      </div>

      <div className="mt-5 rounded-xl border border-parchment-200 bg-parchment-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-berry-700">Net settlement</p>
        <div className="mt-3 space-y-2">
          {settlements.map((line) => (
            <div key={line.participantId} className="flex items-center justify-between text-sm">
              <span className="font-medium text-berry-950">{line.name}</span>
              <span
                className={`tabular-nums font-semibold ${
                  line.net >= 0 ? 'text-vine-700' : 'text-berry-700'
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
  )
}
