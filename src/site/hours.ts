import { DAYS, addDays, weekday, type DayHours } from './dates'

/** "09:00" → "9:00", the way the library writes it. */
export const clock = (hhmm: string) => hhmm.replace(/^0/, '')
export const span = (h: DayHours) => (h ? `${clock(h[0])}–${clock(h[1])}` : 'închis')

/** The usual week in as few lines as possible: neighbouring days with equal hours share one. */
export const weekLines = (week: DayHours[]): { days: string; hours: string }[] => {
  const runs: { from: number; to: number; hours: string }[] = []
  week.forEach((h, i) => {
    const last = runs.at(-1)
    if (last && last.hours === span(h)) last.to = i
    else runs.push({ from: i, to: i, hours: span(h) })
  })
  return runs.map(({ from, to, hours }) => {
    const days = from === to ? DAYS[from]! : `${DAYS[from]}–${DAYS[to]}`
    return { days: days[0]!.toUpperCase() + days.slice(1), hours }
  })
}

/** "Zi sanitară": the last Friday of the month, unless the library announces another
 *  day. Announced exceptions go here, by month. */
const MOVED: Record<string, string> = { '2026-12': '2026-12-18' }

const cleaningDay = (month: string): string => {
  if (MOVED[month]) return MOVED[month]
  const [y, m] = month.split('-').map(Number) as [number, number]
  const last = new Date(Date.UTC(y, m, 0, 12)).toISOString().slice(0, 10)
  return addDays(last, -((weekday(last) - 4 + 7) % 7))
}
export const isCleaningDay = (ymd: string) => cleaningDay(ymd.slice(0, 7)) === ymd
/** The first one that is today or later. */
export const nextCleaningDay = (ymd: string): string => {
  const day = cleaningDay(ymd.slice(0, 7))
  return day >= ymd ? day : cleaningDay(addDays(`${ymd.slice(0, 7)}-28`, 7).slice(0, 7))
}
