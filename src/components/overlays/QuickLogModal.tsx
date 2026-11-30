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
  const [rating, setRating] = useState(5)
  const [tags, setTags] = useState<string[]>([])
  const [bottlesBought, setBottlesBought] = useState(0)
  const [bottlePrice, setBottlePrice] = useState(0)
  const [note, setNote] = useState('')

  useEffect(() => {
    if (!open) return
    setVenueId(prefill?.venueId ?? activeSheetVenueId ?? VENUES[0]?.id ?? '')
    setItemName(prefill?.itemName ?? '')
    setPrice(prefill?.price ?? 0)
    setRating(5)
    setTags([])
    setBottlesBought(0)
    setBottlePrice(0)
    setNote('')
  }, [open, prefill, activeSheetVenueId])

  const venue = getVenueById(venueId)
  const chips = useMemo(() => venue?.signatureItems ?? [], [venue])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[55] flex items-end justify-center bg-obsidian-900/45 sm:items-center sm:p-6">
      <button type="button" className="absolute inset-0" aria-label="Close" onClick={closeQuickLog} />
      <div className="relative flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-[30px] border border-stone-900/10 bg-[#FAF7F2] shadow-2xl sm:rounded-[28px]">
        <div className="mx-auto mt-2 h-1.5 w-10 shrink-0 rounded-full bg-stone-300 sm:hidden" />
        <div className="flex items-center justify-between gap-3 border-b border-stone-900/5 px-4 py-3">
          <h2 className="font-display text-3xl font-bold tracking-tight text-obsidian-900">
            Log a pour
          </h2>
          <button
            type="button"
            onClick={closeQuickLog}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-stone-500 shadow-sm"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="safe-bottom-sheet flex-1 space-y-4 overflow-y-auto px-4 py-4">
          <label className="block text-sm font-semibold text-obsidian-900">
            Venue
            <select
              value={venueId}
              onChange={(e) => setVenueId(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-stone-200 bg-white px-3"
            >
              {VENUES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </label>

          <div className="flex flex-wrap gap-2">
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
                    ? 'btn-pinot-luxe'
                    : 'border border-stone-200 bg-white text-obsidian-900'
                }`}
              >
                {item.name}
                {item.price > 0 ? ` · $${item.price}` : ''}
              </button>
            ))}
          </div>

          <label className="block text-sm font-semibold text-obsidian-900">
            Item
            <input
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-stone-200 bg-white px-3"
              placeholder="Wine or dish"
            />
          </label>

          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                className={`min-h-[44px] rounded-2xl text-sm font-bold ${
                  rating >= n ? 'btn-pinot-luxe' : 'border border-stone-200 bg-white text-stone-600'
                }`}
              >
                {n}★
              </button>
            ))}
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
                    : 'border border-stone-200 bg-white text-stone-700'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2">
            <NumberField label="Price" value={price} onChange={setPrice} />
            <NumberField label="Bottles" value={bottlesBought} onChange={setBottlesBought} />
            <NumberField label="Bottle $" value={bottlePrice} onChange={setBottlePrice} />
          </div>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            placeholder="Note"
            className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2"
          />

          <button
            type="button"
            onClick={() => {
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
            }}
            disabled={!itemName.trim()}
            className="btn-pinot-luxe inline-flex min-h-[48px] w-full items-center justify-center rounded-full text-sm font-semibold disabled:opacity-40"
          >
            Save pour
          </button>
        </div>
      </div>
    </div>
  )
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (n: number) => void
}) {
  return (
    <label className="text-xs font-semibold text-stone-700">
      {label}
      <input
        type="number"
        min={0}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 min-h-[44px] w-full rounded-2xl border border-stone-200 bg-white px-2 tabular-nums"
      />
    </label>
  )
}
