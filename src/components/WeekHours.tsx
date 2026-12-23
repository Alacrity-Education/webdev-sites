'use client'
import React from 'react'
import { hours } from '@/site/company'
import { DAYS, todayInWeek } from '@/site/dates'
import { useNow } from '@/site/useNow'

/** The published week, with today's row marked. On a legal holiday the mark asks to phone first. */
export function WeekHours() {
  const now = useNow()
  const today = now && todayInWeek(now, hours)
  return (
    <table className="week">
      <caption>Sunați înainte să veniți, ca să confirmați programul.</caption>
      <thead className="sr">
        <tr>
          <th scope="col">Ziua</th>
          <th scope="col">Orele</th>
        </tr>
      </thead>
      <tbody>
        {DAYS.map((day, i) => {
          const h = hours.week[i]
          return (
            <tr data-today={(i === today?.row && today.usual) || undefined} key={day}>
              <th scope="row">
                {day[0]!.toUpperCase() + day.slice(1)}
                {i === today?.row && <span className="today"> {today.note}</span>}
              </th>
              <td className="nb">{h ? h.join('–') : 'închis'}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
