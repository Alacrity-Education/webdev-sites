'use client'
import React from 'react'
import type { Card } from '../content'
import { DAYS, dayNumber, formatDate, monthName, weekday, type Now } from '../lib/dates'
import { useNow } from '../lib/useNow'
import { Arc, Pic } from './ui'

/** An event counts as over two hours after it starts. */
export const over = (e: { start: string; time: string }, now: Now) => {
  if (e.start !== now.ymd) return e.start < now.ymd
  const [h, m] = e.time.split(':').map(Number)
  return now.minutes > h! * 60 + m! + 120
}
const hall = (place: string) => place.split(',')[0]

const EventCard = ({ e }: { e: Card }) => (
  <li className="card">
    <a href={`/program/${e.slug}`}>
      <span className="card-pic">
        {e.poster ? (
          <Pic alt="" photo={e.poster} />
        ) : (
          <span aria-hidden="true" className="card-date">
            <b>{dayNumber(e.start)}</b>
            {monthName(e.start)}
            <Arc className="card-arc" />
          </span>
        )}
      </span>
      <span className="card-text">
        <span className="when">
          {DAYS[weekday(e.start)]}, {formatDate(e.start)}, ora{'\u00a0'}
          {e.time}
        </span>
        <h3>{e.title}</h3>
        <span className="where">{hall(e.place)}</span>
        <span className="by">{e.by.join(' și ')}</span>
      </span>
    </a>
  </li>
)

/** The next event, in the band under the opening photo. */
export function NextEvent({ events, checked }: { events: Card[]; checked: string }) {
  const now = useNow() ?? { ymd: checked, minutes: 0 }
  const e = events.filter((x) => !over(x, now)).at(-1)
  if (!e)
    return (
      <p className="next-none">
        Niciun eveniment viitor în lista verificată pe {formatDate(checked)}.{' '}
        <a href="/program">Vezi programul</a>
      </p>
    )
  return (
    <a className="next" href={`/program/${e.slug}`}>
      <span className="next-label">Urmează</span>
      <span className="next-date">
        <b>{dayNumber(e.start)}</b> {monthName(e.start)}
      </span>
      <span className="next-title">{e.title}</span>
      <span>
        {DAYS[weekday(e.start)]}, ora{'\u00a0'}
        {e.time}, {hall(e.place)}
      </span>
    </a>
  )
}

/** Splits events into announced and past in the visitor's browser, on Romanian time. */
export function EventList({
  events,
  checked,
  show,
  limit = 99,
  empty,
}: {
  events: Card[]
  checked: string
  show: 'next' | 'past'
  limit?: number
  empty: React.ReactNode
}) {
  const now = useNow() ?? { ymd: checked, minutes: 0 }
  const list =
    show === 'next'
      ? events.filter((e) => !over(e, now)).reverse()
      : events.filter((e) => over(e, now))
  if (!list.length) return <p className="notice">{empty}</p>
  return (
    <ul className="cards">
      {list.slice(0, limit).map((e) => (
        <EventCard e={e} key={e.slug} />
      ))}
    </ul>
  )
}

/** Hides its contents once the event is over: no ticket button for a past concert. */
export function UntilOver({
  start,
  time,
  children,
}: {
  start: string
  time: string
  children: React.ReactNode
}) {
  const now = useNow()
  return now && over({ start, time }, now) ? null : <>{children}</>
}

/** Shown on an event's page once it is over. */
export function Ended({ start, time }: { start: string; time: string }) {
  const now = useNow()
  if (!now || !over({ start, time }, now)) return null
  return (
    <p className="notice">
      <strong>Data acestui eveniment a trecut.</strong> <a href="/program">Vezi ce urmează</a>
    </p>
  )
}
