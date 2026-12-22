'use client'
import { useState } from 'react'

import { DAYS, dayNumber, monthName, weekday, type Now } from '@/site/dates'
import { TICKETS } from '@/site/links'
import type { Row } from '@/site/show'
import { isPast } from '@/site/time'

import { Photo } from './Parts'
import { useNow } from './useNow'

export function PerformanceRow({ row, past }: { row: Row; past?: boolean }) {
  const { card } = row
  return (
    <li className="perf">
      <time className="perf-date" dateTime={`${row.date}T${row.time}`}>
        <b>{dayNumber(row.date)}</b>
        <span>{monthName(row.date)}</span>
        <span>{DAYS[weekday(row.date)]}, {row.time}</span>
      </time>
      <div className="perf-photo"><Photo photo={card.photo} alt="" /></div>
      <div className="perf-text">
        <h3><a href={`/spectacole/${row.show}`}>{card.title}</a>{row.premiere && <span className="tag">premieră</span>}</h3>
        <p className="card-meta">
          {card.age && <strong>{card.age}</strong>}
          <span>{row.hall}</span>
          {card.duration && <span>{card.duration}</span>}
        </p>
      </div>
      <p className="perf-buy">
        {row.price && <span>{row.price}</span>}
        {!past && (
          <a className="btn" href={TICKETS} rel="noopener">
            Bilete<span className="sr"> la {card.title}, {dayNumber(row.date)} {monthName(row.date)}, pe bilet.ro</span>
          </a>
        )}
      </p>
    </li>
  )
}

const months = (rows: Row[]) => {
  const out = new Map<string, Row[]>()
  for (const r of rows) out.set(r.date.slice(0, 7), [...(out.get(r.date.slice(0, 7)) ?? []), r])
  return [...out]
}

const HALLS = ['Toate', 'sala mare', 'sala mică'] as const

export function Programme({ rows, built, checked }: { rows: Row[]; built: Now; checked: string }) {
  const now = useNow(built)
  const [hall, setHall] = useState<(typeof HALLS)[number]>('Toate')
  const seen = rows.filter((r) => hall === 'Toate' || r.hall === hall)
  const ahead = seen.filter((r) => !isPast(r, now))
  const past = seen.filter((r) => isPast(r, now)).reverse()
  return (
    <>
      <div className="chips" role="group" aria-label="Alegeți sala">
        {HALLS.map((h) => (
          <button key={h} type="button" aria-pressed={hall === h} onClick={() => setHall(h)}>{h[0]!.toUpperCase() + h.slice(1)}</button>
        ))}
        <p className="count" aria-live="polite">
          {ahead.length === 1 ? 'o reprezentație viitoare' : `${ahead.length} reprezentații viitoare`}
        </p>
      </div>
      {months(ahead).map(([m, list]) => (
        <section key={m}>
          <h2 className="month">{monthName(`${m}-01`)} {m.slice(0, 4)}</h2>
          <ul className="perfs">{list.map((r) => <PerformanceRow key={r.date + r.time + r.show} row={r} />)}</ul>
        </section>
      ))}
      {!ahead.length && <p className="note">La {checked} nu era publicată nicio altă reprezentație.</p>}
      {past.length > 0 && (
        <details className="past">
          <summary>Reprezentații trecute ({past.length})</summary>
          {months(past).map(([m, list]) => (
            <section key={m}>
              <h2 className="month">{monthName(`${m}-01`)} {m.slice(0, 4)}</h2>
              <ul className="perfs">{list.map((r) => <PerformanceRow key={r.date + r.time + r.show} row={r} past />)}</ul>
            </section>
          ))}
        </details>
      )}
    </>
  )
}
