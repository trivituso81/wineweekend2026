import { useState } from 'react'
import { AddGuestModal } from './components/layout/AddGuestModal'
import { AppHeader } from './components/layout/AppHeader'
import { MobileBottomNav } from './components/layout/MobileBottomNav'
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
  const [guestOpen, setGuestOpen] = useState(false)

  return (
    <div className="flex min-h-svh flex-col">
      <AppHeader onAddGuest={() => setGuestOpen(true)} />
      <main className="main-safe-pb mx-auto w-full max-w-6xl flex-1 px-3.5 pt-4 sm:px-6 sm:pt-5 md:pb-8">
        {activeTab === 'schedule' && <ScheduleTab />}
        {activeTab === 'explore' && <ExploreTab />}
        {activeTab === 'map' && <MapTab />}
        {activeTab === 'notes' && <NotesAndClubsTab />}
      </main>
      <MobileBottomNav />
      <VenueSheet />
      <QuickLogModal />
      <AddGuestModal open={guestOpen} onClose={() => setGuestOpen(false)} />
      <ToastBanner />
    </div>
  )
}
