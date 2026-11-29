import type { Participant, SharedExpense, Venue, WineClubInfo } from '../types/trip'

export const BOOKED_TASTING_FULL = 266
export const BOOKED_TASTING_EARLY = 210

export function bookedTastingBaseline(leavesEarlySun: boolean): number {
  return leavesEarlySun ? BOOKED_TASTING_EARLY : BOOKED_TASTING_FULL
}

export function weekendBudgetTotal(options: {
  leavesEarlySun: boolean
  extraTastings: number
  bottlesBudget: number
  mealsBudget: number
  miscBudget: number
}): number {
  return (
    bookedTastingBaseline(options.leavesEarlySun) +
    options.extraTastings +
    options.bottlesBudget +
    options.mealsBudget +
    options.miscBudget
  )
}

export function clubBreakEven(options: {
  wineClub: WineClubInfo
  tastingFeeNum: number
  futureVisitsPerYear: number
  guestsInParty: number
  estimatedBottleSpend: number
}): {
  compTastingValue: number
  discountSavings: number
  totalAnnualValue: number
  netCostAfterValue: number
} {
  const { wineClub, tastingFeeNum, futureVisitsPerYear, guestsInParty, estimatedBottleSpend } =
    options
  const compGuests = Math.min(guestsInParty, wineClub.compGuests)
  const compTastingValue = futureVisitsPerYear * compGuests * tastingFeeNum
  const discountSavings = estimatedBottleSpend * (wineClub.maxDiscountPct / 100)
  const totalAnnualValue = compTastingValue + discountSavings
  const netCostAfterValue = wineClub.entryAnnualCost - totalAnnualValue
  return { compTastingValue, discountSavings, totalAnnualValue, netCostAfterValue }
}

export interface SettlementLine {
  participantId: string
  name: string
  paid: number
  share: number
  net: number
}

export function splitExpenses(
  expenses: SharedExpense[],
  participants: Participant[],
): SettlementLine[] {
  const guests = participants.filter((p) => p.role === 'guest')
  if (guests.length === 0) return []

  const paid = new Map<string, number>()
  const share = new Map<string, number>()
  for (const guest of guests) {
    paid.set(guest.id, 0)
    share.set(guest.id, 0)
  }

  for (const expense of expenses) {
    paid.set(expense.payerId, (paid.get(expense.payerId) ?? 0) + expense.amount)
    const splitAmong = expense.sundayPm
      ? guests.filter((g) => !g.leavesEarlySun)
      : guests
    if (splitAmong.length === 0) continue
    const each = expense.amount / splitAmong.length
    for (const guest of splitAmong) {
      share.set(guest.id, (share.get(guest.id) ?? 0) + each)
    }
  }

  return guests.map((guest) => {
    const paidAmt = paid.get(guest.id) ?? 0
    const shareAmt = share.get(guest.id) ?? 0
    return {
      participantId: guest.id,
      name: guest.name,
      paid: paidAmt,
      share: shareAmt,
      net: paidAmt - shareAmt,
    }
  })
}

export function isSundayPmVenue(venue: Venue): boolean {
  return venue.scheduledDay === 'Sun 11/29' && /PM/i.test(venue.scheduledTime)
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatCurrencyExact(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}
