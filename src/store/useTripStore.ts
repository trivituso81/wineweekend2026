import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type {
  LifecycleMode,
  MemoryNote,
  Participant,
  PersistedTripState,
  PlanSubtab,
  SharedExpense,
  TastingLog,
} from '../types/trip'

const STORAGE_KEY = 'syv_crush_compass_v1'

const DEFAULT_PARTICIPANTS: Participant[] = [
  { id: 'all', name: 'All Guests (Group View)', leavesEarlySun: false, role: 'group' },
  { id: 'claire', name: 'Claire', leavesEarlySun: true, role: 'guest' },
  { id: 'zach', name: 'Zach', leavesEarlySun: true, role: 'guest' },
  { id: 'debi', name: 'Debi', leavesEarlySun: false, role: 'guest' },
  { id: 'mara', name: 'Mara', leavesEarlySun: false, role: 'guest' },
]

function safeLocalStorage() {
  return {
    getItem(name: string) {
      try {
        return localStorage.getItem(name)
      } catch {
        return null
      }
    },
    setItem(name: string, value: string) {
      try {
        localStorage.setItem(name, value)
      } catch {
        // ignore quota / private mode errors
      }
    },
    removeItem(name: string) {
      try {
        localStorage.removeItem(name)
      } catch {
        // ignore
      }
    },
  }
}

function uid(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
}

interface TripStore extends PersistedTripState {
  toastMessage: string | null
  addParticipant: (name: string, leavesEarlySun: boolean) => void
  setActiveMode: (mode: LifecycleMode) => void
  setActivePlanSubtab: (subtab: PlanSubtab) => void
  setActiveParticipantId: (id: string) => void
  toggleShortlist: (venueId: string) => void
  setSelectedHubId: (hubId: string) => void
  setLiveMomentKey: (key: string) => void
  setDossierVenueId: (id: string | null) => void
  addLog: (log: Omit<TastingLog, 'id' | 'createdAt'>) => void
  deleteLog: (id: string) => void
  addExpense: (expense: Omit<SharedExpense, 'id' | 'createdAt'>) => void
  deleteExpense: (id: string) => void
  addMemory: (text: string, authorId: string) => void
  deleteMemory: (id: string) => void
  showToast: (message: string) => void
  clearToast: () => void
  importTripState: (json: string) => boolean
  exportTripState: () => string
}

