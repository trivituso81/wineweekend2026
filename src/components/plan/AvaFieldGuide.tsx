import { Wind } from 'lucide-react'
import { AVA_DATA } from '../../data'

export function AvaFieldGuide() {
  return (
    <div className="space-y-5">
      <article className="overflow-hidden rounded-2xl border border-parchment-200 bg-gradient-to-br from-vine-700 to-berry-900 text-white">
        <div className="p-5 sm:p-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
            <Wind className="h-3.5 w-3.5" />
            Transverse Ranges
          </div>
          <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight">
            East–west valleys funnel Pacific wind into Santa Barbara wine country
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/85">
            Unlike most California AVAs that run north–south, Santa Barbara&apos;s transverse
            mountains open corridors straight to the ocean. Cool marine air races inland through
            Santa Maria Valley and Sta. Rita Hills, while Happy Canyon stays warmer farther east —
            which is why Pinot thrives near Lompoc and Cabernet ripens near Grassini.
          </p>
        </div>
      </article>

      <div className="grid gap-4 md:grid-cols-2">
        {AVA_DATA.map((ava) => (
          <article
            key={ava.id}
            className="rounded-2xl border border-parchment-200 bg-white/80 p-5"
          >
            <h3 className="font-serif text-xl font-semibold text-berry-950">{ava.name}</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-vine-700">
              {ava.est}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-berry-900/85">{ava.blurb}</p>
            <dl className="mt-4 space-y-2 text-sm">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-berry-700/70">
                  Climate
                </dt>
                <dd className="text-berry-900">{ava.climate}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-berry-700/70">
                  Soils
                </dt>
                <dd className="text-berry-900">{ava.soils}</dd>
              </div>
            </dl>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {ava.grapes.map((g) => (
                <span
                  key={g}
                  className="rounded-full bg-berry-100 px-2.5 py-0.5 text-[11px] font-semibold text-berry-800"
                >
                  {g}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-berry-700">
              Featured: {ava.featured.join(' · ')}
            </p>
            <a
              href={ava.url}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-vine-700 underline-offset-2 hover:underline"
            >
              Learn more
            </a>
          </article>
        ))}
      </div>
    </div>
  )
}
