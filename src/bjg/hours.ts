import { DAYS, type DayHours } from './dates'

/** "08:00" → "8:00", the way the library writes it. */
export const clock = (hhmm: string) => hhmm.replace(/^0/, '')
export const span = (h: DayHours) => (h ? `${clock(h[0])}–${clock(h[1])}` : 'închis')

/** The usual week in as few lines as possible: neighbouring days with equal hours share one. */
export const weekLines = (week: DayHours[]): { days: string; hours: string }[] => {
  const lines: { from: number; to: number; hours: string }[] = []
  week.forEach((h, i) => {
    const last = lines.at(-1)
    if (last?.hours === span(h)) last.to = i
    else lines.push({ from: i, to: i, hours: span(h) })
  })
  return lines.map(({ from, to, hours }) => {
    const days = from === to ? DAYS[from]! : `${DAYS[from]}–${DAYS[to]}`
    return { days: days[0]!.toUpperCase() + days.slice(1), hours }
  })
}