export const useTripStore = create<TripStore>()(
  persist(
    (set, get) => ({
      participants: DEFAULT_PARTICIPANTS,
      activeMode: 'plan',
      activePlanSubtab: 'schedule',
      activeParticipantId: 'all',
      shortlistIds: [],
      selectedHubId: 'los_olivos',
      liveMomentKey: 'fri-morning',
      tastingLogs: [],
      sharedExpenses: [],
      memoryNotes: [],
      dossierVenueId: null,
      toastMessage: null,

      addParticipant: (name, leavesEarlySun) => {
        const trimmed = name.trim()
        if (!trimmed) return
        const participant: Participant = {
          id: uid('guest'),
          name: trimmed,
          leavesEarlySun,
          role: 'guest',
        }
        set((state) => ({
          participants: [...state.participants, participant],
          activeParticipantId: participant.id,
        }))
        get().showToast(`Added ${trimmed} to the guest list`)
      },

      setActiveMode: (mode) => set({ activeMode: mode }),
      setActivePlanSubtab: (subtab) => set({ activePlanSubtab: subtab }),
      setActiveParticipantId: (id) => set({ activeParticipantId: id }),

      toggleShortlist: (venueId) => {
        set((state) => {
          const exists = state.shortlistIds.includes(venueId)
          return {
            shortlistIds: exists
              ? state.shortlistIds.filter((id) => id !== venueId)
              : [...state.shortlistIds, venueId],
          }
        })
        const shortlisted = get().shortlistIds.includes(venueId)
        get().showToast(shortlisted ? 'Saved to shortlist' : 'Removed from shortlist')
      },

      setSelectedHubId: (hubId) => set({ selectedHubId: hubId }),
      setLiveMomentKey: (key) => set({ liveMomentKey: key }),
      setDossierVenueId: (id) => set({ dossierVenueId: id }),

      addLog: (log) => {
        const entry: TastingLog = {
          ...log,
          id: uid('log'),
          createdAt: new Date().toISOString(),
        }
        set((state) => ({ tastingLogs: [entry, ...state.tastingLogs] }))
        get().showToast(`Logged ${log.itemName}`)
      },

      deleteLog: (id) => {
        set((state) => ({ tastingLogs: state.tastingLogs.filter((l) => l.id !== id) }))
        get().showToast('Pour removed from journal')
      },

      addExpense: (expense) => {
        const entry: SharedExpense = {
          ...expense,
          id: uid('exp'),
          createdAt: new Date().toISOString(),
        }
        set((state) => ({ sharedExpenses: [entry, ...state.sharedExpenses] }))
        get().showToast('Shared bill added')
      },

      deleteExpense: (id) => {
        set((state) => ({ sharedExpenses: state.sharedExpenses.filter((e) => e.id !== id) }))
        get().showToast('Bill removed')
      },

      addMemory: (text, authorId) => {
        const trimmed = text.trim()
        if (!trimmed) return
        const note: MemoryNote = {
          id: uid('mem'),
          text: trimmed,
          authorId,
          createdAt: new Date().toISOString(),
        }
        set((state) => ({ memoryNotes: [note, ...state.memoryNotes] }))
        get().showToast('Memory saved')
      },

      deleteMemory: (id) => {
        set((state) => ({ memoryNotes: state.memoryNotes.filter((m) => m.id !== id) }))
        get().showToast('Memory removed')
      },

      showToast: (message) => {
        set({ toastMessage: message })
        window.setTimeout(() => {
          if (get().toastMessage === message) set({ toastMessage: null })
        }, 2800)
      },

      clearToast: () => set({ toastMessage: null }),

      importTripState: (json) => {
        try {
          const parsed = JSON.parse(json) as Partial<PersistedTripState>
          set({
            participants: parsed.participants ?? get().participants,
            activeMode: parsed.activeMode ?? get().activeMode,
            activePlanSubtab: parsed.activePlanSubtab ?? get().activePlanSubtab,
            activeParticipantId: parsed.activeParticipantId ?? get().activeParticipantId,
            shortlistIds: parsed.shortlistIds ?? get().shortlistIds,
            selectedHubId: parsed.selectedHubId ?? get().selectedHubId,
            liveMomentKey: parsed.liveMomentKey ?? get().liveMomentKey,
            tastingLogs: parsed.tastingLogs ?? get().tastingLogs,
            sharedExpenses: parsed.sharedExpenses ?? get().sharedExpenses,
            memoryNotes: parsed.memoryNotes ?? get().memoryNotes,
          })
          get().showToast('Trip data imported')
          return true
        } catch {
          get().showToast('Could not import JSON — check the file format')
          return false
        }
      },

      exportTripState: () => {
        const state = get()
        const payload: PersistedTripState = {
          participants: state.participants,
          activeMode: state.activeMode,
          activePlanSubtab: state.activePlanSubtab,
          activeParticipantId: state.activeParticipantId,
          shortlistIds: state.shortlistIds,
          selectedHubId: state.selectedHubId,
          liveMomentKey: state.liveMomentKey,
          tastingLogs: state.tastingLogs,
          sharedExpenses: state.sharedExpenses,
          memoryNotes: state.memoryNotes,
          dossierVenueId: null,
        }
        return JSON.stringify(payload, null, 2)
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => safeLocalStorage()),
      partialize: (state) => ({
        participants: state.participants,
        activeMode: state.activeMode,
        activePlanSubtab: state.activePlanSubtab,
        activeParticipantId: state.activeParticipantId,
        shortlistIds: state.shortlistIds,
        selectedHubId: state.selectedHubId,
        liveMomentKey: state.liveMomentKey,
        tastingLogs: state.tastingLogs,
        sharedExpenses: state.sharedExpenses,
        memoryNotes: state.memoryNotes,
      }),
    },
  ),
)

export function useActiveParticipant(): Participant {
  return useTripStore((s) => {
    return s.participants.find((p) => p.id === s.activeParticipantId) ?? s.participants[0]
  })
}
