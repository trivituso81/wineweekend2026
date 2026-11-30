import type { SyntheticEvent } from 'react'
import type { Venue } from '../types/trip'

export const HERO_TERRACE_IMAGE = '/images/hero-terrace.jpg'
export const AVA_VINES_IMAGE = '/images/autumn-vines.jpg'

const TERRACE = '/images/hero-terrace.jpg'
const VINES = '/images/autumn-vines.jpg'
const FLIGHT = '/images/tasting-flight.jpg'
const CULINARY = '/images/courtyard-food.jpg'
const CELLAR = '/images/barrel-cellar.jpg'
const TAVERN = '/images/tavern-bar.jpg'

const TERRACE_IDS = new Set([
  'presquile',
  'brave-and-maiden',
  'spear-vineyards',
  'peake-ranch',
  'melville',
])

const VINES_IDS = new Set([
  'grassini-tarantella',
  'dovecote',
  'andrew-murray',
  'babcock',
])

const FLIGHT_IDS = new Set([
  'horizon-cellars',
  'story-of-soil',
  'tribute-to-grace',
])

const CELLAR_IDS = new Set(['plenty-on-bell', 'firestone-walker', 'bodega-los-alamos'])

export function getVenueEditorialImage(venue: Venue): string {
  if (TERRACE_IDS.has(venue.id)) return TERRACE
  if (VINES_IDS.has(venue.id)) return VINES
  if (venue.category === 'los-olivos-winery' || FLIGHT_IDS.has(venue.id)) return FLIGHT
  if (venue.category === 'breakfast-lunch' || venue.id === 'nella-kitchen') return CULINARY
  if (CELLAR_IDS.has(venue.id)) return CELLAR
  return TAVERN
}

export function editorialImageFallback(event: SyntheticEvent<HTMLImageElement>) {
  const img = event.currentTarget
  img.onerror = null
  img.src =
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#4C0519"/><stop offset="1" stop-color="#181114"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`,
    )
}
