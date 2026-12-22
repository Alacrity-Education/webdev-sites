'use client'
import React from 'react'
import { DAYS, type Hours, openStatus, todayInWeek, weekday, weekRows } from '@/hours/dates'
import { useNow } from '@/hours/useNow'

const NOTHING: number[] = []
const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)

/** "Deschis acum, până la 16:00", worked out in the browser. */
export const OpenNow: React.FC<{ hours: Hours; unknown?: number[] }> = ({ hours, unknown = NOTHING }) => {
  const now = useNow()
  // Nothing published for some days: "closed" and "opens on ..." would be guesses, so only "open" is said.
  const status = now && openStatus(now, hours)
  const sure = status && (status.open || status.label === 'Sărbătoare legală' || (!unknown.length && !unknown.includes(weekday(now.ymd))))
  return (
    <span className="open-now" data-open={(sure && status.open) || undefined}>
      {sure ? (
        <>
          <strong>{status.label}</strong>
          {status.detail && `, ${status.detail}`}
        </>
      ) : (
        '\u00a0'
      )}
    </span>
  )
}

/** The published week, equal days together, with today marked and "open now". */
export const WeekHours: React.FC<{ hours: Hours; unknown?: number[] }> = ({ hours, unknown = NOTHING }) => {
  const now = useNow()
  const today = now && todayInWeek(now, hours)
  return (
    <>
      <OpenNow hours={hours} unknown={unknown} />
      <dl className="week">
        {weekRows(hours, unknown).map((r) => (
          <div data-today={(today?.usual && r.from <= today.row && today.row <= r.to) || undefined} key={r.from}>
            <dt>{capital(DAYS[r.from]!) + (r.to > r.from ? `–${DAYS[r.to]}` : '')}</dt>
            <dd>{r.text}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}
