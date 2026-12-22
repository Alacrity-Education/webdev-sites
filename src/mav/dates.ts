/** ["09:00", "16:30"], or null when closed. */
export type DayHours = [string, string] | null
/** A run of days with its own rule, for example at Christmas. The museum publishes only open or closed. */
export type SpecialDays = { from: string; to: string; open: boolean }
/** `week` starts on Monday; `special` overrides it. */
export type Hours = { week: DayHours[]; special: SpecialDays[] }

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

const dayNumber = (ymd: string) => Number(ymd.slice(8))
const monthName = (ymd: string) => MONTHS[Number(ymd.slice(5, 7)) - 1]!
export const formatDate = (ymd: string) => `${dayNumber(ymd)} ${monthName(ymd)} ${ymd.slice(0, 4)}`

export const formatRange = (start: string, end?: string) => {
  if (!end || end === start) return formatDate(start)
  if (start.slice(0, 7) === end.slice(0, 7)) return `${dayNumber(start)}–${formatDate(end)}`
  if (start.slice(0, 4) === end.slice(0, 4))
    return `${dayNumber(start)} ${monthName(start)} – ${formatDate(end)}`
  return `${formatDate(start)} – ${formatDate(end)}`
}

/** 9.00, the way the museum writes it. */
export const clock = (hhmm: string) => hhmm.replace(/^0/, '').replace(':', '.')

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

/** Legal holidays (Labour Code, art. 139), as MM-DD. Easter and Pentecost follow
 *  the Orthodox date (Meeus, Julian calendar + 13 days, valid until 2099). */
const FIXED = '01-01 01-02 01-06 01-07 01-24 05-01 06-01 08-15 11-30 12-01 12-25 12-26'.split(' ')
export const isHoliday = (iso: string) => {
  if (FIXED.includes(iso.slice(5))) return true
  const y = +iso.slice(0, 4)
  const d = (19 * (y % 19) + 15) % 30
  const e = (2 * (y % 4) + 4 * (y % 7) - d + 34) % 7
  const easter = Date.UTC(y, 2, 22 + d + e + 13)
  return [-2, 0, 1, 49, 50].includes((Date.parse(iso) - easter) / 864e5)
}

type Day =
  | { is: 'closed' }
  | { is: 'open'; hours: [string, string] }
  /** Open, but the museum has not said between which hours. */
  | { is: 'open-unsaid' }
  /** A legal holiday for which nothing is published. */
  | { is: 'unknown' }

export const dayOn = (ymd: string, hours: Hours): Day => {
  const s = hours.special.find((p) => p.from <= ymd && ymd <= p.to)
  if (s) return s.open ? { is: 'open-unsaid' } : { is: 'closed' }
  const w = hours.week[weekday(ymd)]
  if (!w) return { is: 'closed' }
  return isHoliday(ymd) ? { is: 'unknown' } : { is: 'open', hours: w }
}

export type Status = { open: boolean; label: string; detail: string }

export const openStatus = (now: Now, hours: Hours): Status => {
  const today = dayOn(now.ymd, hours)
  if (today.is === 'open-unsaid')
    return { open: true, label: 'Deschis azi', detail: 'după programul de sărbători; orele nu sunt precizate' }
  if (today.is === 'unknown')
    return { open: false, label: 'Sărbătoare legală', detail: 'programul de azi nu este publicat; întrebați muzeul' }
  if (today.is === 'open') {
    if (now.minutes < minutes(today.hours[0]))
      return { open: false, label: 'Închis acum', detail: `se deschide azi, la ${clock(today.hours[0])}` }
    if (now.minutes < minutes(today.hours[1]))
      return { open: true, label: 'Deschis acum', detail: `până la ${clock(today.hours[1])}` }
  }
  let gap = false // a legal holiday with nothing published lies in between
  for (let i = 1; i <= 21; i++) {
    const ymd = addDays(now.ymd, i)
    const next = dayOn(ymd, hours)
    if (next.is === 'unknown') gap = true
    if (next.is !== 'open' && next.is !== 'open-unsaid') continue
    const day = i === 1 ? 'mâine' : `${DAYS[weekday(ymd)]}, ${dayNumber(ymd)} ${monthName(ymd)}`
    return {
      open: false,
      label: today.is === 'closed' ? 'Închis azi' : 'Închis acum',
      detail: `${gap ? 'următoarea zi cu program publicat:' : 'se deschide'} ${day}${next.is === 'open' ? `, la ${clock(next.hours[0])}` : ''}`,
    }
  }
  return { open: false, label: 'Închis acum', detail: '' }
}
