import { X } from 'lucide-react'
import { useTripStore } from '../../store/useTripStore'

export function ToastBanner() {
  const toastMessage = useTripStore((s) => s.toastMessage)
  const clearToast = useTripStore((s) => s.clearToast)

  if (!toastMessage) return null

  return (
    <div
      className="fixed bottom-4 left-1/2 z-[1000] flex max-w-[min(92vw,28rem)] -translate-x-1/2 items-center gap-3 rounded-xl border border-berry-200 bg-berry-950 px-4 py-3 text-sm text-parchment-50 shadow-lg"
      role="status"
    >
      <span className="flex-1">{toastMessage}</span>
      <button
        type="button"
        onClick={clearToast}
        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-parchment-200 hover:bg-berry-900"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
