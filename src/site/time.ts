import { addDays, DAYS, dayNumber, isHoliday, monthName, nowInRomania, weekday, type Now } from './dates'

const minutes = (hhmm: string) => Number(hhmm.split(':')[0]) * 60 + Number(hhmm.split(':')[1])

export type { Now }
/** The moment of the build, shown until the browser knows the real time. */
export const buildTime = (): Now => nowInRomania()

/** A performance leaves the list half an hour after it starts. */
export const isPast = (p: { date: string; time: string }, now: Now) =>
  p.date < now.ymd || (p.date === now.ymd && minutes(p.time) + 30 < now.minutes)

/** "marți, 5 ianuarie" */
export const longDay = (ymd: string) => `${DAYS[weekday(ymd)]}, ${dayNumber(ymd)} ${monthName(ymd)}`

type Interval = [string, string]
/** Ticket office, Monday first (source: /bilete on the official site, October 2026). */
export const BOX_OFFICE: (Interval[] | null)[] = [
  null,
  [['09:00', '14:00']],
  [['09:00', '14:00']],
  [['09:00', '14:00'], ['16:00', '19:00']],
  [['09:00', '14:00']],
  null,
  [['09:00', '18:30']],
]
/** Days for which the theatre has not published ticket office hours. */
const UNKNOWN = { from: '2026-12-23', to: '2027-01-04' }

const hour = (t: string) => t.replace(/^0/, '').replace(':00', '')
export const intervalText = ([a, b]: Interval) => `${hour(a)}–${hour(b)}`

export const boxOffice = (now: Now): { open: boolean | null; text: string } => {
  const unsure = (ymd: string) => isHoliday(ymd) || (ymd >= UNKNOWN.from && ymd <= UNKNOWN.to)
  if (unsure(now.ymd)) return { open: null, text: 'Programul casei de bilete pentru azi nu este publicat: sunați înainte de a veni' }
  for (const i of BOX_OFFICE[weekday(now.ymd)] ?? []) {
    if (now.minutes < minutes(i[0])) return { open: false, text: `Casa de bilete deschide azi, la ${hour(i[0])}` }
    if (now.minutes < minutes(i[1])) return { open: true, text: `Casa de bilete este deschisă până la ${hour(i[1])}` }
  }
  for (let n = 1; n < 30; n++) {
    const ymd = addDays(now.ymd, n)
    const first = BOX_OFFICE[weekday(ymd)]?.[0]
    if (!first) continue
    if (unsure(ymd)) break
    return { open: false, text: `Casa de bilete este închisă, deschide ${n === 1 ? 'mâine' : longDay(ymd)}, la ${hour(first[0])}` }
  }
  return { open: false, text: 'Casa de bilete este închisă acum' }
}
