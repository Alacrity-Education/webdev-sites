const MONTHS = [
  'ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie',
  'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie',
]
const dayNumber = (ymd: string) => Number(ymd.slice(8))
const monthName = (ymd: string) => MONTHS[Number(ymd.slice(5, 7)) - 1]!
const formatDate = (ymd: string) => `${dayNumber(ymd)} ${monthName(ymd)} ${ymd.slice(0, 4)}`

/** "19–21 august 2022", from YYYY-MM-DD dates. */
export const formatRange = (start: string, end: string) => {
  if (end === start) return formatDate(start)
  if (start.slice(0, 7) === end.slice(0, 7)) return `${dayNumber(start)}–${formatDate(end)}`
  return `${dayNumber(start)} ${monthName(start)} – ${formatDate(end)}`
}

/** "3 cluburi", "374 de cluburi". */
export const count = (n: number, one: string, many: string) => {
  if (n === 1) return one
  const rest = n % 100
  return `${n} ${n !== 0 && (rest === 0 || rest > 19) ? 'de ' : ''}${many}`
}
