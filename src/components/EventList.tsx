'use client'

import React from 'react'

import { CHECKED, T, formatDate, type Lang } from '@/lib/i18n'
import { useNow } from '@/lib/useNow'

export type EventRow = { id: string; start: string; end: string; date: string; year: string; note: string; report: boolean; lang?: Lang; link: React.ReactNode }

/** Coming and past events, sorted by the visitor's current day in Romania. */
export const EventList = ({ rows, lang }: { rows: EventRow[]; lang: Lang }) => {
  const t = T[lang]
  const today = useNow()?.ymd ?? CHECKED
  const coming = rows.filter((r) => r.end >= today).sort((a, b) => a.start.localeCompare(b.start))
  const past = rows.filter((r) => r.end < today).sort((a, b) => b.start.localeCompare(a.start))
  const list = (items: EventRow[]) => (
    <ul className="events">
      {items.map((r) => (
        <li key={r.id}>
          <p className="when">
            {r.date}
            <span className={r.end < today ? 'tag' : 'tag on'}>{r.end < today ? (r.report ? t.ended : t.datePast) : r.start <= today ? t.running : formatDate(r.start, lang)}</span>
          </p>
          <div>
            <h3 lang={r.lang}>{r.link}</h3>
            <p>{r.note}</p>
          </div>
        </li>
      ))}
    </ul>
  )
  return (
    <>
      <h2>{t.upcoming}</h2>
      {coming.length ? list(coming) : <p className="none">{t.none} {formatDate(CHECKED, lang)}</p>}
      <h2 className="second">{t.past}</h2>
      {[...new Set(past.map((r) => r.year))].map((y) => (
        <section key={y} aria-label={y}>
          <p className="year">{y}</p>
          {list(past.filter((r) => r.year === y))}
        </section>
      ))}
    </>
  )
}

/** "Open" until the deadline, then "Deadline passed". */
export const Deadline = ({ date, lang }: { date: string; lang: Lang }) => {
  const over = date < (useNow()?.ymd ?? CHECKED)
  return <span className={over ? 'tag' : 'tag on'}>{over ? T[lang].closed : T[lang].open}</span>
}
