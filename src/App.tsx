import { FloatingMobileDock } from './components/layout/FloatingMobileDock'
import { AppHeader } from './components/layout/AppHeader'
import { GuestRosterSheet } from './components/layout/GuestRosterSheet'
import { ToastBanner } from './components/layout/ToastBanner'
import { ExploreTab } from './components/explore/ExploreTab'
import { MapTab } from './components/map/MapTab'
import { NotesAndClubsTab } from './components/notes/NotesAndClubsTab'
import { QuickLogModal } from './components/overlays/QuickLogModal'
import { VenueSheet } from './components/overlays/VenueSheet'
import { ScheduleTab } from './components/schedule/ScheduleTab'
import { useTripStore } from './store/useTripStore'

export default function App() {
  const activeTab = useTripStore((s) => s.activeTab)

  return (
    <div className="flex min-h-svh flex-col">
      <AppHeader />
      <main className="main-safe-pb mx-auto w-full max-w-6xl flex-1 px-3.5 pt-4 sm:px-6 sm:pt-6">
        {activeTab === 'schedule' && <ScheduleTab />}
        {activeTab === 'explore' && <ExploreTab />}
        {activeTab === 'map' && <MapTab />}
        {activeTab === 'notes' && <NotesAndClubsTab />}
      </main>
      <FloatingMobileDock />
      <VenueSheet />
      <QuickLogModal />
      <GuestRosterSheet />
      <ToastBanner />
    </div>
  )
}
