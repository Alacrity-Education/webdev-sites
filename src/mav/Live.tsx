'use client'
import React from 'react'
import { DAYS, clock, dayOn, openStatus, weekday, type Hours } from './dates'
import { useNow } from './useNow'

// Everything here depends on today's date, so it is worked out in the browser, in Romanian time.

/** Open or closed now. Without scripts it prints the plain rule. */
export const OpenNow: React.FC<{ hours: Hours }> = ({ hours }) => {
  const now = useNow()
  const s = now && openStatus(now, hours)
  return (
    <p className={`open-now${s?.open ? ' is-open' : ''}`}>
      <span>
        <strong>{s ? s.label : 'Miercuri – duminică'}</strong>, {s ? s.detail : '9.00–16.30'}
      </span>
    </p>
  )
}

/** Today's row follows the holiday list, so it never shows ordinary hours on a day that differs. */
const EXCEPTION = {
  closed: 'închis',
  'open-unsaid': 'deschis, ore neprecizate',
  unknown: 'sărbătoare legală, program nepublicat',
}

export const Week: React.FC<{ hours: Hours }> = ({ hours }) => {
  const now = useNow()
  const today = now && weekday(now.ymd)
  return (
    <table className="week">
      <thead className="sr-only">
        <tr>
          <th scope="col">Ziua</th>
          <th scope="col">Program</th>
        </tr>
      </thead>
      <tbody>
        {DAYS.map((d, i) => {
          const h = hours.week[i]
          const on = now && i === today ? dayOn(now.ymd, hours) : null
          return (
            <tr key={d} data-current={i === today || undefined}>
              <th scope="row">
                {d[0]!.toUpperCase() + d.slice(1)}
                {i === today && <span> (azi)</span>}
              </th>
              <td>{on && on.is !== 'open' ? EXCEPTION[on.is] : h ? `${clock(h[0])}–${clock(h[1])}` : 'închis'}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

/** Leaves the page once its last day has passed. */
export const Until: React.FC<{ day: string; children: React.ReactNode }> = ({ day, children }) => {
  const now = useNow()
  return now && now.ymd > day ? null : <>{children}</>
}

export const Past: React.FC<{ until: string }> = ({ until }) => {
  const now = useNow()
  return now && until < now.ymd ? <p className="past">Eveniment încheiat</p> : null
}
