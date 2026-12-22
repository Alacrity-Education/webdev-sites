import type { Lang } from './routes'

/** ["08:00", "16:30"], or null when closed. */
export type DayHours = [string, string] | null
/** `week` starts on Monday. `special.periods` override it, for example at Christmas.
 *  On other legal holidays the usual hours are never shown as valid: set `holidays: 'closed'` only
 *  if the organisation says it is closed then. Otherwise the visitor is asked to call first. */
export type Hours = {
  week: DayHours[]
  special: { periods: { from: string; to: string; hours: DayHours }[] }
  holidays?: 'closed' | 'ask'
}

const MONTHS = {
  ro: ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'],
  hu: ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'],
}
/** Monday first, like Hours.week. */
const DAYS = {
  ro: ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'],
  hu: ['hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat', 'vasárnap'],
}

// Dates are plain YYYY-MM-DD strings; noon UTC keeps the day the same everywhere.
const parse = (ymd: string) => new Date(`${ymd}T12:00:00Z`)

export const weekday = (ymd: string) => (parse(ymd).getUTCDay() + 6) % 7
export const addDays = (ymd: string, n: number) =>
  new Date(parse(ymd).getTime() + n * 86_400_000).toISOString().slice(0, 10)

const dayMonth = (lang: Lang, ymd: string) => {
  const day = Number(ymd.slice(8)), month = MONTHS[lang][Number(ymd.slice(5, 7)) - 1]
  return lang === 'ro' ? `${day} ${month}` : `${month} ${day}.`
}
/** "31 august 2025", "2025. augusztus 31." */
export const longDate = (lang: Lang, ymd: string) =>
  lang === 'ro' ? `${dayMonth(lang, ymd)} ${ymd.slice(0, 4)}` : `${ymd.slice(0, 4)}. ${dayMonth(lang, ymd)}`

export type Now = { ymd: string; minutes: number }

/** The current day and minute in Romania, whatever the visitor's time zone. */
export const nowInRomania = (date = new Date()): Now => {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Bucharest',
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    })
      .formatToParts(date)
      .map((x) => [x.type, x.value]),
  )
  return { ymd: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) }
}

const minutes = (hhmm: string) => Number(hhmm.split(':')[0]) * 60 + Number(hhmm.split(':')[1])

/** The hours of one day and why: the usual week, a special period, or a legal holiday that falls
 *  on a working day and has no hours of its own (`hours` is then null). */
export const dayOn = (ymd: string, hours: Hours): { hours: DayHours; kind: 'usual' | 'special' | 'holiday' } => {
  const special = hours.special.periods.find((p) => p.from <= ymd && ymd <= p.to)
  if (special) return { hours: special.hours, kind: 'special' }
  const usual = hours.week[weekday(ymd)] ?? null
  return usual && isHoliday(ymd) ? { hours: null, kind: 'holiday' } : { hours: usual, kind: 'usual' }
}
export const hoursOn = (ymd: string, hours: Hours): DayHours => dayOn(ymd, hours).hours

const WORDS = {
  ro: { open: 'Deschis acum', until: (h: string) => `până la ${h}`, closed: 'Închis acum', today: (h: string) => `deschide azi, la ${h}`, tomorrow: (h: string) => `deschide mâine, la ${h}`, on: (d: string, h: string) => `deschide ${d}, la ${h}`, holiday: 'Sărbătoare legală', call: 'sunați înainte de vizită' },
  hu: { open: 'Most nyitva', until: (h: string) => `${h}-ig`, closed: 'Most zárva', today: (h: string) => `ma ${h}-kor nyit`, tomorrow: (h: string) => `holnap ${h}-kor nyit`, on: (d: string, h: string) => `nyitás: ${d}, ${h}`, holiday: 'Munkaszüneti nap', call: 'kérjük, telefonáljon, mielőtt jönne' },
}

/** The next opening skips legal holidays, because no holiday hours are published. */
export const openStatus = (lang: Lang, now: Now, hours: Hours): { open: boolean; label: string; detail: string } => {
  const w = WORDS[lang]
  const { hours: today, kind } = dayOn(now.ymd, hours)
  if (kind === 'holiday') return { open: false, label: w.holiday, detail: w.call }
  if (today && now.minutes >= minutes(today[0]) && now.minutes < minutes(today[1])) return { open: true, label: w.open, detail: w.until(today[1]) }
  if (today && now.minutes < minutes(today[0])) return { open: false, label: w.closed, detail: w.today(today[0]) }
  for (let i = 1; i <= 21; i++) {
    const ymd = addDays(now.ymd, i)
    const next = hoursOn(ymd, hours)
    if (next) return { open: false, label: w.closed, detail: i === 1 ? w.tomorrow(next[0]) : w.on(`${DAYS[lang][weekday(ymd)]}, ${dayMonth(lang, ymd)}`, next[0]) }
  }
  return { open: false, label: w.closed, detail: '' }
}

/** Legal holidays (Labour Code, art. 139), as MM-DD. Easter and Pentecost follow
 *  the Orthodox date (Meeus, Julian calendar + 13 days, valid until 2099). */
const FIXED = '01-01 01-02 01-06 01-07 01-24 05-01 06-01 08-15 11-30 12-01 12-25 12-26'.split(' ')
export const isHoliday = (iso: string) => {
  if (FIXED.includes(iso.slice(5))) return true
  const y = +iso.slice(0, 4)
  const d = (19 * (y % 19) + 15) % 30
  const e = (2 * (y % 4) + 4 * (y % 7) - d + 34) % 7
  const easter = Date.UTC(y, 2, 22 + d + e + 13)
  // Good Friday, Easter Sunday and Monday, Pentecost Sunday and Monday
  return [-2, 0, 1, 49, 50].includes((Date.parse(iso) - easter) / 864e5)
}
