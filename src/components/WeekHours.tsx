'use client'
import React from 'react'
import { todayInWeek, type DayHours, type Hours } from '@/site/dates'
import { useNow } from '@/site/useNow'

const show = (h: DayHours) => (h ? h.join('–') : 'închis')

/** The published week in three rows, with today's row marked. On a legal holiday it asks to phone first. */
export function WeekHours({ hours, name }: { hours: Hours; name: string }) {
  const now = useNow()
  const today = now && todayInWeek(now, hours)
  const row = today ? Math.max(0, today.row - 4) : -1
  return (
    <table className="week">
      <caption>Program, conform site-{'⁠'}ului firmei</caption>
      <thead className="sr">
        <tr>
          <th scope="col">Ziua</th>
          <th scope="col">Orele, {name}</th>
        </tr>
      </thead>
      <tbody>
        {['Luni–vineri', 'Sâmbătă', 'Duminică'].map((day, i) => (
          <tr data-today={(i === row && today?.usual) || undefined} key={day}>
            <th scope="row">{day}</th>
            <td>
              <span className="nb">{show(hours.week[i + 4])}</span>
              {i === row && <span className="today"> {today?.note}</span>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
