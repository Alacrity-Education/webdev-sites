import { DAYS } from '@/hours/dates'

/** [0, 2, 4] gives "luni, miercuri, vineri"; three or more days in a row give "luni–vineri". */
export const daysText = (days: number[]) =>
  days.length > 2 && days.every((d, i) => !i || d === days[i - 1]! + 1)
    ? `${DAYS[days[0]!]}–${DAYS[days.at(-1)!]}`
    : days.map((d) => DAYS[d]).join(', ')

/** Lower case, without diacritics: "Băltărețu" and "baltaretu" match. */
export const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
