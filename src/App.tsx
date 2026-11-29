import { TopHeader } from './components/layout/TopHeader'
import { ToastBanner } from './components/layout/ToastBanner'
import { VenueDossierModal } from './components/modals/VenueDossierModal'
import { LiveView } from './components/live/LiveView'
import { PlanView } from './components/plan/PlanView'
import { RetroView } from './components/retro/RetroView'
import { useTripStore } from './store/useTripStore'

export default function App() {
  const activeMode = useTripStore((s) => s.activeMode)

  return (
    <div className="min-h-svh">
      <TopHeader />
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {activeMode === 'plan' && <PlanView />}
        {activeMode === 'live' && <LiveView />}
        {activeMode === 'retro' && <RetroView />}
      </main>
      <VenueDossierModal />
      <ToastBanner />
    </div>
  )
}
