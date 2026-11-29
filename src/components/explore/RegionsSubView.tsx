import { AVA_DATA } from '../../data'

export function RegionsSubView() {
  return (
    <div className="space-y-3">
      <div className="surface-card border-l-4 border-l-pinot-700 p-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-pinot-800">
          Why this valley is unique
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          Santa Barbara&apos;s transverse ranges open east–west corridors to the Pacific, so cool
          marine air races inland through Santa Maria Valley and Sta. Rita Hills while Happy Canyon
          stays warmer farther east.
        </p>
      </div>
      {AVA_DATA.map((ava) => (
        <article key={ava.id} className="surface-card p-4">
          <h3 className="text-base font-bold tracking-tight text-slate-900">{ava.name}</h3>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            {ava.est}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{ava.blurb}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {ava.grapes.map((g) => (
              <span
                key={g}
                className="rounded-full bg-pinot-50 px-2.5 py-0.5 text-[11px] font-semibold text-pinot-800"
              >
                {g}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-500">Featured: {ava.featured.join(' · ')}</p>
        </article>
      ))}
    </div>
  )
}
