import { DAYS, T, formatDay, type Lang } from './i18n'

/** Hours, or null when the museum publishes none for those days. */
type Range = [string, string] | null
/** `months` are 1 to 12. The museum is closed on Mondays and on church and state holidays. */
export type Season = { months: number[]; label: Record<Lang, string>; weekdays: Range; weekend: Range }
export type Now = { ymd: string; minutes: number }

// Dates are plain YYYY-MM-DD strings; noon UTC keeps the day the same everywhere.
const parse = (ymd: string) => new Date(`${ymd}T12:00:00Z`)
const weekday = (ymd: string) => (parse(ymd).getUTCDay() + 6) % 7
const addDays = (ymd: string, n: number) => new Date(parse(ymd).getTime() + n * 864e5).toISOString().slice(0, 10)
const minutes = (hhmm: string) => Number(hhmm.split(':')[0]) * 60 + Number(hhmm.split(':')[1])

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

export const seasonOn = (ymd: string, seasons: Season[]) =>
  seasons.find((s) => s.months.includes(Number(ymd.slice(5, 7)))) ?? seasons[0]!

const FIXED = '01-01 01-02 01-06 01-07 01-24 05-01 06-01 08-15 11-30 12-01 12-25 12-26'.split(' ')
/** Legal holidays with the Orthodox Easter, plus the Western Easter: the museum closes on church holidays too. */
export const isHoliday = (iso: string) => {
  if (FIXED.includes(iso.slice(5))) return true
  const y = +iso.slice(0, 4)
  const t = Date.parse(iso)
  const od = (19 * (y % 19) + 15) % 30
  const oe = (2 * (y % 4) + 4 * (y % 7) - od + 34) % 7
  const orthodox = Date.UTC(y, 2, 22 + od + oe + 13)
  // Gregorian computus (Meeus)
  const a = y % 19, b = Math.floor(y / 100), c = y % 100
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const western = Date.UTC(y, 2, 22 + h + l - 7 * m)
  return [orthodox, western].some((easter) => [-2, 0, 1, 49, 50].includes((t - easter) / 864e5))
}

/** Published hours of a day: a range, null when closed, "unknown" when the museum publishes none. */
const hoursOn = (ymd: string, seasons: Season[]): Range | 'unknown' => {
  const day = weekday(ymd)
  if (day === 0 || isHoliday(ymd)) return null
  const season = seasonOn(ymd, seasons)
  return day < 5 ? season.weekdays : (season.weekend ?? 'unknown')
}

export const openStatus = (now: Now, seasons: Season[], lang: Lang): { open: boolean; text: string[] } => {
  const t = T[lang]
  const today = hoursOn(now.ymd, seasons)
  if (today === 'unknown') return { open: false, text: t.unknown }
  if (today && now.minutes < minutes(today[0])) return { open: false, text: t.opensToday(today[0]) }
  if (today && now.minutes < minutes(today[1])) return { open: true, text: t.open(today[1]) }
  for (let i = 1; i < 30; i++) {
    const ymd = addDays(now.ymd, i)
    const next = hoursOn(ymd, seasons)
    if (!next || next === 'unknown') continue
    const name = DAYS[lang][weekday(ymd)]!
    const day = i === 1 ? t.tomorrow : lang === 'hu' ? `${formatDay(ymd, lang)}, ${name}` : `${name}, ${formatDay(ymd, lang)}`
    return { open: false, text: (isHoliday(now.ymd) ? t.holiday : t.opensOn)(day, next[0]) }
  }
  return { open: false, text: [t.unknown[1]!, ''] }
}
