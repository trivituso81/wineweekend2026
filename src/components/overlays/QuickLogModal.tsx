import { useEffect, useMemo, useState } from 'react'
import { X } from 'lucide-react'
import { VENUES, getVenueById } from '../../data'
import { useTripStore } from '../../store/useTripStore'

const TAGS = [
  'Bright Acid',
  'Crushed Red Berry',
  'Dark Plum & Blackberry',
  'White Pepper & Savory',
  'Saline & Mineral',
  'Silky Tannin',
  'Buy Bottle',
  'Club Contender',
] as const

export function QuickLogModal() {
  const open = useTripStore((s) => s.isQuickLogOpen)
  const prefill = useTripStore((s) => s.quickLogPrefill)
  const closeQuickLog = useTripStore((s) => s.closeQuickLog)
  const addLog = useTripStore((s) => s.addLog)
  const activeParticipantId = useTripStore((s) => s.activeParticipantId)
  const activeSheetVenueId = useTripStore((s) => s.activeSheetVenueId)

  const [venueId, setVenueId] = useState(VENUES[0]?.id ?? '')
  const [itemName, setItemName] = useState('')
  const [price, setPrice] = useState(0)
  const [rating, setRating] = useState(4)
  const [tags, setTags] = useState<string[]>([])
  const [bottlesBought, setBottlesBought] = useState(0)
  const [bottlePrice, setBottlePrice] = useState(0)
  const [note, setNote] = useState('')

  useEffect(() => {
    if (!open) return
    const nextVenue = prefill?.venueId ?? activeSheetVenueId ?? VENUES[0]?.id ?? ''
    setVenueId(nextVenue)
    setItemName(prefill?.itemName ?? '')
    setPrice(prefill?.price ?? 0)
    setRating(4)
    setTags([])
    setBottlesBought(0)
    setBottlePrice(0)
    setNote('')
  }, [open, prefill, activeSheetVenueId])

  const venue = getVenueById(venueId)
  const chips = useMemo(() => venue?.signatureItems ?? [], [venue])

  if (!open) return null

  const save = () => {
    if (!venue || !itemName.trim()) return
    addLog({
      venueId: venue.id,
      venueName: venue.name,
      itemName: itemName.trim(),
      price,
      rating,
      tags,
      bottlesBought,
      bottlePrice,
      note: note.trim(),
      participantId: activeParticipantId === 'all' ? 'group' : activeParticipantId,
    })
  }

  return (
    <div className="fixed inset-0 z-[55] flex items-end justify-center bg-slate-950/45 sm:items-center sm:p-6">
      <button type="button" className="absolute inset-0" aria-label="Close" onClick={closeQuickLog} />
      <div className="relative flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl">
        <div className="mx-auto mt-2 h-1.5 w-10 shrink-0 rounded-full bg-slate-300 sm:hidden" />
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">Log a pour</h2>
          <button
            type="button"
            onClick={closeQuickLog}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-500"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="safe-bottom-sheet flex-1 space-y-4 overflow-y-auto px-4 py-4">
          <label className="block text-sm font-semibold text-slate-800">
            Venue
            <select
              value={venueId}
              onChange={(e) => setVenueId(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 outline-none ring-pinot-500 focus:bg-white focus:ring-2"
            >
              {VENUES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </label>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              1-tap menu chips
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {chips.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    setItemName(item.name)
                    setPrice(item.price)
                  }}
                  className={`min-h-11 rounded-full px-3 text-left text-xs font-semibold ${
                    itemName === item.name
                      ? 'bg-pinot-800 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-800'
                  }`}
                >
                  {item.name}
                  {item.price > 0 ? ` · $${item.price}` : ''}
                </button>
              ))}
            </div>
          </div>

          <label className="block text-sm font-semibold text-slate-800">
            Item
            <input
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 outline-none ring-pinot-500 focus:bg-white focus:ring-2"
              placeholder="Wine or dish"
            />
          </label>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Berry rating</p>
            <div className="mt-2 grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  className={`min-h-[44px] rounded-xl text-sm font-bold ${
                    rating >= n ? 'bg-pinot-800 text-white' : 'border border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  {n}★
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() =>
                  setTags((prev) =>
                    prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
                  )
                }
                className={`min-h-10 rounded-full px-3 text-xs font-semibold ${
                  tags.includes(tag)
                    ? 'bg-pinot-100 text-pinot-900 ring-1 ring-pinot-300'
                    : 'border border-slate-200 bg-white text-slate-700'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2">
            <label className="text-xs font-semibold text-slate-700">
              Price
              <input
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-2 tabular-nums"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Bottles
              <input
                type="number"
                min={0}
                value={bottlesBought}
                onChange={(e) => setBottlesBought(Number(e.target.value))}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-2 tabular-nums"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Bottle $
              <input
                type="number"
                min={0}
                value={bottlePrice}
                onChange={(e) => setBottlePrice(Number(e.target.value))}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-2 tabular-nums"
              />
            </label>
          </div>

          <label className="block text-sm font-semibold text-slate-800">
            Note
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 outline-none ring-pinot-500 focus:bg-white focus:ring-2"
            />
          </label>

          <button
            type="button"
            onClick={save}
            disabled={!itemName.trim()}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-pinot-800 text-sm font-semibold text-white disabled:opacity-40"
          >
            Save pour
          </button>
        </div>
      </div>
    </div>
  )
}
