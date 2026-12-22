'use client'
import React from 'react'
import { type Hours, openStatus, todayInWeek, weekday } from '@/hours/dates'
import { useNow } from '@/hours/useNow'

/** The company publishes three lines and nothing for Sunday, so Sunday is never called closed. */
const ROWS = [
  { label: 'Luni–vineri', text: '09:00–17:00', days: [0, 1, 2, 3, 4] },
  { label: 'Sâmbătă', text: '09:00–14:00', days: [5] },
  { label: 'Duminică', text: 'nepublicat', days: [6] },
]

export const ShopHours: React.FC<{ hours: Hours }> = ({ hours }) => {
  const now = useNow()
  const today = now && todayInWeek(now, hours)
  const status = !now
    ? null
    : weekday(now.ymd) === 6
      ? { open: false, label: 'Duminică', detail: 'sunați înainte de vizită' }
      : openStatus(now, hours)
  return (
    <div className="hours">
      <p className="hours-now" data-open={status?.open || undefined}>
        {status ? (
          <>
            <strong>{status.label}</strong>
            {status.detail && <>, {status.detail}</>}
          </>
        ) : (
          <strong>Program</strong>
        )}
      </p>
      <dl>
        {ROWS.map((r) => (
          <div data-today={(today?.usual && r.days.includes(today.row)) || undefined} key={r.label}>
            <dt>{r.label}</dt>
            <dd>{r.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
