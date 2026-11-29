import type { Venue } from '../types/trip'
import { DINING_AND_DRINK_VENUES } from './diningAndDrinks'
import { WINERY_VENUES } from './wineries'

export { AVA_DATA, MAP_HUBS } from './avasAndHubs'
export { DINING_AND_DRINK_VENUES } from './diningAndDrinks'
export { LIVE_MOMENTS } from './liveMoments'
export { WINERY_VENUES } from './wineries'

export const VENUES: Venue[] = [...WINERY_VENUES, ...DINING_AND_DRINK_VENUES]

export function getVenueById(id: string): Venue | undefined {
  return VENUES.find((venue) => venue.id === id)
}

export function getVenuesByHub(hubId: string): Venue[] {
  return VENUES.filter((venue) => venue.hubId === hubId)
}

export function getWineryVenues(): Venue[] {
  return WINERY_VENUES
}
