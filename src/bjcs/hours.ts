import { DAYS, formatRange, type DayHours } from './dates'
import type { SectionHours } from './types'

/** "08:00" → "8.00", the way the library writes it. */
export const clock = (hhmm: string) => hhmm.replace(/^0/, '').replace(':', '.')
export const span = (h: DayHours) => (h ? `${clock(h[0])}–${clock(h[1])}` : 'închis')

/** The usual week in as few lines as possible: days with equal hours share one. */
export const weekLines = (week: DayHours[]): { days: string; hours: string }[] => {
  const groups = new Map<string, number[]>()
  week.forEach((h, i) => {
    if (h) groups.set(span(h), [...(groups.get(span(h)) ?? []), i])
  })
  return [...groups].map(([hours, days]) => {
    const run = days.length > 2 && days.at(-1)! - days[0]! === days.length - 1
    const names = run ? `${DAYS[days[0]!]}–${DAYS[days.at(-1)!]}` : days.map((d) => DAYS[d]).join(', ')
    return { days: names[0]!.toUpperCase() + names.slice(1), hours }
  })
}

export const periodText = (p: SectionHours['periods'][number]) =>
  `${formatRange(p.from, p.to)}: ${span(p.hours)}`
