'use client'
import React from 'react'
import { DAYS, isHoliday, weekday } from '@/hours/dates'
import { useNow } from '@/hours/useNow'
import type { Location } from '@/types'

const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)

/** The published week, one column for each service, equal days together. Today's row is marked, except on a
 *  legal holiday. "Open now" is never claimed: the clinic asks for a call first. */
export const HoursTable: React.FC<{ hours: Location['hours']; name: string }> = ({ hours, name }) => {
  const now = useNow()
  const holiday = !!now && isHoliday(now.ymd)
  const today = now && !holiday ? weekday(now.ymd) : -1
  const rows: { from: number; to: number; cells: (string | null)[] }[] = []
  DAYS.forEach((_, i) => {
    const cells = hours.map((h) => h.week[i]?.join('–') ?? null)
    const last = rows.at(-1)
    if (last && String(last.cells) === String(cells)) last.to = i
    else rows.push({ from: i, to: i, cells })
  })
  return (
    <>
      <table className="hours">
        <caption className="sr">Program, {name}</caption>
        <thead>
          <tr>
            <th scope="col">Program</th>
            {hours.map((h) => (
              <th key={h.label} scope="col">
                {h.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const isToday = r.from <= today && today <= r.to
            return (
              <tr data-today={isToday || undefined} key={r.from}>
                <th scope="row">
                  <span className="day">{capital(DAYS[r.from]!) + (r.to > r.from ? `–${DAYS[r.to]}` : '')}</span>
                  {isToday && ' '}
                  {isToday && <span className="today">azi</span>}
                </th>
                {r.cells.map((c, i) => (
                  <td key={hours[i]!.label}>{c ?? 'sunați'}</td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
      <p className="caution">
        {holiday && 'Azi este sărbătoare legală. '}
        <strong>Sunați înainte de a veni.</strong>
      </p>
    </>
  )
}
