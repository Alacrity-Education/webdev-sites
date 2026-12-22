/** ["08:00", "16:30"], or null when closed. */
export type DayHours = [string, string] | null
/** `week` starts on Monday. `special.periods` override it, for example at Christmas. */
export type Hours = { week: DayHours[]; special: { periods: { from: string; to: string; hours: DayHours }[] } }

export type DateLang = 'ro' | 'en'
const MONTHS_EN = 'January February March April May June July August September October November December'.split(' ')
const DAYS_EN = 'Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split(' ')
const MONTHS = [
  'ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie',
  'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie',
]
/** Monday first, like Hours.week. */
export const DAYS = ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică']

// Dates are plain YYYY-MM-DD strings; noon UTC keeps the day the same everywhere.
const parse = (ymd: string) => new Date(`${ymd}T12:00:00Z`)

export const weekday = (ymd: string) => (parse(ymd).getUTCDay() + 6) % 7
export const addDays = (ymd: string, n: number) =>
  new Date(parse(ymd).getTime() + n * 86_400_000).toISOString().slice(0, 10)

export const dayNumber = (ymd: string) => Number(ymd.slice(8))
export const monthName = (ymd: string, lang: DateLang = 'ro') =>
  (lang === 'ro' ? MONTHS : MONTHS_EN)[Number(ymd.slice(5, 7)) - 1]!
export const formatDate = (ymd: string, lang: DateLang = 'ro') =>
  `${dayNumber(ymd)} ${monthName(ymd, lang)} ${ymd.slice(0, 4)}`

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

export const hoursOn = (ymd: string, hours: Hours): DayHours => {
  const special = hours.special.periods.find((p) => p.from <= ymd && ymd <= p.to)
  return special ? special.hours : (hours.week[weekday(ymd)] ?? null)
}

const T = {
  ro: { open: 'Deschis acum', closed: 'Închis acum', until: 'până la', today: 'deschide azi, la', on: 'deschide', at: 'la', tomorrow: 'mâine' },
  en: { open: 'Open now', closed: 'Closed now', until: 'until', today: 'opens today at', on: 'opens', at: 'at', tomorrow: 'tomorrow' },
}
export const openStatus = (now: Now, hours: Hours, lang: DateLang = 'ro'): { open: boolean; label: string; detail: string } => {
  const t = T[lang]
  const today = hoursOn(now.ymd, hours)
  if (today && now.minutes >= minutes(today[0]) && now.minutes < minutes(today[1]))
    return { open: true, label: t.open, detail: `${t.until} ${today[1]}` }
  if (today && now.minutes < minutes(today[0])) return { open: false, label: t.closed, detail: `${t.today} ${today[0]}` }
  for (let i = 1; i <= 21; i++) {
    const ymd = addDays(now.ymd, i)
    const next = hoursOn(ymd, hours)
    if (next) {
      const day = i === 1 ? t.tomorrow : `${(lang === 'ro' ? DAYS : DAYS_EN)[weekday(ymd)]}, ${dayNumber(ymd)} ${monthName(ymd, lang)}`
      return { open: false, label: t.closed, detail: `${t.on} ${day}, ${t.at} ${next[0]}` }
    }
  }
  return { open: false, label: t.closed, detail: '' }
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
