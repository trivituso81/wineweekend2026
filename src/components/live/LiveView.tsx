import { NowAndNextCard } from './NowAndNextCard'
import { QuickPourLogger } from './QuickPourLogger'
import { ValleyLeafletMap } from './ValleyLeafletMap'

export function LiveView() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-berry-950">Live On-Site</h2>
        <p className="mt-1 text-sm text-berry-700">
          Concierge card, valley map hubs, and a 2-tap pour pad for spotty canyon service.
        </p>
      </div>

      <NowAndNextCard
        onOpenCheatSheet={() => undefined}
        onScrollToLogger={() => {
          document.getElementById('pour-logger')?.scrollIntoView({ behavior: 'smooth' })
        }}
      />

      <ValleyLeafletMap />
      <QuickPourLogger />
    </div>
  )
}
