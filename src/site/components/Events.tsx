'use client'
import React from 'react'
import type { EventDoc, Photo } from '../content'
import { dayNumber, formatDate, formatRange, monthName, type Now } from '../lib/dates'
import { useNow } from '../lib/useNow'
import { Pic, Sun } from './ui'

export type Card = Pick<EventDoc, 'slug' | 'href' | 'title' | 'start' | 'end' | 'time' | 'place' | 'entry' | 'intro'> & {
  poster?: Photo
}

/** An event counts as over once its last day has passed, or two hours after it starts that day. */
export const over = (e: { end: string; time?: string }, now: Now) => {
  if (e.end !== now.ymd) return e.end < now.ymd
  if (!e.time) return false
  const [h, m] = e.time.split(':').map(Number)
  return now.minutes > h! * 60 + m! + 120
}

export const EventCard = ({ e, level = 3 }: { e: Card; level?: 2 | 3 }) => {
  const H = `h${level}` as 'h2' | 'h3'
  return (
    <li className="card">
      <a href={e.href ?? `/evenimente/${e.slug}`}>
        <span className="card-pic">
          {e.poster ? (
            <Pic alt="" photo={e.poster} sizes="(min-width: 1024px) 290px, (min-width: 600px) 45vw, 40vw" />
          ) : (
            <span className="card-date" aria-hidden="true">
              <Sun />
              <b>{dayNumber(e.start)}</b>
              <span>{monthName(e.start)}</span>
            </span>
          )}
        </span>
        <span className="card-text">
          <span className="when">
            {formatRange(e.start, e.end)}
            {e.time && e.start === e.end ? `, ora\u00a0${e.time}` : ''}
          </span>
          <H>{e.title}</H>
          <span className="where">{e.place}</span>
        </span>
      </a>
    </li>
  )
}

/** Splits events into announced and past in the visitor's browser, on Romanian time. */
export function EventGroups({
  events,
  checked,
  limit,
  facebook,
}: {
  events: Card[]
  checked: string
  limit: number
  facebook: string
}) {
  const now = useNow() ?? { ymd: checked, minutes: 0 }
  const next = events.filter((e) => !over(e, now)).reverse()
  const past = events.filter((e) => over(e, now)).slice(0, limit)
  const seen = (
    <>
      Verificat pe {formatDate(checked)}. Evenimentele noi apar și pe{' '}
      <a href={facebook}>
        pagina de Facebook<span aria-hidden="true">{'\u00a0'}↗</span>
      </a>
      .
    </>
  )
  return (
    <>
      {next.length ? (
        <>
          <ul className="cards">
            {next.map((e) => (
              <EventCard e={e} key={e.slug} />
            ))}
          </ul>
          <p className="note">{seen}</p>
        </>
      ) : (
        <div className="notice">
          <p>
            <strong>Niciun eveniment viitor nu este anunțat pe site-⁠ul oficial.</strong> {seen}
          </p>
        </div>
      )}
      <h3 className="sub">Evenimente încheiate</h3>
      <ul className="cards">
        {past.map((e) => (
          <EventCard e={e} key={e.slug} />
        ))}
      </ul>
    </>
  )
}
