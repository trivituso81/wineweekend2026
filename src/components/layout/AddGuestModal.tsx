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
    <div className="fixed inset-0 z-[55] flex items-end justify-center bg-slate-950/40 sm:items-center sm:p-6">
      <button type="button" className="absolute inset-0" aria-label="Close" onClick={onClose} />
      <div className="safe-bottom-sheet relative w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-5 shadow-2xl sm:rounded-2xl">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300 sm:hidden" />
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">Add Guest</h2>
            <p className="mt-1 text-sm text-slate-500">Partners or family joining the weekend.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-500"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <label className="block text-sm font-semibold text-slate-800">
          Name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 outline-none ring-pinot-500 focus:bg-white focus:ring-2"
            placeholder="Guest name"
            autoFocus
          />
        </label>
        <label className="mt-4 flex min-h-11 items-center gap-3 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={leavesEarlySun}
            onChange={(e) => setLeavesEarlySun(e.target.checked)}
            className="h-5 w-5 rounded border-slate-300 text-pinot-800"
          />
          Leaves early Sunday (after Grassini)
        </label>
        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 flex-1 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            disabled={!name.trim()}
            className="min-h-11 flex-1 rounded-xl bg-pinot-800 px-4 text-sm font-semibold text-white disabled:opacity-40"
          >
            Add Guest
          </button>
        </div>
      </div>
    </div>
  )
}
