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
import { ExternalLink } from 'lucide-react'
import { WINERY_VENUES } from '../../data'
import { useActiveParticipant } from '../../store/useTripStore'
import {
  bookedTastingBaseline,
  clubBreakEven,
  formatCurrency,
  weekendBudgetTotal,
} from '../../utils/calculations'

export function UnifiedClubsAndBudget() {
  const participant = useActiveParticipant()
  const [excludeSundayPm, setExcludeSundayPm] = useState(participant.leavesEarlySun)
  const [extraTastings, setExtraTastings] = useState(35)
  const [bottlesBudget, setBottlesBudget] = useState(110)
  const [mealsBudget, setMealsBudget] = useState(125)
  const [miscBudget, setMiscBudget] = useState(20)

  const clubs = useMemo(() => WINERY_VENUES.filter((v) => v.wineClub), [])
  const [venueId, setVenueId] = useState(clubs[0]?.id ?? '')
  const [visits, setVisits] = useState(2)
  const [guests, setGuests] = useState(2)
  const [bottleSpend, setBottleSpend] = useState(400)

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

  const venue = clubs.find((v) => v.id === venueId) ?? clubs[0]
  const club = venue?.wineClub
  const calc =
    club && venue
      ? clubBreakEven({
          wineClub: club,
          tastingFeeNum: venue.tastingFeeNum,
          futureVisitsPerYear: visits,
          guestsInParty: guests,
          estimatedBottleSpend: bottleSpend,
        })
      : null

  const chartData = useMemo(
    () =>
      clubs
        .map((v) => {
          const short =
            typeof window !== 'undefined' && window.innerWidth < 480
              ? v.name.replace(/ Winery| Cellars| Estate| Vineyards| Family Vineyards| Wine/g, '').slice(0, 14)
              : v.name.replace(/ Winery| Cellars| Estate| Vineyards| Family Vineyards/g, '')
          return {
            name: short,
            annual: v.wineClub!.entryAnnualCost,
          }
        })
        .sort((a, b) => a.annual - b.annual),
    [clubs],
  )

  return (
    <div className="space-y-5">
      <section className="surface-card p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-obsidian-900">Personal budget</h3>
            <p className="mt-0.5 text-xs text-stone-500">Viewing as {participant.name}</p>
          </div>
          <span className="text-2xl font-bold tabular-nums text-pinot-800">{formatCurrency(total)}</span>
        </div>
        <label className="mt-3 flex min-h-11 items-center gap-3 text-sm text-stone-700">
          <input
            type="checkbox"
            checked={excludeSundayPm}
            onChange={(e) => setExcludeSundayPm(e.target.checked)}
            className="h-4 w-4 rounded text-pinot-800"
          />
          Exclude Sunday PM · baseline {formatCurrency(booked)}
        </label>
        <div className="mt-4 space-y-3">
          <Slider label="Extra tastings" value={extraTastings} onChange={setExtraTastings} max={150} />
          <Slider label="Bottles" value={bottlesBudget} onChange={setBottlesBudget} max={600} />
          <Slider label="Meals" value={mealsBudget} onChange={setMealsBudget} max={300} />
          <Slider label="Misc" value={miscBudget} onChange={setMiscBudget} max={150} />
        </div>
      </section>

      {venue && club && calc && (
        <section className="surface-card p-4">
          <h3 className="font-display text-2xl font-bold tracking-tight text-obsidian-900">Wine Club ROI</h3>
          <label className="mt-3 block text-xs font-semibold text-stone-700">
            Winery
            <select
              value={venue.id}
              onChange={(e) => setVenueId(e.target.value)}
              className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold"
            >
              {clubs.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </label>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <label className="text-[11px] font-semibold text-stone-600">
              Visits / Yr
              <input
                type="number"
                min={0}
                value={visits}
                onChange={(e) => setVisits(Number(e.target.value))}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-200 bg-slate-50 px-2 tabular-nums"
              />
            </label>
            <label className="text-[11px] font-semibold text-stone-600">
              Party Size
              <input
                type="number"
                min={1}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-200 bg-slate-50 px-2 tabular-nums"
              />
            </label>
            <label className="text-[11px] font-semibold text-stone-600">
              Wine $ / Yr
              <input
                type="number"
                min={0}
                value={bottleSpend}
                onChange={(e) => setBottleSpend(Number(e.target.value))}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-200 bg-slate-50 px-2 tabular-nums"
              />
            </label>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <MiniStat label="Entry / yr" value={formatCurrency(club.entryAnnualCost)} />
            <MiniStat label="Comp tastings" value={formatCurrency(calc.compTastingValue)} />
            <MiniStat label="Discount $" value={formatCurrency(calc.discountSavings)} />
            <MiniStat
              label="Net after value"
              value={formatCurrency(calc.netCostAfterValue)}
              good={calc.netCostAfterValue <= 0}
            />
          </div>
          <a
            href={club.clubUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-pinot-800"
          >
            Official signup
            <ExternalLink className="h-4 w-4" />
          </a>
        </section>
      )}

      <section className="surface-card p-4">
        <h3 className="font-display text-2xl font-bold tracking-tight text-obsidian-900">Club entry annual spend</h3>
        <div className="mt-3 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ top: 4, right: 12, left: 8, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="name" width={88} tick={{ fontSize: 10 }} />
              <Tooltip
                formatter={(value) => formatCurrency(Number(value ?? 0))}
                contentStyle={{ borderRadius: 12, borderColor: '#E2E8F0' }}
              />
              <Bar dataKey="annual" fill="#9F1239" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="font-display text-2xl font-bold tracking-tight text-obsidian-900">17-winery club matrix</h3>

        {/* Mobile stacked cards */}
        <div className="space-y-3 md:hidden">
          {clubs.map((v) => {
            const c = v.wineClub!
            const top = c.tiers[c.tiers.length - 1]
            return (
              <article key={v.id} className="surface-card p-4">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-semibold text-stone-900">{v.name}</h4>
                  <span className="shrink-0 text-sm font-bold tabular-nums text-pinot-800">
                    {formatCurrency(c.entryAnnualCost)}/yr
                  </span>
                </div>
                <p className="mt-1 text-xs text-stone-500">
                  Max {c.maxDiscountPct}% off · {c.compGuests} comp guests · {c.shipmentsPerYear}x/yr
                </p>
                <p className="mt-2 text-xs text-stone-600">
                  Top tier: {top.name} · {top.cost}
                </p>
                <a
                  href={c.clubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex min-h-10 items-center text-xs font-semibold text-pinot-800"
                >
                  Club link →
                </a>
              </article>
            )
          })}
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-stone-500">
              <tr>
                <th className="px-3 py-3 font-semibold">Winery</th>
                <th className="px-3 py-3 font-semibold">Entry / yr</th>
                <th className="px-3 py-3 font-semibold">Max off</th>
                <th className="px-3 py-3 font-semibold">Comp guests</th>
                <th className="px-3 py-3 font-semibold">Top tier</th>
              </tr>
            </thead>
            <tbody>
              {clubs.map((v) => {
                const c = v.wineClub!
                const top = c.tiers[c.tiers.length - 1]
                return (
                  <tr key={v.id} className="border-t border-slate-200">
                    <td className="px-3 py-3 font-medium text-stone-900">{v.name}</td>
                    <td className="px-3 py-3 tabular-nums">{formatCurrency(c.entryAnnualCost)}</td>
                    <td className="px-3 py-3 tabular-nums">{c.maxDiscountPct}%</td>
                    <td className="px-3 py-3 tabular-nums">{c.compGuests}</td>
                    <td className="px-3 py-3 text-stone-600">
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
    <label className="block text-sm text-stone-800">
      <span className="flex items-center justify-between gap-2">
        <span className="font-medium">{label}</span>
        <span className="font-semibold tabular-nums text-pinot-800">{formatCurrency(value)}</span>
      </span>
      <input
        type="range"
        min={0}
        max={max}
        step={5}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-2 w-full accent-pinot-800"
      />
    </label>
  )
}

function MiniStat({
  label,
  value,
  good,
}: {
  label: string
  value: string
  good?: boolean
}) {
  return (
    <div className={`rounded-xl border p-3 ${good ? 'border-emerald-300 bg-emerald-50' : 'border-slate-200 bg-slate-50'}`}>
      <p className="text-[10px] font-semibold uppercase tracking-wide text-stone-500">{label}</p>
      <p className="mt-0.5 text-sm font-bold tabular-nums text-stone-900">{value}</p>
    </div>
  )
}
