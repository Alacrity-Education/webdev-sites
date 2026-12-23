'use client'
import React from 'react'
import { formatRange, type Hours, openStatus, todayInWeek } from '@/utilities/dates'
import { useNow } from '@/utilities/useNow'

/** Keeps "28 decembrie 2026" and "23–27" on one line. */
const keep = (s: string) => s.replace(/(\d) (?=\p{L})|(\p{L}) (?=\d{4})| (?=–)/gu, '$1$2\u00a0').replace(/(\d)–(?=\d)/g, '$1–\u2060')

/** Holiday closures that have not ended yet. Disappears by itself after the last one. */
export const HolidayNotice: React.FC<{ periods: Hours['special']['periods'] }> = ({ periods }) => {
  const now = useNow()
  const left = periods.filter((p) => !now || p.to >= now.ymd)
  if (!left.length) return null
  return (
    <aside aria-label="Program de sărbători" className="holiday">
      <p className="wrap">
        <strong>Program de sărbători.</strong>{' '}
        Închis{' '}
        {left.map((p, i) => (
          <React.Fragment key={p.from}>
            {i > 0 && ' și '}
            {keep(formatRange(p.from, p.to))}
          </React.Fragment>
        ))}
        .
      </p>
    </aside>
  )
}

export const Status: React.FC<{ hours: Hours }> = ({ hours }) => {
  const now = useNow()
  const s = now && openStatus(now, hours)
  return (
    <p className="status" data-open={s?.open || undefined}>
      {s ? (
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
