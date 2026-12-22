'use client'
import React from 'react'
import { DAYS, type Hours, openStatus, todayInWeek, weekRows } from '@/hours/dates'
import { useNow } from '@/hours/useNow'

const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)

/** The published week for taking samples, equal days together, with today marked and whether samples are taken now. */
export const WeekHours: React.FC<{ hours: Hours }> = ({ hours }) => {
  const now = useNow()
  const today = now && todayInWeek(now, hours)
  const status = now && openStatus(now, hours)
  return (
    <>
      <dl className="week">
        {weekRows(hours).map((r) => (
          <div data-today={(today?.usual && r.from <= today.row && today.row <= r.to) || undefined} key={r.from}>
            <dt>{capital(DAYS[r.from]!) + (r.to > r.from ? `–${DAYS[r.to]}` : '')}</dt>
            <dd>{r.text}</dd>
          </div>
        ))}
        <div>
          <dt>Sărbători legale</dt>
          <dd>închis</dd>
        </div>
      </dl>
      {status && (
        <p className="open-now">
          <strong>{status.label}</strong>
          {status.detail && `, ${status.detail}`}
        </p>
      )}
    </>
  )
}
