'use client'

import { DAYS, dayNumber, monthName, weekday } from '@/lib/dates'
import type { Hours, SpecialPeriod } from '@/lib/types'
import { useNow } from './useNow'

const dates = ({ from, to }: SpecialPeriod) => {
  if (from === to) return `${dayNumber(from)} ${monthName(from)}`
  const sameMonth = from.slice(0, 7) === to.slice(0, 7)
  return `${dayNumber(from)}${sameMonth ? '' : ` ${monthName(from)}`}–${dayNumber(to)} ${monthName(to)}`
}
const days = ({ from, to }: SpecialPeriod) =>
  from === to ? DAYS[weekday(from)] : `${DAYS[weekday(from)]}–${DAYS[weekday(to)]}`

/** One cell per period of the special schedule. Disappears once the last day has passed. */
export const Holiday = ({ hours, today, children }: { hours: Hours; today: string; children: React.ReactNode }) => {
  const ymd = useNow()?.ymd ?? today
  const { title, note, periods } = hours.special
  const last = periods.at(-1)
  if (!last || ymd > last.to) return null

  return (
    <section className="block holiday" id="program-sarbatori">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="intro">{note}</p>
        <ol className="periods">
          {periods.map((p) => {
            const now = p.from <= ymd && ymd <= p.to
            return (
              <li key={p.from} data-closed={!p.hours || undefined} data-now={now || undefined}>
                <b>{dates(p)}</b>
                <span>{days(p)}{now && ' (acum)'}</span>
                <strong>{p.hours ? `${p.hours[0]}–${p.hours[1]}` : 'Închis'}</strong>
              </li>
            )
          })}
        </ol>
        {children}
      </div>
    </section>
  )
}
