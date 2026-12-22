'use client'
import React from 'react'
import type { EventDoc } from '../content'
import { dayNumber, formatDate, formatRange, monthName, type Now } from '../lib/dates'
import { useNow } from '../lib/useNow'
import { Pic, Stitch } from './ui'

export type Card = Pick<EventDoc, 'slug' | 'title' | 'start' | 'end' | 'time' | 'place' | 'kind' | 'poster'>

/** An event is over once its last day has passed, or three hours after it starts that day. */
export const over = (e: Pick<EventDoc, 'start' | 'end' | 'time'>, now: Now) => {
  if (e.end !== now.ymd) return e.end < now.ymd
  if (!e.time || e.start !== e.end) return false
  const [h, m] = e.time.split(':').map(Number)
  return now.minutes > h! * 60 + m! + 180
}

export const EventCard = ({ e, level = 3 }: { e: Card; level?: 2 | 3 }) => {
  const H = `h${level}` as 'h2' | 'h3'
  return (
    <li className="card">
      <a href={`/evenimente/${e.slug}`}>
        <span className="card-pic">
          {e.poster ? (
            <Pic alt="" photo={e.poster} />
          ) : (
            <span aria-hidden="true" className="card-date">
              <Stitch />
              <b>{e.end === e.start ? dayNumber(e.start) : `${dayNumber(e.start)}–${dayNumber(e.end)}`}</b>
              {monthName(e.start)}
            </span>
          )}
        </span>
        <span className="card-text">
          <span className="note">
            {e.kind}, {formatRange(e.start, e.end)}
          </span>
          <H>{e.title}</H>
          <span className="note">{e.place}</span>
        </span>
      </a>
    </li>
  )
}

const useSplit = (events: Card[], checked: string) => {
  const now = useNow() ?? { ymd: checked, minutes: 0 }
  return {
    next: events.filter((e) => !over(e, now)).reverse(),
    past: events.filter((e) => over(e, now)),
  }
}

/** Splits events into announced and past in the visitor's browser, on Romanian time. */
export function EventGroups({
  events,
  checked,
  facebook,
  limit,
}: {
  events: Card[]
  checked: string
  facebook: string
  limit?: number
}) {
  const { next, past } = useSplit(events, checked)
  return (
    <>
      {next.length ? (
        <ul className="cards">
          {next.map((e) => (
            <EventCard e={e} key={e.slug} />
          ))}
        </ul>
      ) : (
        <p className="notice">
          <strong>Niciun eveniment viitor nu este anunțat.</strong> Am verificat site-⁠ul oficial pe{' '}
          {formatDate(checked)}. Noutățile apar și pe{' '}
          <a href={facebook}>
            Facebook<span aria-hidden="true">{'\u00a0'}↗</span>
          </a>
          .
        </p>
      )}
      <h3 className="sub">{limit ? 'Cele mai recente' : 'Au avut loc în 2026'}</h3>
      <ul className="cards">
        {past.slice(0, limit).map((e) => (
          <EventCard e={e} key={e.slug} />
        ))}
      </ul>
    </>
  )
}

export function Ended({ e }: { e: Pick<EventDoc, 'start' | 'end' | 'time'> }) {
  const now = useNow()
  return now && over(e, now) ? <p className="notice">Acest eveniment s-⁠a încheiat.</p> : null
}
