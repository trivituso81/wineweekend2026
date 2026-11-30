import { X } from 'lucide-react'
import { useTripStore } from '../../store/useTripStore'

export function ToastBanner() {
  const toastMessage = useTripStore((s) => s.toastMessage)
  const clearToast = useTripStore((s) => s.clearToast)

  if (!toastMessage) return null

  return (
    <div
      className="fixed bottom-28 left-1/2 z-[60] flex max-w-[min(92vw,24rem)] -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-obsidian-900/95 px-4 py-3 text-sm text-white shadow-xl backdrop-blur-xl md:bottom-6"
      role="status"
    >
      <span className="flex-1">{toastMessage}</span>
      <button
        type="button"
        onClick={clearToast}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white/80"
        aria-label="Dismiss"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
