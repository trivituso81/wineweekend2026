import { useMemo, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { WINERY_VENUES } from '../../data'
import { clubBreakEven, formatCurrency } from '../../utils/calculations'

export function ClubRoiAdvisor() {
  const clubs = useMemo(() => WINERY_VENUES.filter((v) => v.wineClub), [])
  const [venueId, setVenueId] = useState(clubs[0]?.id ?? '')
  const [visits, setVisits] = useState(2)
  const [guests, setGuests] = useState(2)
  const [bottleSpend, setBottleSpend] = useState(400)

  const venue = clubs.find((v) => v.id === venueId) ?? clubs[0]
  const club = venue?.wineClub

  const calc = club && venue
    ? clubBreakEven({
        wineClub: club,
        tastingFeeNum: venue.tastingFeeNum,
        futureVisitsPerYear: visits,
        guestsInParty: guests,
        estimatedBottleSpend: bottleSpend,
      })
    : null

  if (!venue || !club || !calc) {
    return <p className="text-sm text-berry-700">No wine clubs available.</p>
  }

  return (
    <section className="rounded-2xl border border-parchment-200 bg-white/80 p-5">
      <h3 className="font-serif text-xl font-semibold text-berry-950">Should we join?</h3>
      <p className="mt-1 text-sm text-berry-700">
        Break-even advisor across all 17 wine clubs using complimentary tasting value + bottle discounts.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-sm font-medium text-berry-900 sm:col-span-2">
          Winery
          <select
            value={venue.id}
            onChange={(e) => setVenueId(e.target.value)}
            className="mt-1.5 min-h-11 w-full rounded-xl border border-parchment-200 bg-white px-3 text-sm"
          >
            {clubs.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-berry-900">
          Future visits / yr
          <input
            type="number"
            min={0}
            value={visits}
            onChange={(e) => setVisits(Number(e.target.value))}
            className="mt-1.5 min-h-11 w-full rounded-xl border border-parchment-200 bg-white px-3 tabular-nums"
          />
        </label>
        <label className="text-sm font-medium text-berry-900">
          Guests in party
          <input
            type="number"
            min={1}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="mt-1.5 min-h-11 w-full rounded-xl border border-parchment-200 bg-white px-3 tabular-nums"
          />
        </label>
      </div>

      <label className="mt-3 block text-sm font-medium text-berry-900">
        Estimated annual bottle spend at this winery
        <input
          type="number"
          min={0}
          step={25}
          value={bottleSpend}
          onChange={(e) => setBottleSpend(Number(e.target.value))}
          className="mt-1.5 min-h-11 w-full max-w-xs rounded-xl border border-parchment-200 bg-white px-3 tabular-nums"
        />
      </label>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Entry club / yr" value={formatCurrency(club.entryAnnualCost)} />
        <Stat label="Comp tasting value" value={formatCurrency(calc.compTastingValue)} />
        <Stat label="Discount savings" value={formatCurrency(calc.discountSavings)} />
        <Stat
          label="Net after value"
          value={formatCurrency(calc.netCostAfterValue)}
          accent={calc.netCostAfterValue <= 0}
        />
      </div>

      <div className="mt-5 space-y-3">
        {club.tiers.map((tier) => (
          <div key={tier.name} className="rounded-xl border border-oak-500/25 bg-amber-50/40 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold text-berry-950">{tier.name}</p>
              <p className="tabular-nums text-sm font-medium text-oak-600">{tier.cost}</p>
            </div>
            <p className="mt-1 text-sm text-berry-800">
              {tier.bottles} · {tier.discountPct}% off · {tier.compTastings}
            </p>
            <p className="mt-1 text-xs text-berry-700">{tier.perks}</p>
          </div>
        ))}
      </div>

      <a
        href={club.clubUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-vine-700 underline-offset-2 hover:underline"
      >
        Official signup
        <ExternalLink className="h-4 w-4" />
      </a>
    </section>
  )
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div className={`rounded-xl border p-4 ${accent ? 'border-vine-600 bg-emerald-50' : 'border-parchment-200 bg-parchment-50'}`}>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-berry-700/70">{label}</p>
      <p className="mt-1 font-serif text-xl font-semibold tabular-nums text-berry-950">{value}</p>
    </div>
  )
}
