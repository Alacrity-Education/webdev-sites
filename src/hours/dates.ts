/** ["08:00", "16:30"], or null when closed. */
export type DayHours = [string, string] | null
/** `week` starts on Monday. */
export type Hours = { label: string; week: DayHours[] }

export const DAYS = ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică']

/** The week with equal days together: "luni–joi", "15:00–18:00". */
export const weekRows = ({ week }: Hours) => {
  const rows: { days: string; from: number; to: number; text: string; open: boolean }[] = []
  week.forEach((d, i) => {
    const text = d ? d.map((t) => t.replace(/^0/, '')).join('–') : 'închis'
    const last = rows.at(-1)
    if (last?.text === text) last.to = i
    else rows.push({ days: '', from: i, to: i, text, open: !!d })
  })
  return rows.map((r) => ({ ...r, days: `${DAYS[r.from]}${r.to > r.from ? `–${DAYS[r.to]}` : ''}` }))
}
