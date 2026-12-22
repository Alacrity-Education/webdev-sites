'use client'
import React from 'react'
import { addDays, DAYS, formatDate, formatRange, weekday } from '../lib/dates'
import { eventHref, hour, over, type Card } from '../lib/events'
import { useNow } from '../lib/useNow'
import { Pic } from './ui'

export const EventCard = ({ e, level = 3 }: { e: Card; level?: 2 | 3 }) => {
  const H = `h${level}` as 'h2' | 'h3'
  return (
    <li className="card">
      <a href={eventHref(e)}>
        <span className="card-pic tall">
          <Pic
            alt=""
            photo={e.pic}
            sizes="(min-width: 1024px) 290px, (min-width: 600px) 45vw, 40vw"
          />
        </span>
        <span className="card-text">
          <span className="when">
            {formatRange(e.start, e.end)}
            {e.time && e.start === e.end ? `, ora\u00a0${hour(e.time)}` : ''}
          </span>
          <H>{e.title}</H>
          <span className="where">{e.place}</span>
        </span>
      </a>
    </li>
  )
}

const useSplit = (events: Card[], checked: string) => {
  const now = useNow() ?? { ymd: checked, minutes: 0 }
  return {
    now,
    next: events.filter((e) => !over(e, now)).reverse(),
    past: events.filter((e) => over(e, now)),
  }
}

const NoNext = ({ checked }: { checked: string }) => (
  <p>
    <strong>Niciun eveniment viitor nu este anunțat încă.</strong> Ultima verificare a anunțurilor
    oficiale: {formatDate(checked)}.
  </p>
)

/** The red strip under the photograph: the next event and its hours. */
export function NextEvent({ events, checked }: { events: Card[]; checked: string }) {
  const { now, next } = useSplit(events, checked)
  const e = next[0]
  if (!e)
    return (
      <div className="strip">
        <div className="wrap">
          <NoNext checked={checked} />
        </div>
      </div>
    )
  const label =
    e.start <= now.ymd ? 'Astăzi' : e.start === addDays(now.ymd, 1) ? 'Mâine' : 'Urmează'
  return (
    <section aria-label="Următorul eveniment" className="strip">
      <div className="wrap strip-row">
        <div className="strip-main">
          <p>
            {label}: {DAYS[weekday(e.start)]}, {formatRange(e.start, e.end)}
          </p>
          <h2>
            <a href={eventHref(e)}>{e.title}</a>
          </h2>
        </div>
        {e.program && (
          <dl className="strip-hours">
            {e.program.map(([d, h, what]) => (
              <div key={d + h}>
                <dt>{hour(h)}</dt>
                <dd>{what}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}

/** An announced event, with its poster and hours. */
const Announced = ({ e }: { e: Card }) => (
  <li className="announced">
    <Pic alt="" className="poster" eager photo={e.pic} sizes="(min-width: 700px) 290px, 92vw" />
    <div>
      <p className="when">
        {DAYS[weekday(e.start)]}, {formatRange(e.start, e.end)}
      </p>
      <h3>
        <a href={eventHref(e)}>{e.title}</a>
      </h3>
      <p>{e.intro}</p>
      {e.program && (
        <dl className="steps years">
          {e.program.map(([d, h, what]) => (
            <div key={d + h}>
              <dt>{hour(h)}</dt>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  </li>
)

/** Splits events into announced and past in the visitor's browser, on Romanian time. */
export function EventGroups({ events, checked }: { events: Card[]; checked: string }) {
  const { next, past } = useSplit(events, checked)
  return (
    <>
      <h2>Urmează</h2>
      {next.length ? (
        <ul className="plain">
          {next.map((e) => (
            <Announced e={e} key={e.slug} />
          ))}
        </ul>
      ) : (
        <div className="notice">
          <NoNext checked={checked} />
        </div>
      )}
      <h2 className="again">Au avut loc</h2>
      <ul className="cards">
        {past.map((e) => (
          <EventCard e={e} key={e.slug} />
        ))}
      </ul>
    </>
  )
}

export function RecentEvents({
  events,
  checked,
  limit,
}: {
  events: Card[]
  checked: string
  limit: number
}) {
  const { past } = useSplit(events, checked)
  return (
    <ul className="cards four">
      {past.slice(0, limit).map((e) => (
        <EventCard e={e} key={e.slug} />
      ))}
    </ul>
  )
}
