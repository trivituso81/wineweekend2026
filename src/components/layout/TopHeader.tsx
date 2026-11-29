import { useState } from 'react'
import { Compass, Plus, Wine } from 'lucide-react'
import { useActiveParticipant, useTripStore } from '../../store/useTripStore'
import type { LifecycleMode } from '../../types/trip'
import { AddGuestModal } from './AddGuestModal'

const MODES: { id: LifecycleMode; label: string; short: string }[] = [
  { id: 'plan', label: '1. Plan & Explore', short: 'Plan' },
  { id: 'live', label: '2. Live On-Site', short: 'Live' },
  { id: 'retro', label: '3. Retrospect', short: 'Retro' },
]

export function TopHeader() {
  const activeMode = useTripStore((s) => s.activeMode)
  const setActiveMode = useTripStore((s) => s.setActiveMode)
  const participants = useTripStore((s) => s.participants)
  const activeParticipantId = useTripStore((s) => s.activeParticipantId)
  const setActiveParticipantId = useTripStore((s) => s.setActiveParticipantId)
  const tastingLogs = useTripStore((s) => s.tastingLogs)
  const participant = useActiveParticipant()
  const [guestOpen, setGuestOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-parchment-200/80 bg-parchment-50/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl berry-gradient text-white shadow-sm">
                <Compass className="h-5 w-5" aria-hidden />
              </div>
              <div className="min-w-0">
                <h1 className="truncate font-serif text-xl font-semibold tracking-tight text-berry-950 sm:text-2xl">
                  Crush &amp; Compass
                </h1>
                <p className="mt-0.5 inline-flex items-center rounded-full bg-parchment-100 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-berry-700">
                  Nov 27–29, 2026
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveMode('live')}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-berry-800 px-3 text-sm font-semibold text-white sm:hidden"
            >
              <Wine className="h-4 w-4" />
              Log Pour
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1 rounded-xl bg-parchment-100 p-1">
            {MODES.map((mode) => {
              const active = activeMode === mode.id
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveMode(mode.id)}
                  className={`relative min-h-11 rounded-lg px-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'bg-berry-800 text-white shadow-sm'
                      : 'text-berry-800 hover:bg-parchment-200/70'
                  }`}
                >
                  <span className="sm:hidden">{mode.short}</span>
                  <span className="hidden sm:inline">{mode.label}</span>
                  {mode.id === 'retro' && tastingLogs.length > 0 && (
                    <span
                      className={`ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] ${
                        active ? 'bg-white/20 text-white' : 'bg-berry-100 text-berry-800'
                      }`}
                    >
                      {tastingLogs.length}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="flex min-w-0 flex-1 items-center gap-2 text-sm text-berry-800 sm:flex-none">
              <span className="shrink-0 text-xs font-medium uppercase tracking-wide text-berry-700/70">
                Viewing as
              </span>
              <select
                value={activeParticipantId}
                onChange={(e) => setActiveParticipantId(e.target.value)}
                className="min-h-11 min-w-0 flex-1 rounded-xl border border-parchment-200 bg-white px-3 text-sm font-medium text-berry-900 outline-none ring-berry-500 focus:ring-2 sm:w-56"
              >
                {participants.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={() => setGuestOpen(true)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-parchment-200 bg-white px-3 text-sm font-semibold text-berry-800 hover:border-berry-300"
            >
              <Plus className="h-4 w-4" />
              Guest
            </button>
          </div>

          {participant.leavesEarlySun && (
            <div className="rounded-xl border border-amber-300/70 bg-amber-50 px-3 py-2.5 text-sm text-amber-950">
              <strong className="font-semibold">{participant.name}</strong> leaves after the 11:00 AM
              Grassini tasting. Sunday PM stops are dimmed and booked tasting baseline adjusts to{' '}
              <span className="font-semibold tabular-nums">$210</span> (vs $266 for full weekend).
            </div>
          )}
        </div>
      </header>

      <AddGuestModal open={guestOpen} onClose={() => setGuestOpen(false)} />
    </>
  )
}
