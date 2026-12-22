const MONTHS = [
  'ianuarie',
  'februarie',
  'martie',
  'aprilie',
  'mai',
  'iunie',
  'iulie',
  'august',
  'septembrie',
  'octombrie',
  'noiembrie',
  'decembrie',
]
// Dates are plain YYYY-MM-DD strings; noon UTC keeps the day the same everywhere.
const parse = (ymd: string) => new Date(`${ymd}T12:00:00Z`)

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
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(date)
      .map((x) => [x.type, x.value]),
  )
  return { ymd: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) }
}
