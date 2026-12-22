import { formatDay, type Lang } from './i18n'

/** ["08:00", "18:00"], or null when closed. */
export type DayHours = [string, string] | null
/** `week` starts on Monday; `special` days override it. */
export type Hours = { week: DayHours[]; special: { date: string; hours: DayHours }[] }
export type Now = { ymd: string; minutes: number }

/** Monday first. */
export const DAYS = {
  ro: ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'],
  hu: ['hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat', 'vasárnap'],
}

const S = {
  ro: {
    open: 'Deschis acum',
    closed: 'Închis acum',
    holiday: 'Sărbătoare legală',
    call: 'sunați înainte de vizită',
    until: (t: string) => `până la ${t}`,
    untilCall: (t: string) => `până la ${t}, dar sunați înainte de vizită`,
    today: (t: string) => `se deschide azi la ${t}`,
    tomorrow: (t: string) => `se deschide mâine la ${t}`,
    on: (day: string, date: string, t: string) => `se deschide ${day}, ${date}, la ${t}`,
  },
  hu: {
    open: 'Most nyitva',
    closed: 'Most zárva',
    holiday: 'Munkaszüneti nap',
    call: 'látogatás előtt érdeklődjön telefonon',
    untilCall: (t: string) => `ma ${t}-ig, de látogatás előtt érdeklődjön telefonon`,
    until: (t: string) => `ma ${t}-ig`,
    today: (t: string) => `ma ${t}-kor nyit`,
    tomorrow: (t: string) => `holnap ${t}-kor nyit`,
    on: (day: string, date: string, t: string) => `${date} (${day}) ${t}-kor nyit`,
  },
}

/** "08:00" → "8.00" in Romanian, "8:00" in Hungarian. */
export const clock = (t: string, lang: Lang) => {
  const short = t.replace(/^0/, '')
  return lang === 'ro' ? short.replace(':', '.') : short
}
export const span = (h: DayHours, lang: Lang) =>
  h ? h.map((t) => clock(t, lang)).join('⁠–⁠') : lang === 'ro' ? 'închis' : 'zárva'

// Dates are plain YYYY-MM-DD strings; noon UTC keeps the day the same everywhere.
const parse = (ymd: string) => new Date(`${ymd}T12:00:00Z`)
export const weekday = (ymd: string) => (parse(ymd).getUTCDay() + 6) % 7
const addDays = (ymd: string, n: number) => new Date(parse(ymd).getTime() + n * 864e5).toISOString().slice(0, 10)
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))

/** The current day and minute in Romania, whatever the visitor's time zone. */
export const nowInRomania = (date = new Date()): Now => {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Bucharest',
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(date).map((x) => [x.type, x.value]),
  )
  return { ymd: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) }
}

/** Legal holidays (Labour Code, art. 139), as MM-DD. Easter and Pentecost follow
 *  the Orthodox date (Meeus, Julian calendar + 13 days, valid until 2099). */
const FIXED = '01-01 01-02 01-06 01-07 01-24 05-01 06-01 08-15 11-30 12-01 12-25 12-26'.split(' ')
export const isHoliday = (ymd: string) => {
  if (FIXED.includes(ymd.slice(5))) return true
  const y = +ymd.slice(0, 4)
  const d = (19 * (y % 19) + 15) % 30
  const e = (2 * (y % 4) + 4 * (y % 7) - d + 34) % 7
  const easter = Date.UTC(y, 2, 22 + d + e + 13)
  return [-2, 0, 1, 49, 50].includes((Date.parse(ymd) - easter) / 864e5)
}

/** One day's hours and where they come from. On a legal holiday without an announcement nothing is promised. */
export const dayOn = (ymd: string, h: Hours): { hours: DayHours; kind: 'usual' | 'special' | 'holiday' } => {
  const special = h.special.find((s) => s.date === ymd)
  const usual = h.week[weekday(ymd)] ?? null
  if (special) return { hours: special.hours, kind: String(special.hours) === String(usual) ? 'usual' : 'special' }
  return usual && isHoliday(ymd) ? { hours: null, kind: 'holiday' } : { hours: usual, kind: 'usual' }
}

export const openStatus = (now: Now, h: Hours, lang: Lang): { open: boolean; label: string; detail: string } => {
  const s = S[lang]
  const { hours, kind } = dayOn(now.ymd, h)
  // The official pages disagree about ordinary Thursdays and Fridays.
  const unsure = !h.special.some((d) => d.date === now.ymd) && [3, 4].includes(weekday(now.ymd))
  if (kind === 'holiday') return { open: false, label: s.holiday, detail: s.call }
  if (hours && now.minutes < minutes(hours[0])) return { open: false, label: s.closed, detail: s.today(clock(hours[0], lang)) }
  if (hours && now.minutes < minutes(hours[1])) return { open: true, label: s.open, detail: (unsure ? s.untilCall : s.until)(clock(hours[1], lang)) }
  for (let i = 1; i <= 21; i++) {
    const ymd = addDays(now.ymd, i)
    const next = dayOn(ymd, h).hours
    if (!next) continue
    const at = clock(next[0], lang)
    return { open: false, label: s.closed, detail: i === 1 ? s.tomorrow(at) : s.on(DAYS[lang][weekday(ymd)]!, formatDay(ymd, lang), at) }
  }
  return { open: false, label: s.closed, detail: '' }
}
