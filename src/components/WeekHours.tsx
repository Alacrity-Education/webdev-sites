import { DAYS, type Hours } from '@/lib/dates'

const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1)

/** The regular week, with equal days in a row written once. Days without hours are left out. */
export const WeekHours = ({ hours }: { hours: Hours }) => {
  const rows: { from: number; to: number; text: string }[] = []
  hours.week.forEach((h, day) => {
    if (!h) return
    const text = `${h[0]}–${h[1]}`
    const last = rows.at(-1)
    if (last?.text === text && last.to === day - 1) last.to = day
    else rows.push({ from: day, to: day, text })
  })
  return (
    <dl className="week">
      {rows.map((r) => (
        <div key={r.from}>
          <dt>{cap(DAYS[r.from]!)}{r.to > r.from && `–${DAYS[r.to]}`}</dt>
          <dd>{r.text}</dd>
        </div>
      ))}
    </dl>
  )
}
