'use client'
import React from 'react'
import { DAYS, type Hours, todayInWeek, weekRows } from '@/hours/dates'
import { useNow } from '@/hours/useNow'

const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)

/** The published week, equal days together, with today marked. The hours carry no date on the
 *  official website, so there is no "open now": visitors are asked to phone first. */
export const WeekHours: React.FC<{ hours: Hours }> = ({ hours }) => {
  const now = useNow()
  const today = now && todayInWeek(now, hours)
  return (
    <>
      <dl className="week">
        {weekRows(hours).map((r) => {
          const on = !!today && today.usual && r.from <= today.row && today.row <= r.to
          return (
            <div data-today={on || undefined} key={r.from}>
              <dt>
                {capital(DAYS[r.from]!) + (r.to > r.from ? `–${DAYS[r.to]}` : '')}
                {on && <span className="today"> azi</span>}
              </dt>
              <dd>{r.text}</dd>
            </div>
          )
        })}
      </dl>
      {today && !today.usual && (
        <p className="holiday">
          <strong>Azi este sărbătoare legală.</strong> Programul de mai sus poate să nu fie valabil.
        </p>
      )}
      <p className="call-first">Programul nu are dată pe site-ul oficial. Sunați înainte de a veni.</p>
    </>
  )
}
