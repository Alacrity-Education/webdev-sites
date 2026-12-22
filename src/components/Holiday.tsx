'use client'

import { DAYS, DAYS_SHORT, addDays, dayNumber, monthName, weekday } from '@/lib/dates'
import type { Hours } from '@/lib/types'
import { useNow } from './useNow'

/** One cell per day of the special schedule. Disappears once the last day has passed. */
export const Holiday = ({ hours, today, children }: { hours: Hours; today: string; children: React.ReactNode }) => {
  const ymd = useNow()?.ymd ?? today
  const { title, note, periods } = hours.special
  const last = periods.at(-1)
  if (!last || ymd > last.to) return null

  const days = periods.flatMap((p) => {
    const out = []
    for (let d = p.from; d <= p.to; d = addDays(d, 1)) out.push({ d, hours: p.hours })
    return out
  })

  return (
    <section className="block holiday" id="program-sarbatori">
      <div className="wrap">
        <div className="holiday-head">
          <h2>{title}</h2>
          <p>{note}</p>
        </div>
        <ol className="days">
          {days.map(({ d, hours: h }) => (
            <li key={d} className={h ? undefined : 'closed'} data-past={d < ymd || undefined} aria-current={d === ymd ? 'date' : undefined}>
              <span className="dow" aria-hidden="true">{DAYS_SHORT[weekday(d)]}</span>
              <span className="sr">{DAYS[weekday(d)]}, </span>
              <span className="num">{dayNumber(d)}</span>
              <span className="month">{monthName(d).slice(0, 3)}<span className="sr">{monthName(d).slice(3)}</span></span>
              <span className="time">{h ? <>{h[0]}–<wbr />{h[1]}</> : 'închis'}</span>
            </li>
          ))}
        </ol>
        {children}
      </div>
    </section>
  )
}
