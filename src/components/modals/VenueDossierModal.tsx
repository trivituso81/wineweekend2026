import { ExternalLink, MapPin, Navigation, Star, Wine, X } from 'lucide-react'
import { getVenueById } from '../../data'
import { useTripStore } from '../../store/useTripStore'
import { appleMapsDirectionsUrl, googleMapsDirectionsUrl } from '../../utils/maps'

export function VenueDossierModal() {
  const dossierVenueId = useTripStore((s) => s.dossierVenueId)
  const setDossierVenueId = useTripStore((s) => s.setDossierVenueId)
  const shortlistIds = useTripStore((s) => s.shortlistIds)
  const toggleShortlist = useTripStore((s) => s.toggleShortlist)
  const setActiveMode = useTripStore((s) => s.setActiveMode)
  const showToast = useTripStore((s) => s.showToast)

  if (!dossierVenueId) return null
  const venue = getVenueById(dossierVenueId)
  if (!venue) return null

  const shortlisted = shortlistIds.includes(venue.id)

  const logPourHere = () => {
    setDossierVenueId(null)
    setActiveMode('live')
    showToast(`Logger ready for ${venue.name}`)
  }

  return (
    <div className="fixed inset-0 z-[800] flex items-end justify-center bg-berry-950/50 sm:items-center sm:p-6">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close dossier"
        onClick={() => setDossierVenueId(null)}
      />
      <div className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-parchment-200 bg-parchment-50 shadow-2xl sm:rounded-3xl">
        <div className="berry-gradient shrink-0 px-5 pb-5 pt-4 text-white">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide">
                {venue.categoryLabel}
              </span>
              <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide">
                {venue.ava}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDossierVenueId(null)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <h2 className="font-serif text-2xl font-semibold leading-tight sm:text-3xl">{venue.name}</h2>
          <p className="mt-2 flex items-start gap-2 text-sm text-white/85">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            {venue.address}
          </p>
          {(venue.scheduledDay !== 'Flexible' || venue.scheduledTime) && (
            <p className="mt-2 text-sm font-medium text-oak-500">
              {venue.scheduledDay}
              {venue.scheduledTime && venue.scheduledTime !== 'Flexible' ? ` · ${venue.scheduledTime}` : ''}
            </p>
          )}
        </div>

        <div className="custom-scrollbar flex-1 space-y-5 overflow-y-auto px-5 py-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <InfoBlock label="Pricing" value={venue.priceLabel} />
            <InfoBlock label="Fee waiver" value={venue.waiverRule} />
            <InfoBlock label="Hours" value={venue.hours} />
            <InfoBlock label="Reservations" value={venue.reservationPolicy} />
            <InfoBlock label="Bottle / menu range" value={venue.bottleRange} />
            <InfoBlock
              label="Walk-ins"
              value={venue.walkInFriendly ? 'Walk-in friendly' : 'Reservation preferred / booked'}
            />
          </div>

          <section>
            <h3 className="font-serif text-lg font-semibold text-berry-900">Grounds & Architecture</h3>
            <p className="mt-2 text-sm leading-relaxed text-berry-900/80">{venue.groundsAndVibe}</p>
          </section>

          <section>
            <h3 className="font-serif text-lg font-semibold text-berry-900">Founders & Farming</h3>
            <p className="mt-1 text-sm font-medium text-vine-700">{venue.foundersAndTeam}</p>
            <p className="mt-2 text-sm leading-relaxed text-berry-900/80">{venue.historyAndFarming}</p>
          </section>

          {venue.varietals.length > 0 && (
            <section>
              <h3 className="font-serif text-lg font-semibold text-berry-900">Varietals</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {venue.varietals.map((v) => (
                  <span
                    key={v}
                    className="rounded-full bg-berry-100 px-3 py-1 text-xs font-semibold text-berry-800"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </section>
          )}

          <section>
            <h3 className="font-serif text-lg font-semibold text-berry-900">Signature Wines & Menu</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {venue.signatureItems.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-parchment-200 bg-white p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-berry-950">{item.name}</p>
                    {item.price > 0 && (
                      <span className="shrink-0 tabular-nums text-sm font-semibold text-oak-600">
                        ${item.price}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-berry-700/80">{item.note}</p>
                </div>
              ))}
            </div>
          </section>

          {venue.wineClub && (
            <section>
              <h3 className="font-serif text-lg font-semibold text-berry-900">Wine Club</h3>
              <p className="mt-1 text-sm text-berry-800/80">{venue.wineClub.summary}</p>
              <div className="mt-3 space-y-3">
                {venue.wineClub.tiers.map((tier) => (
                  <div
                    key={tier.name}
                    className="rounded-xl border border-oak-500/30 bg-gradient-to-br from-white to-amber-50/40 p-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-berry-950">{tier.name}</p>
                      <p className="tabular-nums text-sm font-medium text-oak-600">{tier.cost}</p>
                    </div>
                    <p className="mt-1 text-xs text-berry-800">
                      {tier.bottles} · {tier.discountPct}% off · {tier.compTastings}
                    </p>
                    <p className="mt-1 text-xs text-berry-700/75">{tier.perks}</p>
                  </div>
                ))}
              </div>
              <a
                href={venue.wineClub.clubUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-vine-700 underline-offset-2 hover:underline"
              >
                Official club signup
                <ExternalLink className="h-4 w-4" />
              </a>
            </section>
          )}

          <div className="rounded-xl border border-berry-200 bg-berry-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-berry-700">Insider Pro-Tip</p>
            <p className="mt-1 text-sm leading-relaxed text-berry-900">{venue.proTips}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            {venue.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-parchment-200 bg-white px-3 text-sm font-medium text-berry-800"
              >
                {link.label}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid shrink-0 gap-2 border-t border-parchment-200 bg-white/90 p-4 sm:grid-cols-3">
          <a
            href={googleMapsDirectionsUrl(venue.address)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-vine-600 px-3 text-sm font-semibold text-white"
          >
            <Navigation className="h-4 w-4" />
            GPS Directions
          </a>
          <button
            type="button"
            onClick={() => toggleShortlist(venue.id)}
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-semibold ${
              shortlisted
                ? 'bg-berry-100 text-berry-800'
                : 'border border-parchment-200 bg-parchment-50 text-berry-800'
            }`}
          >
            <Star className={`h-4 w-4 ${shortlisted ? 'fill-berry-700' : ''}`} />
            {shortlisted ? 'Shortlisted' : 'Save to Shortlist'}
          </button>
          <button
            type="button"
            onClick={logPourHere}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-berry-800 px-3 text-sm font-semibold text-white"
          >
            <Wine className="h-4 w-4" />
            Log Pour Here
          </button>
          <a
            href={appleMapsDirectionsUrl(venue.address)}
            target="_blank"
            rel="noreferrer"
            className="sr-only"
          >
            Apple Maps
          </a>
        </div>
      </div>
    </div>
  )
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-parchment-200 bg-white p-3">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-berry-700/70">{label}</p>
      <p className="mt-1 text-sm leading-snug text-berry-950">{value}</p>
    </div>
  )
}
