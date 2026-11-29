import { useState } from 'react'
import { X } from 'lucide-react'
import { useTripStore } from '../../store/useTripStore'

interface AddGuestModalProps {
  open: boolean
  onClose: () => void
}

export function AddGuestModal({ open, onClose }: AddGuestModalProps) {
  const addParticipant = useTripStore((s) => s.addParticipant)
  const [name, setName] = useState('')
  const [leavesEarlySun, setLeavesEarlySun] = useState(false)

  if (!open) return null

  const submit = () => {
    if (!name.trim()) return
    addParticipant(name, leavesEarlySun)
    setName('')
    setLeavesEarlySun(false)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[900] flex items-end justify-center bg-berry-950/45 p-4 sm:items-center">
      <button type="button" className="absolute inset-0 cursor-default" aria-label="Close" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-2xl border border-parchment-200 bg-parchment-50 p-5 shadow-xl">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-semibold text-berry-900">Add Guest</h2>
            <p className="mt-1 text-sm text-berry-700/80">Partners or family joining the weekend.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-berry-700 hover:bg-parchment-100"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <label className="block text-sm font-medium text-berry-900">
          Name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-parchment-200 bg-white px-3 py-3 text-base outline-none ring-berry-500 focus:ring-2"
            placeholder="Guest name"
            autoFocus
          />
        </label>

        <label className="mt-4 flex min-h-11 items-center gap-3 text-sm text-berry-800">
          <input
            type="checkbox"
            checked={leavesEarlySun}
            onChange={(e) => setLeavesEarlySun(e.target.checked)}
            className="h-5 w-5 rounded border-parchment-300 text-berry-700"
          />
          Leaves early Sunday (after Grassini)
        </label>

        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 flex-1 rounded-xl border border-parchment-200 bg-white px-4 text-sm font-medium text-berry-800"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            disabled={!name.trim()}
            className="min-h-11 flex-1 rounded-xl bg-berry-800 px-4 text-sm font-semibold text-white disabled:opacity-40"
          >
            Add Guest
          </button>
        </div>
      </div>
    </div>
  )
}
