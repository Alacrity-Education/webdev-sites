import type { Hours } from '@/lib/types'

/** The regular week, grouped the way the library publishes it. */
export const WeekHours = ({ hours }: { hours: Hours }) => {
  const [mon, , , , fri] = hours.week
  return (
    <dl className="week">
      <div><dt>Luni–joi</dt><dd>{mon![0]}–{mon![1]}</dd></div>
      <div><dt>Vineri</dt><dd>{fri![0]}–{fri![1]}</dd></div>
    </dl>
  )
}
