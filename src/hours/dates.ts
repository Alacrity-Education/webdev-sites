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

const MONTHS = [
  'ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie',
  'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie',
]
/** Monday first, like Hours.week. */
export const DAYS = ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică']
/** The week with equal days together. `unknown`: days for which nothing is published. */
export const weekRows = (hours: Hours, unknown: number[] = []) => {
  const rows: { from: number; to: number; text: string; open: boolean }[] = []
  hours.week.forEach((d, i) => {
    const text = unknown.includes(i) ? 'sunați înainte' : d ? d.map((t) => t.replace(/^0/, '')).join('–') : 'închis'
    const last = rows.at(-1)
    if (last?.text === text) last.to = i
    else rows.push({ from: i, to: i, text, open: !!d && !unknown.includes(i) })
  })
  return rows
}
/** "luni–vineri 7:00–15:00, sâmbătă 8:00–12:00" */
export const weekInShort = (hours: Hours, unknown?: number[]) =>
  weekRows(hours, unknown)
    .filter((r) => r.open)
    .map((r) => `${DAYS[r.from]}${r.to > r.from ? `–${DAYS[r.to]}` : ''} ${r.text}`)
    .join(', ')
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

/** The hours of one day and why: the usual week, a special period, or a legal holiday that falls
 *  on a working day and has no hours of its own (`hours` is then null). */
export const dayOn = (ymd: string, hours: Hours): { hours: DayHours; kind: 'usual' | 'special' | 'holiday' } => {
  const special = hours.special.periods.find((p) => p.from <= ymd && ymd <= p.to)
  if (special) return { hours: special.hours, kind: 'special' }
  const usual = hours.week[weekday(ymd)] ?? null
  return usual && isHoliday(ymd) ? { hours: null, kind: 'holiday' } : { hours: usual, kind: 'usual' }
}
export const hoursOn = (ymd: string, hours: Hours): DayHours => dayOn(ymd, hours).hours

const holidayNote = (hours: Hours) => (hours.holidays === 'closed' ? 'închis' : 'sunați înainte de vizită')

/** For a table of the usual week: which row is today (0 is Monday) and what to write beside it.
 *  When `usual` is false the hours in that row do not apply today, so do not highlight them. */
export const todayInWeek = (now: Now, hours: Hours): { row: number; usual: boolean; note: string } => {
  const { hours: today, kind } = dayOn(now.ymd, hours)
  const note =
    kind === 'usual' ? 'azi'
    : kind === 'holiday' ? `azi, sărbătoare legală: ${holidayNote(hours)}`
    : `azi, program special: ${today ? today.join('–') : 'închis'}`
  return { row: weekday(now.ymd), usual: kind === 'usual', note }
}

/** "07:00" is shown as 7:00, as in the tables. */
const clock = (hhmm: string) => hhmm.replace(/^0/, '')

export const openStatus = (now: Now, hours: Hours): { open: boolean; label: string; detail: string } => {
  const { hours: today, kind } = dayOn(now.ymd, hours)
  if (kind === 'holiday' && hours.holidays !== 'closed')
    return { open: false, label: 'Sărbătoare legală', detail: holidayNote(hours) }
  const closed = kind === 'holiday' ? 'Închis azi, sărbătoare legală' : 'Închis acum'
  if (today && now.minutes >= minutes(today[0]) && now.minutes < minutes(today[1]))
    return { open: true, label: 'Deschis acum', detail: `până la ${clock(today[1])}` }
  if (today && now.minutes < minutes(today[0]))
    return { open: false, label: 'Închis acum', detail: `deschidem azi, la ${clock(today[0])}` }
  for (let i = 1; i <= 21; i++) {
    const ymd = addDays(now.ymd, i)
    const next = hoursOn(ymd, hours)
    if (next) {
      const day = i === 1 ? 'mâine' : `${DAYS[weekday(ymd)]}, ${dayNumber(ymd)} ${monthName(ymd)}`
      return { open: false, label: closed, detail: `deschidem ${day}, la ${clock(next[0])}` }
    }
  }
  return { open: false, label: closed, detail: '' }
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
