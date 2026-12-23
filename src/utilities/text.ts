import { DAYS } from '@/hours/dates'
import type { Slot } from '@/types'

/** Lower case, without diacritics: "Glicozilată" and "glicozilata" match. */
export const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)

/** 1 analiză, 2 analize, 20 de analize */
export const count = (n: number, one: string, many: string) => {
  const r = n % 100
  return n === 1 ? `1 ${one}` : `${n} ${n > 0 && (r === 0 || r > 19) ? 'de ' : ''}${many}`
}

/** Everyday words that lists of tests write differently: "sânge" finds "sanguin", "hemo…", "serică", "glicemie". Without diacritics. */
const BLOOD = ['sang', 'hemo', 'hemato', 'seric', 'emie']
export const alternatives = (word: string) => (/^sang(e|ele|elui)?$/.test(word) ? BLOOD : [word])

/** [0, 2, 4] gives "luni, miercuri, vineri"; three or more days in a row give "luni–vineri". */
const daysText = (days: number[]) =>
  days.length > 2 && days.every((d, i) => !i || d === days[i - 1]! + 1)
    ? `${DAYS[days[0]!]}–${DAYS[days.at(-1)!]}`
    : days.map((d) => DAYS[d]).join(', ')

/** One entry for each set of days, with all its hours: "luni–vineri" and ["8:00–12:00", "15:00–19:00"]. */
export const slotRows = (slots: Slot[]) => {
  const rows = new Map<string, string[]>()
  for (const s of slots) rows.set(daysText(s.days), [...(rows.get(daysText(s.days)) ?? []), `${s.from}⁠–⁠${s.to}`])
  return [...rows].map(([days, times]) => ({ days, times }))
}
