import { AVA_DATA } from '../../data'
import { AVA_VINES_IMAGE, editorialImageFallback } from '../../utils/venueVisuals'

export function RegionsSubView() {
  return (
    <div className="space-y-4">
      <section className="relative min-h-[200px] overflow-hidden rounded-[26px] shadow-lg">
        <img
          src={AVA_VINES_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          onError={editorialImageFallback}
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="relative p-5 sm:p-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-pinot-100">
            Transverse Ranges
          </p>
          <h3 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
            Why this valley is unique
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85">
            East–west corridors funnel Pacific wind inland — cool Pinot country near Lompoc,
            warmer Bordeaux estates toward Happy Canyon.
          </p>
        </div>
      </section>

      {AVA_DATA.map((ava) => (
        <article key={ava.id} className="surface-card p-5">
          <h3 className="font-display text-2xl font-bold tracking-tight text-obsidian-900">
            {ava.name}
          </h3>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-stone-500">
            {ava.est}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">{ava.blurb}</p>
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
          <p className="mt-3 text-xs text-stone-500">Featured: {ava.featured.join(' · ')}</p>
        </article>
      ))}
    </div>
  )
}
