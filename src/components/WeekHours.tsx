'use client'
import React from 'react'
import { DAYS, openStatus, todayInWeek, weekRows } from '@/hours/dates'
import { useNow } from '@/hours/useNow'
import type { NamedHours } from '@/types'
import { capital } from '@/utilities/text'

/** One published week, equal days together, with today marked. On a legal holiday nothing is marked and the visitor is asked to call. */
export const WeekHours: React.FC<{ hours: NamedHours }> = ({ hours }) => {
  const now = useNow()
  const rows = weekRows(hours, hours.unknown).filter((r) => r.text !== 'nepublicat')
  const today = now && todayInWeek(now, hours)
  const holiday = now && openStatus(now, hours).label === 'Sărbătoare legală'
  return (
    <div className="week">
      <h3>{hours.title}</h3>
      <dl>
        {rows.map((r) => (
          <div data-today={(today?.usual && r.from <= today.row && today.row <= r.to) || undefined} key={r.from}>
            <dt>{capital(DAYS[r.from]!) + (r.to > r.from ? `–${DAYS[r.to]}` : '')}</dt>
            <dd>{r.text}</dd>
          </div>
        ))}
      </dl>
      {holiday && <p className="week-note">Azi este sărbătoare legală: sunați înainte de vizită.</p>}
    </div>
  )
}
