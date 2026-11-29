import { useEffect, useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { WINERY_VENUES } from '../../data'
import { useActiveParticipant } from '../../store/useTripStore'
import {
  bookedTastingBaseline,
  formatCurrency,
  weekendBudgetTotal,
} from '../../utils/calculations'

export function BudgetAndClubMatrix() {
  const participant = useActiveParticipant()
  const [excludeSundayPm, setExcludeSundayPm] = useState(participant.leavesEarlySun)
  const [extraTastings, setExtraTastings] = useState(60)
  const [bottlesBudget, setBottlesBudget] = useState(200)
  const [mealsBudget, setMealsBudget] = useState(120)
  const [miscBudget, setMiscBudget] = useState(40)
  const [clubQuery, setClubQuery] = useState('')

  useEffect(() => {
    setExcludeSundayPm(participant.leavesEarlySun)
  }, [participant.id, participant.leavesEarlySun])

  const booked = bookedTastingBaseline(excludeSundayPm)
  const total = weekendBudgetTotal({
    leavesEarlySun: excludeSundayPm,
    extraTastings,
    bottlesBudget,
    mealsBudget,
    miscBudget,
  })

  const chartData = useMemo(
    () =>
      WINERY_VENUES.filter((v) => v.wineClub)
        .map((v) => ({
          name: v.name.replace(/ Winery| Cellars| Estate| Vineyards| Family Vineyards/g, ''),
          annual: v.wineClub!.entryAnnualCost,
          discount: v.wineClub!.maxDiscountPct,
        }))
        .sort((a, b) => a.annual - b.annual),
    [],
  )

  const clubRows = useMemo(() => {
    const q = clubQuery.trim().toLowerCase()
    return WINERY_VENUES.filter((v) => v.wineClub).filter((v) => {
      if (!q) return true
      return (
        v.name.toLowerCase().includes(q) ||
        v.wineClub!.tiers.some((t) => t.name.toLowerCase().includes(q))
      )
    })
  }, [clubQuery])

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-parchment-200 bg-white/80 p-5">
        <h3 className="font-serif text-xl font-semibold text-berry-950">Personal trip budget</h3>
        <p className="mt-1 text-sm text-berry-700">
          Viewing as <strong>{participant.name}</strong>. Booked tastings auto-sync with Sunday PM
          departure.
        </p>

        <label className="mt-4 flex min-h-11 items-center gap-3 text-sm text-berry-900">
          <input
            type="checkbox"
            checked={excludeSundayPm}
            onChange={(e) => setExcludeSundayPm(e.target.checked)}
            className="h-5 w-5 rounded border-parchment-300"
          />
          Exclude Sunday PM stops (Brave &amp; Maiden + La Tequila) — baseline {formatCurrency(booked)}
        </label>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Slider
            label="Extra / walk-in tastings"
            value={extraTastings}
            onChange={setExtraTastings}
            max={300}
          />
          <Slider label="Bottles to bring home" value={bottlesBudget} onChange={setBottlesBudget} max={600} />
          <Slider label="Meals & snacks" value={mealsBudget} onChange={setMealsBudget} max={400} />
          <Slider label="Misc / merch" value={miscBudget} onChange={setMiscBudget} max={200} />
        </div>

        <div className="mt-5 rounded-xl berry-gradient px-4 py-4 text-white">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/70">Estimated personal total</p>
          <p className="mt-1 font-serif text-3xl font-semibold tabular-nums">{formatCurrency(total)}</p>
          <p className="mt-1 text-sm text-white/80">
            Includes {formatCurrency(booked)} booked tastings
            {excludeSundayPm ? ' (early Sunday departure)' : ' (full weekend)'}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-parchment-200 bg-white/80 p-5">
        <h3 className="font-serif text-xl font-semibold text-berry-950">Wine club entry annual spend</h3>
        <p className="mt-1 text-sm text-berry-700">Entry-tier annual cost across all 17 winery clubs.</p>
        <div className="mt-4 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 48 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EDE3D5" />
              <XAxis dataKey="name" angle={-35} textAnchor="end" interval={0} tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip
                formatter={(value) => formatCurrency(Number(value ?? 0))}
                contentStyle={{
                  borderRadius: 12,
                  borderColor: '#EDE3D5',
                  background: '#FCFAF7',
                }}
              />
              <Bar dataKey="annual" fill="#751F42" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="rounded-2xl border border-parchment-200 bg-white/80 p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl font-semibold text-berry-950">17-winery club matrix</h3>
            <p className="mt-1 text-sm text-berry-700">Tiers, discounts, and complimentary tasting perks.</p>
          </div>
          <input
            value={clubQuery}
            onChange={(e) => setClubQuery(e.target.value)}
            placeholder="Filter clubs…"
            className="min-h-11 w-full max-w-xs rounded-xl border border-parchment-200 bg-white px-3 text-sm sm:w-56"
          />
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-parchment-100 text-xs uppercase tracking-wide text-berry-700">
              <tr>
                <th className="px-3 py-3 font-semibold">Winery</th>
                <th className="px-3 py-3 font-semibold">Entry / yr</th>
                <th className="px-3 py-3 font-semibold">Max off</th>
                <th className="px-3 py-3 font-semibold">Comp guests</th>
                <th className="px-3 py-3 font-semibold">Top tier</th>
              </tr>
            </thead>
            <tbody>
              {clubRows.map((venue) => {
                const club = venue.wineClub!
                const top = club.tiers[club.tiers.length - 1]
                return (
                  <tr key={venue.id} className="border-t border-parchment-200">
                    <td className="px-3 py-3 font-medium text-berry-950">{venue.name}</td>
                    <td className="px-3 py-3 tabular-nums text-berry-900">
                      {formatCurrency(club.entryAnnualCost)}
                    </td>
                    <td className="px-3 py-3 tabular-nums text-berry-900">{club.maxDiscountPct}%</td>
                    <td className="px-3 py-3 tabular-nums text-berry-900">{club.compGuests}</td>
                    <td className="px-3 py-3 text-berry-800">
                      {top.name} · {top.cost}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

function Slider({
  label,
  value,
  onChange,
  max,
}: {
  label: string
  value: number
  onChange: (n: number) => void
  max: number
}) {
  return (
    <label className="block text-sm text-berry-900">
      <span className="flex items-center justify-between gap-2">
        <span className="font-medium">{label}</span>
        <span className="tabular-nums font-semibold text-oak-600">{formatCurrency(value)}</span>
      </span>
      <input
        type="range"
        min={0}
        max={max}
        step={10}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-berry-700"
      />
    </label>
  )
}
