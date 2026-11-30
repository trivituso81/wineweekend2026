export type LifecycleMode = 'plan' | 'live' | 'retro'
export type PlanSubtab = 'schedule' | 'directory' | 'terroir' | 'clubs'

export type PrimaryTab = 'schedule' | 'explore' | 'map' | 'notes'
export type NotesSegment = 'journal' | 'clubs' | 'split'
export type VenueSheetTab = 'overview' | 'menu' | 'club' | 'story'

export type VenueCategory =
  | 'scheduled-winery'
  | 'estate-winery'
  | 'los-olivos-winery'
  | 'breakfast-lunch'
  | 'scheduled-dinner'
  | 'brewery'
  | 'cocktail-bar'

export interface SignatureItem {
  name: string
  price: number
  note: string
}

export interface WineClubTier {
  name: string
  bottles: string
  cost: string
  discountPct: number
  compTastings: string
  perks: string
}

export interface WineClubInfo {
  summary: string
  shipmentsPerYear: number
  entryAnnualCost: number
  maxDiscountPct: number
  compGuests: number
  tiers: WineClubTier[]
  clubUrl: string
}

export interface ExternalLink {
  label: string
  url: string
}

export interface Venue {
  id: string
  name: string
  category: VenueCategory
  categoryLabel: string
  scheduledDay: string
  scheduledTime: string
  slotOrder: number
  town: string
  ava: string
  hubId: string
  address: string
  phone: string
  hours: string
  reservationPolicy: string
  walkInFriendly: boolean
  priceLabel: string
  tastingFeeNum: number
  waiverRule: string
  bottleRange: string
  foundersAndTeam: string
  groundsAndVibe: string
  historyAndFarming: string
  varietals: string[]
  signatureItems: SignatureItem[]
  proTips: string
  wineClub: WineClubInfo | null
  links: ExternalLink[]
}

export interface MapHub {
  id: string
  num: number
  name: string
  lat: number
  lng: number
  days: string[]
  corridor: string
  summary: string
}

export interface AvaProfile {
  id: string
  name: string
  est: string
  climate: string
  soils: string
  grapes: string[]
  featured: string[]
  url: string
  blurb: string
}

export interface LiveMoment {
  key: string
  headline: string
  venueId: string
  nextLabel: string
  checklist: string[]
}

export interface Participant {
  id: string
  name: string
  leavesEarlySun: boolean
  role: 'group' | 'guest' | 'organizer'
}

export interface TastingLog {
  id: string
  venueId: string
  venueName: string
  itemName: string
  price: number
  rating: number
  tags: string[]
  bottlesBought: number
  bottlePrice: number
  note: string
  participantId: string
  createdAt: string
}

export interface SharedExpense {
  id: string
  desc: string
  amount: number
  payerId: string
  sundayPm: boolean
  createdAt: string
}

export interface MemoryNote {
  id: string
  text: string
  authorId: string
  createdAt: string
}

export interface QuickLogPrefill {
  venueId?: string
  itemName?: string
  price?: number
}

export interface PersistedTripState {
  participants: Participant[]
  activeMode: LifecycleMode
  activePlanSubtab: PlanSubtab
  activeTab: PrimaryTab
  scheduleDay: string
  notesSegment: NotesSegment
  activeParticipantId: string
  totalGroupHeadcount: number
  shortlistIds: string[]
  selectedHubId: string
  liveMomentKey: string
  tastingLogs: TastingLog[]
  sharedExpenses: SharedExpense[]
  memoryNotes: MemoryNote[]
  dossierVenueId: string | null
  activeSheetVenueId: string | null
  activeSheetTab: VenueSheetTab
  isQuickLogOpen: boolean
  isGuestRosterOpen: boolean
  quickLogPrefill: QuickLogPrefill | null
}
