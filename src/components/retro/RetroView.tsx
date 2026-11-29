import { ClubRoiAdvisor } from './ClubRoiAdvisor'
import { ExpenseSplitter } from './ExpenseSplitter'
import { MemoryWallAndSync } from './MemoryWallAndSync'
import { TastingJournal } from './TastingJournal'

export function RetroView() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-berry-950">Home Retrospect</h2>
        <p className="mt-1 text-sm text-berry-700">
          Journal favorites, club ROI, settle tabs, and share the weekend recap.
        </p>
      </div>

      <TastingJournal />
      <ClubRoiAdvisor />
      <ExpenseSplitter />
      <MemoryWallAndSync />
    </div>
  )
}
