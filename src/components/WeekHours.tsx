'use client'
import React from 'react'
import { DAYS, type DayHours, type Hours, todayInWeek } from '@/hours/dates'
import { useNow } from '@/hours/useNow'

const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)
const text = (d: DayHours) => (d ? d.join('–') : 'închis')

/** The published week, equal days together. Today is named, but "open now" is not claimed:
 *  the clinic publishes its hours without a date. */
export const WeekHours: React.FC<{ hours: Hours }> = ({ hours }) => {
  const now = useNow()
  const today = now && todayInWeek(now, hours)
  const rows: { from: number; to: number; text: string }[] = []
  hours.week.forEach((d, i) => {
    const last = rows.at(-1)
    if (last?.text === text(d)) last.to = i
    else rows.push({ from: i, to: i, text: text(d) })
  })
  return (
    <>
      <dl className="week">
        {rows.map((r) => (
          <div data-today={(today?.usual && r.from <= today.row && today.row <= r.to) || undefined} key={r.from}>
            <dt>{capital(DAYS[r.from]!) + (r.to > r.from ? `–${DAYS[r.to]}` : '')}</dt>
            <dd>{r.text}</dd>
          </div>
        ))}
      </dl>
      <p className="today">
        {today &&
          (today.usual
            ? `Azi, ${DAYS[today.row]}: ${text(hours.week[today.row]!)}`
            : 'Azi este sărbătoare legală: sunați înainte de vizită')}
      </p>
    </>
  )
}
