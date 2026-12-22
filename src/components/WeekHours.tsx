'use client'
import React from 'react'
import { DAYS, type Hours, openStatus, todayInWeek, weekday } from '@/hours/dates'
import { useNow } from '@/hours/useNow'

const NOTHING: number[] = []
const clock = (t: string) => t.replace(/^0/, '')
const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)

/** The published week, equal days together, with today marked and "open now". For laboratories that publish the days. */
export const WeekHours: React.FC<{ hours: Hours; unknown?: number[] }> = ({ hours, unknown = NOTHING }) => {
  const now = useNow()
  const text = hours.week.map((d, i) => (unknown.includes(i) ? 'nepublicat' : d ? d.map(clock).join('–') : 'închis'))
  const rows: { from: number; to: number; text: string }[] = []
  text.forEach((t, i) => {
    const last = rows.at(-1)
    if (last?.text === t) last.to = i
    else rows.push({ from: i, to: i, text: t })
  })
  const today = now && todayInWeek(now, hours)
  // Nothing published for some days: "closed" and "opens on ..." would be guesses, so only "open" is said.
  const status = now && openStatus(now, hours)
  const sure = status && (status.open || status.label === 'Sărbătoare legală' || (!unknown.length && now && !unknown.includes(weekday(now.ymd))))
  return (
    <>
      {sure && (
        <p className="open-now" data-open={status.open || undefined}>
          <strong>{status.label}</strong>
          {status.detail && `, ${status.detail}`}
        </p>
      )}
      <dl className="week">
        {rows.map((r) => (
          <div data-today={(today?.usual && r.from <= today.row && today.row <= r.to) || undefined} key={r.from}>
            <dt>{capital(DAYS[r.from]!) + (r.to > r.from ? `–${DAYS[r.to]}` : '')}</dt>
            <dd>{r.text}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}
