'use client'
import React from 'react'
import { DAYS, isHoliday, weekday } from '@/hours/dates'
import { useNow } from '@/hours/useNow'
import type { Location } from '@/types'

const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)

/** The published week, one table for each service, equal days together. Days without published hours
 *  are left out. Today's row is marked, except on a legal holiday. "Open now" is never claimed: the clinic asks for a call first. */
export const HoursTable: React.FC<{ hours: Location['hours']; name: string }> = ({ hours, name }) => {
  const now = useNow()
  const holiday = !!now && isHoliday(now.ymd)
  const today = now && !holiday ? weekday(now.ymd) : -1
  return (
    <>
      {hours.map((h) => {
        const rows: { from: number; to: number; time: string }[] = []
        DAYS.forEach((_, i) => {
          const time = h.week[i]?.join('–')
          const last = rows.at(-1)
          if (!time) return
          if (last?.time === time && last.to === i - 1) last.to = i
          else rows.push({ from: i, to: i, time })
        })
        return (
          <table className="hours" key={h.label}>
            <caption className="sr">
              {h.label}, {name}
            </caption>
            <thead>
              <tr>
                <th scope="col">Program</th>
                <th scope="col">{h.label}</th>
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
                    <td>{r.time}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )
      })}
      <p className="caution">
        {holiday && 'Azi este sărbătoare legală. '}
        <strong>Sunați înainte de a veni.</strong>
      </p>
    </>
  )
}
