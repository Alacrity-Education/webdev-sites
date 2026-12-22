import type { Hours } from '@/lib/dates'

/** The regular week, the way the regulation states it. */
export const WeekHours = ({ hours }: { hours: Hours }) => {
  const [mon] = hours.week
  return (
    <dl className="week">
      <div><dt>Luni–vineri</dt><dd>{mon![0]}–{mon![1]}</dd></div>
      <div><dt>Weekend</dt><dd>închis</dd></div>
    </dl>
  )
}
