import { useRef, useState } from 'react'
import { Copy, Download, Trash2, Upload } from 'lucide-react'
import { useActiveParticipant, useTripStore } from '../../store/useTripStore'
import { copyTextWithFallback } from '../../utils/maps'

export function MemoryWallAndSync() {
  const memoryNotes = useTripStore((s) => s.memoryNotes)
  const tastingLogs = useTripStore((s) => s.tastingLogs)
  const addMemory = useTripStore((s) => s.addMemory)
  const deleteMemory = useTripStore((s) => s.deleteMemory)
  const exportTripState = useTripStore((s) => s.exportTripState)
  const importTripState = useTripStore((s) => s.importTripState)
  const showToast = useTripStore((s) => s.showToast)
  const participants = useTripStore((s) => s.participants)
  const participant = useActiveParticipant()
  const [text, setText] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const authorId = participant.role === 'guest' ? participant.id : 'group'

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
      'Crush & Compass — Santa Ynez Wine Weekend Recap',
      'Nov 27–29, 2026',
      '',
      `Top-rated pours (${favorites.length}):`,
      ...(favorites.length ? favorites : ['(none logged yet)']),
      '',
      `Bottles brought home: ${bottles}`,
      '',
      'Memories:',
      ...(memories.length ? memories : ['(add a highlight on the Memory Wall)']),
    ].join('\n')

    const ok = await copyTextWithFallback(recap)
    showToast(ok ? 'Group-chat recap copied' : 'Could not copy recap')
  }

  const downloadJson = () => {
    const blob = new Blob([exportTripState()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'crush-compass-trip.json'
    a.click()
    URL.revokeObjectURL(url)
    showToast('Trip JSON exported')
  }

  const onImportFile = async (file: File | null) => {
    if (!file) return
    const json = await file.text()
    importTripState(json)
  }

  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-parchment-200 bg-white/80 p-5">
        <h3 className="font-serif text-xl font-semibold text-berry-950">Memory wall</h3>
        <p className="mt-1 text-sm text-berry-700">Weekend quotes and highlight moments.</p>

        <label className="mt-4 block text-sm font-medium text-berry-900">
          New highlight
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            className="mt-1.5 w-full rounded-xl border border-parchment-200 bg-white px-3 py-2 text-sm"
            placeholder="The terrace wind at Presqu'ile… Melville's picnic lawn…"
          />
        </label>
        <button
          type="button"
          onClick={() => {
            addMemory(text, authorId)
            setText('')
          }}
          disabled={!text.trim()}
          className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-berry-800 px-4 text-sm font-semibold text-white disabled:opacity-40"
        >
          Save memory
        </button>

        <div className="mt-4 space-y-3">
          {memoryNotes.map((note) => {
            const author = participants.find((p) => p.id === note.authorId)?.name ?? 'Guest'
            return (
              <article
                key={note.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-parchment-200 bg-parchment-50 p-3"
              >
                <div>
                  <p className="text-sm leading-relaxed text-berry-950">“{note.text}”</p>
                  <p className="mt-1 text-xs font-medium text-berry-700">— {author}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteMemory(note.id)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-berry-700"
                  aria-label="Delete memory"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </article>
            )
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-parchment-200 bg-white/80 p-5">
        <h3 className="font-serif text-xl font-semibold text-berry-950">Sync &amp; share</h3>
        <p className="mt-1 text-sm text-berry-700">
          Copy a group-chat recap or merge logs after everyone gets home.
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <button
            type="button"
            onClick={copyRecap}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-vine-600 px-3 text-sm font-semibold text-white"
          >
            <Copy className="h-4 w-4" />
            Copy Group-Chat Recap
          </button>
          <button
            type="button"
            onClick={downloadJson}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-parchment-200 bg-white px-3 text-sm font-semibold text-berry-800"
          >
            <Download className="h-4 w-4" />
            Export Trip JSON
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-parchment-200 bg-white px-3 text-sm font-semibold text-berry-800"
          >
            <Upload className="h-4 w-4" />
            Import JSON
          </button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => onImportFile(e.target.files?.[0] ?? null)}
        />
      </div>
    </section>
  )
}
