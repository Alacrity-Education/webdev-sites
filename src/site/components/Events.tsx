'use client'
import React, { useState } from 'react'
import type { AgendaItem, EventDoc, Photo } from '../content'
import { DAYS, dayNumber, formatDate, formatRange, monthName, weekday, type Now } from '../lib/dates'
import { useNow } from '../lib/useNow'
import { Eyes, Pic } from './ui'

export type Card = Pick<EventDoc, 'slug' | 'title' | 'start' | 'end' | 'time' | 'place' | 'entry' | 'intro'> & {
  poster?: Photo
}

/** An event counts as over once its last day has passed, or two hours after it starts that day. */
export const over = (e: { end: string; time?: string }, now: Now) => {
  if (e.end !== now.ymd) return e.end < now.ymd
  if (!e.time) return false
  const [h, m] = e.time.split(':').map(Number)
  return now.minutes > h! * 60 + m! + 120
}

const shortMonth = (ymd: string) => monthName(ymd).slice(0, 3)

export const EventCard = ({ e, level = 3 }: { e: Card; level?: 2 | 3 }) => {
  const H = `h${level}` as 'h2' | 'h3'
  return (
    <li className="card">
      <a href={`/evenimente/${e.slug}`}>
        <span className="card-pic">
          {e.poster ? (
            <Pic alt="" photo={e.poster} sizes="(min-width: 1024px) 290px, (min-width: 600px) 45vw, 40vw" />
          ) : (
            <span className="card-date" aria-hidden="true">
              <b>{e.end === e.start ? dayNumber(e.start) : `${dayNumber(e.start)}–${dayNumber(e.end)}`}</b>
              {monthName(e.start)}
              <Eyes className="card-eyes" />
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
  return (
    <>
      {next.length ? (
        <ul className="cards">
          {next.map((e) => (
            <EventCard e={e} key={e.slug} />
          ))}
        </ul>
      ) : (
        <div className="notice">
          <p>
            <strong>Niciun eveniment viitor nu este anunțat încă.</strong> Am verificat site-ul oficial pe{' '}
            {formatDate(checked)}. Anunțurile noi apar de obicei și pe{' '}
            <a href={facebook}>
              pagina de Facebook<span aria-hidden="true">{'\u00a0'}↗</span>
            </a>
            .
          </p>
        </div>
      )}
      <h3 className="sub">Au avut loc recent</h3>
      <ul className="cards">
        {past.map((e) => (
          <EventCard e={e} key={e.slug} />
        ))}
      </ul>
    </>
  )
}

const FILTERS = [
  ['', 'Toate'],
  ['Organizat', 'Organizate de Centrul Cultural'],
  ['Găzduit', 'Găzduite'],
] as const

export function Agenda({ items }: { items: AgendaItem[] }) {
  const [by, setBy] = useState<string>('')
  const shown = items.filter((i) => !by || i.by === by)
  const months = [...new Set(shown.map((i) => i.start.slice(0, 7)))]
  return (
    <>
      <div className="filters" role="group" aria-label="Arată evenimentele">
        {FILTERS.map(([v, label]) => (
          <button aria-pressed={by === v} key={label} onClick={() => setBy(v)} type="button">
            {label}
          </button>
        ))}
        <span aria-live="polite" className="count">
          {shown.length} {shown.length >= 20 ? 'de evenimente' : 'evenimente'}
        </span>
      </div>
      <div className="agenda">
        {months.map((m) => (
          <section key={m}>
            <h3>{monthName(`${m}-01`)}</h3>
            <ul>
              {shown
                .filter((i) => i.start.startsWith(m))
                .map((i) => (
                  <li key={i.start + i.title}>
                    <span className="a-date">
                      {i.end === i.start ? dayNumber(i.start) : `${dayNumber(i.start)}–${dayNumber(i.end)}`}{' '}
                      {shortMonth(i.start)}
                      <span className="a-day"> {i.end === i.start ? DAYS[weekday(i.start)] : ''}</span>
                    </span>
                    <span className="a-title">{i.href ? <a href={i.href}>{i.title}</a> : i.title}</span>
                    <span className="a-by">{i.by}</span>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
