import { DAYS, type DayHours } from './dates'

/** "08:00" → "08.00", the way the library writes it. */
export const clock = (hhmm: string) => hhmm.replace(':', '.')
export const span = (h: DayHours) => (h ? `${clock(h[0])}–${clock(h[1])}` : '')

/** The usual week in as few lines as possible: neighbouring days with equal hours
 *  share one. Days without published hours are left out, not called closed. */
export const weekLines = (week: DayHours[]): { days: string; hours: string }[] => {
  const runs: { from: number; to: number; hours: string }[] = []
  week.forEach((h, i) => {
    if (!h) return
    const last = runs.at(-1)
    if (last && last.to === i - 1 && last.hours === span(h)) last.to = i
    else runs.push({ from: i, to: i, hours: span(h) })
  })
  return runs.map(({ from, to, hours }) => {
    const days = from === to ? DAYS[from]! : `${DAYS[from]}–${DAYS[to]}`
    return { days: days[0]!.toUpperCase() + days.slice(1), hours }
  })
}
