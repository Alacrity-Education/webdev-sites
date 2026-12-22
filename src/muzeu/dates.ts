/** ["09:00", "17:00"], or null when closed. */
export type DayHours = [string, string] | null
/** Hours change with the season: `months` are 1 to 12, `week` starts on Monday. */
export type Season = { label: string; months: number[]; week: DayHours[] }
export type Hours = { seasons: Season[] }

const MONTHS = [
  'ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie',
  'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie',
]
/** Monday first, like Hours.week. */
export const DAYS = ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică']
export const DAYS_SHORT = ['lu', 'ma', 'mi', 'jo', 'vi', 'sâ', 'du']

// Dates are plain YYYY-MM-DD strings; noon UTC keeps the day the same everywhere.
const parse = (ymd: string) => new Date(`${ymd}T12:00:00Z`)

export const weekday = (ymd: string) => (parse(ymd).getUTCDay() + 6) % 7
export const addDays = (ymd: string, n: number) =>
  new Date(parse(ymd).getTime() + n * 86_400_000).toISOString().slice(0, 10)

export const dayNumber = (ymd: string) => Number(ymd.slice(8))
export const monthName = (ymd: string) => MONTHS[Number(ymd.slice(5, 7)) - 1]!
export const formatDate = (ymd: string) => `${dayNumber(ymd)} ${monthName(ymd)} ${ymd.slice(0, 4)}`

export const formatRange = (start: string, end?: string) => {
  if (!end || end === start) return formatDate(start)
  if (start.slice(0, 7) === end.slice(0, 7)) return `${dayNumber(start)}–${formatDate(end)}`
  if (start.slice(0, 4) === end.slice(0, 4))
    return `${dayNumber(start)} ${monthName(start)} – ${formatDate(end)}`
  return `${formatDate(start)} – ${formatDate(end)}`
}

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

export const seasonOn = (ymd: string, hours: Hours): Season =>
  hours.seasons.find((s) => s.months.includes(Number(ymd.slice(5, 7)))) ?? hours.seasons[0]!

export const hoursOn = (ymd: string, hours: Hours): DayHours =>
  seasonOn(ymd, hours).week[weekday(ymd)] ?? null

/**
 * Open or closed by the regular hours. The museum publishes no hours for legal
 * holidays, so on those days this never says "open": it asks to call first.
 */
export const openStatus = (now: Now, hours: Hours): { open: boolean; label: string; detail: string } => {
  const today = hoursOn(now.ymd, hours)
  if (today && isHoliday(now.ymd))
    return { open: false, label: 'Azi este sărbătoare legală', detail: 'sunați înainte de vizită' }
  if (today && now.minutes >= minutes(today[0]) && now.minutes < minutes(today[1]))
    return { open: true, label: 'Deschis acum', detail: `până la ${today[1]}` }
  if (today && now.minutes < minutes(today[0]))
    return { open: false, label: 'Închis acum', detail: `se deschide azi, la ${today[0]}` }
  for (let i = 1; i <= 21; i++) {
    const ymd = addDays(now.ymd, i)
    const next = hoursOn(ymd, hours)
    if (next && !isHoliday(ymd)) {
      const day = i === 1 ? 'mâine' : `${DAYS[weekday(ymd)]}, ${dayNumber(ymd)} ${monthName(ymd)}`
      return { open: false, label: 'Închis acum', detail: `se deschide ${day}, la ${next[0]}` }
    }
  }
  return { open: false, label: 'Închis acum', detail: '' }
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
