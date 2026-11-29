import { useEffect, useMemo, useState } from 'react'
import { VENUES, getVenueById, LIVE_MOMENTS } from '../../data'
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

export function QuickPourLogger() {
  const liveMomentKey = useTripStore((s) => s.liveMomentKey)
  const activeParticipantId = useTripStore((s) => s.activeParticipantId)
  const addLog = useTripStore((s) => s.addLog)

  const momentVenueId =
    LIVE_MOMENTS.find((m) => m.key === liveMomentKey)?.venueId ?? VENUES[0]?.id ?? ''

  const [venueId, setVenueId] = useState(momentVenueId)
  const [itemName, setItemName] = useState('')
  const [price, setPrice] = useState(0)
  const [rating, setRating] = useState(4)
  const [tags, setTags] = useState<string[]>([])
  const [bottlesBought, setBottlesBought] = useState(0)
  const [bottlePrice, setBottlePrice] = useState(0)
  const [note, setNote] = useState('')

  useEffect(() => {
    setVenueId(momentVenueId)
    setItemName('')
    setPrice(0)
  }, [momentVenueId])

  const venue = getVenueById(venueId)
  const chips = useMemo(() => venue?.signatureItems ?? [], [venue])

  const toggleTag = (tag: string) => {
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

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
    setItemName('')
    setPrice(0)
    setRating(4)
    setTags([])
    setBottlesBought(0)
    setBottlePrice(0)
    setNote('')
  }

  return (
    <section
      id="pour-logger"
      className="scroll-mt-28 rounded-2xl border border-parchment-200 bg-white/80 p-5"
    >
      <h3 className="font-serif text-xl font-semibold text-berry-950">Quick pour logger</h3>
      <p className="mt-1 text-sm text-berry-700">
        Two taps: pick a venue chip, rate berries, save. Built for one-handed tasting bars.
      </p>

      <label className="mt-4 block text-sm font-medium text-berry-900">
        Venue
        <select
          value={venueId}
          onChange={(e) => {
            setVenueId(e.target.value)
            setItemName('')
            setPrice(0)
          }}
          className="mt-1.5 min-h-11 w-full rounded-xl border border-parchment-200 bg-white px-3 text-sm"
        >
          {VENUES.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-berry-700">
          1-tap signature picks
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
              className={`min-h-11 rounded-xl px-3 text-left text-xs font-semibold sm:text-sm ${
                itemName === item.name
                  ? 'bg-berry-800 text-white'
                  : 'border border-parchment-200 bg-parchment-50 text-berry-900'
              }`}
            >
              {item.name}
              {item.price > 0 ? ` · $${item.price}` : ''}
            </button>
          ))}
        </div>
      </div>

      <label className="mt-4 block text-sm font-medium text-berry-900">
        Item name
        <input
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          className="mt-1.5 min-h-11 w-full rounded-xl border border-parchment-200 bg-white px-3 text-sm"
          placeholder="Wine or dish"
        />
      </label>

      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-berry-700">Berry rating</p>
        <div className="mt-2 flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold ${
                rating >= n ? 'bg-berry-700 text-white' : 'border border-parchment-200 bg-white text-berry-700'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-berry-700">Palate & action tags</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => toggleTag(tag)}
              className={`min-h-11 rounded-xl px-3 text-xs font-semibold ${
                tags.includes(tag)
                  ? 'bg-berry-100 text-berry-900 ring-1 ring-berry-400'
                  : 'border border-parchment-200 bg-white text-berry-800'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="text-sm font-medium text-berry-900">
          Tasting price
          <input
            type="number"
            min={0}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="mt-1.5 min-h-11 w-full rounded-xl border border-parchment-200 bg-white px-3 tabular-nums"
          />
        </label>
        <label className="text-sm font-medium text-berry-900">
          Bottles bought
          <input
            type="number"
            min={0}
            value={bottlesBought}
            onChange={(e) => setBottlesBought(Number(e.target.value))}
            className="mt-1.5 min-h-11 w-full rounded-xl border border-parchment-200 bg-white px-3 tabular-nums"
          />
        </label>
        <label className="text-sm font-medium text-berry-900">
          Bottle price
          <input
            type="number"
            min={0}
            value={bottlePrice}
            onChange={(e) => setBottlePrice(Number(e.target.value))}
            className="mt-1.5 min-h-11 w-full rounded-xl border border-parchment-200 bg-white px-3 tabular-nums"
          />
        </label>
      </div>

      <label className="mt-4 block text-sm font-medium text-berry-900">
        Note
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          className="mt-1.5 w-full rounded-xl border border-parchment-200 bg-white px-3 py-2 text-sm"
          placeholder="Who loved it? Food pairing? Club pitch?"
        />
      </label>

      <button
        type="button"
        onClick={save}
        disabled={!itemName.trim()}
        className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-berry-800 px-4 text-sm font-semibold text-white disabled:opacity-40"
      >
        Save pour
      </button>
    </section>
  )
}
