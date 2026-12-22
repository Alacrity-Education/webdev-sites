'use client'
import React from 'react'
import type { Event } from './content'
import { DAYS, dayNumber, formatDate, monthName, weekday, type Now } from './dates'
import { useNow } from './useNow'

const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))
const ahead = (e: Event, now: Now | null) =>
  !!now && (e.date > now.ymd || (e.date === now.ymd && minutes(e.time) >= now.minutes))

/** One row per day, show and place; several hours are joined. */
const rows = (events: Event[]) => {
  const out: (Event & { times: string[] })[] = []
  for (const e of events) {
    const same = out.find((o) => o.date === e.date && o.title === e.title && o.place === e.place)
    if (same) same.times.push(e.time)
    else out.push({ ...e, times: [e.time] })
  }
  // Past dates come newest first, but the hours of one day still read from morning on.
  for (const o of out) o.times.sort()
  return out
}

const List = ({ events, level }: { events: Event[]; level: 3 | 4 }) => {
  const H = `h${level}` as 'h3'
  return (
    <ol className="programme">
      {rows(events).map((e) => (
        <li key={e.url}>
          <p className="when">
            <strong>
              {dayNumber(e.date)} {monthName(e.date)} {e.date.slice(0, 4)}
            </strong>
            <span>
              {DAYS[weekday(e.date)]}, ora {e.times.join(' și ')}
            </span>
          </p>
          <div>
            <H>{e.show ? <a href={`/spectacole/${e.show}`}>{e.title}</a> : e.title}</H>
            <p>{[e.note, e.place].filter(Boolean).join('. ')}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

const months = (events: Event[]) => [...new Set(events.map((e) => e.date.slice(0, 7)))]

/** What comes next, or a plain statement that nothing is published. Worked out in the
 *  browser, so the page does not go stale. */
export function Upcoming({ events, checked, level = 3 }: { events: Event[]; checked: string; level?: 3 | 4 }) {
  const now = useNow()
  const next = events.filter((e) => ahead(e, now))
  if (next.length) return <List events={next} level={level} />
  return (
    <p className="notice">
      Nicio reprezentație viitoare nu era publicată la {formatDate(checked)}, când am citit programul teatrului.
    </p>
  )
}

/** Past dates, newest month first. */
export function Past({ events, limit }: { events: Event[]; limit?: number }) {
  const now = useNow()
  const past = events.filter((e) => !ahead(e, now))
  if (limit) return <List events={past.slice(-limit).reverse()} level={3} />
  return months(past)
    .reverse()
    .map((m) => (
      <section key={m}>
        <h3 className="month">
          {monthName(`${m}-01`)} {m.slice(0, 4)}
        </h3>
        <List events={past.filter((e) => e.date.startsWith(m)).reverse()} level={4} />
      </section>
    ))
}
