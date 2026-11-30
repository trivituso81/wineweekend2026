import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type {
  LifecycleMode,
  MemoryNote,
  NotesSegment,
  Participant,
  PersistedTripState,
  PlanSubtab,
  PrimaryTab,
  QuickLogPrefill,
  SharedExpense,
  TastingLog,
  VenueSheetTab,
} from '../types/trip'

const STORAGE_KEY = 'syv_wine_weekend_v2'

const DEFAULT_PARTICIPANTS: Participant[] = [
  { id: 'all', name: 'All Guests', leavesEarlySun: false, role: 'group' },
  { id: 'claire', name: 'Claire', leavesEarlySun: true, role: 'organizer' },
  { id: 'zach', name: 'Zach', leavesEarlySun: true, role: 'organizer' },
  { id: 'debi', name: 'Debi', leavesEarlySun: false, role: 'organizer' },
  { id: 'mara', name: 'Mara', leavesEarlySun: false, role: 'organizer' },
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
        // ignore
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
  addGuestsBulk: (commaSeparatedNames: string, leavesEarlySun: boolean) => void
  setActiveMode: (mode: LifecycleMode) => void
  setActivePlanSubtab: (subtab: PlanSubtab) => void
  setActiveTab: (tab: PrimaryTab) => void
  setScheduleDay: (day: string) => void
  setNotesSegment: (segment: NotesSegment) => void
  setActiveParticipantId: (id: string) => void
  setTotalGroupHeadcount: (n: number) => void
  toggleShortlist: (venueId: string) => void
  setSelectedHubId: (hubId: string) => void
  setLiveMomentKey: (key: string) => void
  setDossierVenueId: (id: string | null) => void
  openVenueSheet: (id: string, tab?: VenueSheetTab) => void
  closeVenueSheet: () => void
  setActiveSheetTab: (tab: VenueSheetTab) => void
  openQuickLog: (prefill?: QuickLogPrefill | null) => void
  closeQuickLog: () => void
  openGuestRoster: () => void
  closeGuestRoster: () => void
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
      activeTab: 'schedule',
      scheduleDay: 'Fri 11/27',
      notesSegment: 'journal',
      activeParticipantId: 'all',
      totalGroupHeadcount: 8,
      shortlistIds: [],
      selectedHubId: 'los_olivos',
      liveMomentKey: 'fri-morning',
      tastingLogs: [],
      sharedExpenses: [],
      memoryNotes: [],
      dossierVenueId: null,
      activeSheetVenueId: null,
      activeSheetTab: 'overview',
      isQuickLogOpen: false,
      isGuestRosterOpen: false,
      quickLogPrefill: null,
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
          totalGroupHeadcount: Math.max(
            state.totalGroupHeadcount,
            state.participants.filter((p) => p.id !== 'all').length + 1,
          ),
        }))
        get().showToast(`Added ${trimmed}`)
      },

      addGuestsBulk: (commaSeparatedNames, leavesEarlySun) => {
        const names = commaSeparatedNames
          .split(/[,;\n]+/)
          .map((n) => n.trim())
          .filter(Boolean)
        if (names.length === 0) return
        const existing = new Set(
          get()
            .participants.filter((p) => p.id !== 'all')
            .map((p) => p.name.toLowerCase()),
        )
        const added: Participant[] = []
        for (const name of names) {
          if (existing.has(name.toLowerCase())) continue
          existing.add(name.toLowerCase())
          added.push({
            id: uid('guest'),
            name,
            leavesEarlySun,
            role: 'guest',
          })
        }
        if (added.length === 0) {
          get().showToast('No new names to add')
          return
        }
        set((state) => {
          const participants = [...state.participants, ...added]
          return {
            participants,
            totalGroupHeadcount: Math.max(
              state.totalGroupHeadcount,
              participants.filter((p) => p.id !== 'all').length,
            ),
            activeParticipantId: added[0]?.id ?? state.activeParticipantId,
          }
        })
        get().showToast(`Added ${added.length} guest${added.length === 1 ? '' : 's'}`)
      },

      setActiveMode: (mode) => set({ activeMode: mode }),
      setActivePlanSubtab: (subtab) => set({ activePlanSubtab: subtab }),
      setActiveTab: (tab) => set({ activeTab: tab }),
      setScheduleDay: (day) => set({ scheduleDay: day }),
      setNotesSegment: (segment) => set({ notesSegment: segment }),
      setActiveParticipantId: (id) => {
        if (id === '__add__') {
          set({ isGuestRosterOpen: true })
          return
        }
        set({ activeParticipantId: id })
      },
      setTotalGroupHeadcount: (n) => set({ totalGroupHeadcount: Math.max(2, Math.min(40, n)) }),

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
        get().showToast(shortlisted ? 'Saved' : 'Removed from saved')
      },

      setSelectedHubId: (hubId) => set({ selectedHubId: hubId }),
      setLiveMomentKey: (key) => set({ liveMomentKey: key }),
      setDossierVenueId: (id) => set({ activeSheetVenueId: id, dossierVenueId: id }),

      openVenueSheet: (id, tab = 'overview') =>
        set({ activeSheetVenueId: id, dossierVenueId: id, activeSheetTab: tab }),
      closeVenueSheet: () => set({ activeSheetVenueId: null, dossierVenueId: null }),
      setActiveSheetTab: (tab) => set({ activeSheetTab: tab }),

      openQuickLog: (prefill = null) => set({ isQuickLogOpen: true, quickLogPrefill: prefill }),
      closeQuickLog: () => set({ isQuickLogOpen: false, quickLogPrefill: null }),
      openGuestRoster: () => set({ isGuestRosterOpen: true }),
      closeGuestRoster: () => set({ isGuestRosterOpen: false }),

      addLog: (log) => {
        const entry: TastingLog = {
          ...log,
          id: uid('log'),
          createdAt: new Date().toISOString(),
        }
        set((state) => ({
          tastingLogs: [entry, ...state.tastingLogs],
          isQuickLogOpen: false,
          quickLogPrefill: null,
        }))
        get().showToast(`Logged ${log.itemName}`)
      },

      deleteLog: (id) => {
        set((state) => ({ tastingLogs: state.tastingLogs.filter((l) => l.id !== id) }))
        get().showToast('Pour removed')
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
        }, 2600)
      },

      clearToast: () => set({ toastMessage: null }),

      importTripState: (json) => {
        try {
          const parsed = JSON.parse(json) as Partial<PersistedTripState>
          set({
            participants: parsed.participants ?? get().participants,
            activeTab: parsed.activeTab ?? get().activeTab,
            scheduleDay: parsed.scheduleDay ?? get().scheduleDay,
            notesSegment: parsed.notesSegment ?? get().notesSegment,
            activeParticipantId: parsed.activeParticipantId ?? get().activeParticipantId,
            totalGroupHeadcount: parsed.totalGroupHeadcount ?? get().totalGroupHeadcount,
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
          get().showToast('Could not import JSON')
          return false
        }
      },

      exportTripState: () => {
        const state = get()
        const payload: PersistedTripState = {
          participants: state.participants,
          activeMode: state.activeMode,
          activePlanSubtab: state.activePlanSubtab,
          activeTab: state.activeTab,
          scheduleDay: state.scheduleDay,
          notesSegment: state.notesSegment,
          activeParticipantId: state.activeParticipantId,
          totalGroupHeadcount: state.totalGroupHeadcount,
          shortlistIds: state.shortlistIds,
          selectedHubId: state.selectedHubId,
          liveMomentKey: state.liveMomentKey,
          tastingLogs: state.tastingLogs,
          sharedExpenses: state.sharedExpenses,
          memoryNotes: state.memoryNotes,
          dossierVenueId: null,
          activeSheetVenueId: null,
          activeSheetTab: 'overview',
          isQuickLogOpen: false,
          isGuestRosterOpen: false,
          quickLogPrefill: null,
        }
        return JSON.stringify(payload, null, 2)
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => safeLocalStorage()),
      partialize: (state) => ({
        participants: state.participants.map((p) =>
          p.id === 'all' ? { ...p, name: 'All Guests' } : p,
        ),
        activeTab: state.activeTab,
        scheduleDay: state.scheduleDay,
        notesSegment: state.notesSegment,
        activeParticipantId: state.activeParticipantId,
        totalGroupHeadcount: state.totalGroupHeadcount,
        shortlistIds: state.shortlistIds,
        selectedHubId: state.selectedHubId,
        liveMomentKey: state.liveMomentKey,
        tastingLogs: state.tastingLogs,
        sharedExpenses: state.sharedExpenses,
        memoryNotes: state.memoryNotes,
      }),
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<PersistedTripState>
        return {
          ...current,
          ...p,
          participants: (p.participants ?? current.participants).map((guest) => {
            if (guest.id === 'all') return { ...guest, name: 'All Guests', role: 'group' as const }
            if (['claire', 'zach', 'debi', 'mara'].includes(guest.id)) {
              return { ...guest, role: 'organizer' as const }
            }
            return guest
          }),
          totalGroupHeadcount: p.totalGroupHeadcount ?? current.totalGroupHeadcount,
        }
      },
    },
  ),
)

export function useActiveParticipant(): Participant {
  return useTripStore((s) => {
    return s.participants.find((p) => p.id === s.activeParticipantId) ?? s.participants[0]
  })
}
