'use client'
import React from 'react'
import { type Hours, openStatus, todayInWeek } from '@/utilities/dates'
import { useNow } from '@/utilities/useNow'

/** Keeps "28 decembrie 2026" and "23–27" on one line. */
const keep = (s: string) => s.replace(/(\d) (?=\p{L})|(\p{L}) (?=\d{4})| (?=–)/gu, '$1$2\u00a0').replace(/(\d)–(?=\d)/g, '$1–\u2060')

/** The holiday closures as the shop announces them. Disappears by itself after the last day. */
export const HolidayNotice: React.FC<{ periods: Hours['special']['periods']; text: string }> = ({ periods, text }) => {
  const now = useNow()
  if (now && periods.every((p) => p.to < now.ymd)) return null
  return (
    <aside aria-label="Program de sărbători" className="holiday">
      <p className="wrap">{keep(text)}</p>
    </aside>
  )
}

/** Open or closed now. `ask` replaces it from the first to the last day of the holiday closures. */
export const Status: React.FC<{ hours: Hours; ask?: string }> = ({ hours, ask }) => {
  const now = useNow()
  const { periods } = hours.special
  const holidays = now && periods.some((p) => p.from <= now.ymd) && periods.some((p) => p.to >= now.ymd)
  const s = now && openStatus(now, hours)
  return (
    <p className="status" data-open={(!(ask && holidays) && s?.open) || undefined}>
      {ask && holidays ? (
        <strong>{ask}</strong>
      ) : s ? (
        <>
          <strong>{s.label}</strong>
          {s.detail && `, ${keep(s.detail)}`}
        </>
      ) : (
        '\u00a0'
      )}
    </p>
  )
}

/** The usual week. The row of today is marked only when its hours really apply today. */
export const Week: React.FC<{ hours: Hours; rows: { days: string; time: string; from: number; to: number }[] }> = ({ hours, rows }) => {
  const now = useNow()
  const today = now && todayInWeek(now, hours)
  return (
    <dl className="week">
      {rows.map((r) => {
        const here = today?.usual && today.row >= r.from && today.row <= r.to
        return (
          <div data-today={here || undefined} key={r.days}>
            <dt>{r.days}</dt>
            <dd>{r.time}</dd>
          </div>
        )
      })}
    </dl>
  )
}
