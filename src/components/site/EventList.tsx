'use client'

import React from 'react'

import type { EventDoc } from './content'
import { dayNumber, formatRange, monthName } from './dates'
import { A, Button, nb, Photo, when } from './ui'
import { useNow } from './useNow'

type Lists = { events: EventDoc[]; built: string; facebook: string }

/** Upcoming or past is decided in the browser, in Romanian time: the page stays right between builds. */
const useSplit = (events: EventDoc[], built: string) => {
  const today = useNow()?.ymd ?? built
  return {
    upcoming: events.filter((e) => e.end >= today).reverse(),
    past: events.filter((e) => e.end < today),
  }
}

const Nothing: React.FC<{ facebook: string }> = ({ facebook }) => (
  <div className="box">
    <h3>Programul următor nu este încă anunțat</h3>
    <p>
      La 22 decembrie 2026, site-ul oficial nu avea publicat niciun eveniment după 18 decembrie. Noutățile apar
      în <A href="https://culturaradauti.ro/calendar/">calendarul oficial</A> și pe{' '}
      <A href={facebook}>pagina de Facebook</A> a Casei de Cultură.
    </p>
  </div>
)

/** "19–22 / noiembrie", or "22 / septembrie – 1 octombrie" across two months. */
const Day: React.FC<{ event: EventDoc }> = ({ event: { start, end } }) => {
  const oneMonth = start.slice(0, 7) === end.slice(0, 7)
  return (
    <time dateTime={start} className="agenda__day">
      <b>{oneMonth && start !== end ? `${dayNumber(start)}–${dayNumber(end)}` : dayNumber(start)}</b>{' '}
      <span>
        {monthName(start)}
        {!oneMonth && ` – ${dayNumber(end)}\u00a0${monthName(end)}`}
      </span>
    </time>
  )
}

/** One event per line: the day, the poster, what and where. */
const Rows: React.FC<{ events: EventDoc[] }> = ({ events }) => (
  <ul className="agenda">
    {events.map((e) => (
      <li key={e.slug}>
        <Day event={e} />
        <div className="agenda__poster">{e.image && <Photo image={e.image} sizes="96px" />}</div>
        <div className="agenda__text">
          <p className="meta">{e.kind}</p>
          <h3>
            <A href={`/evenimente/${e.slug}`}>{nb(e.title)}</A>
          </h3>
          <p>{nb(e.summary)}</p>
          <p className="small">{[e.time && `ora ${e.time}`, e.place, e.price?.replace(/^liberă/, 'intrare liberă')].filter(Boolean).join(' · ')}</p>
        </div>
      </li>
    ))}
  </ul>
)

const Posters: React.FC<{ events: EventDoc[] }> = ({ events }) => (
  <ul className="posters">
    {events.map((e) => (
      <li key={e.slug} className="card">
        <div className="card__poster">
          {e.image && <Photo image={e.image} sizes="(max-width: 560px) 120px, (max-width: 1000px) 45vw, 290px" />}
        </div>
        <div className="card__text">
          <p className="meta">{formatRange(e.start, e.end)}</p>
          <h3>
            <A href={`/evenimente/${e.slug}`}>{nb(e.title)}</A>
          </h3>
          <p className="small">{e.kind}</p>
        </div>
      </li>
    ))}
  </ul>
)

/** Home page: what comes next, then the latest four that took place. */
export const HomeEvents: React.FC<Lists> = ({ events, built, facebook }) => {
  const { upcoming, past } = useSplit(events, built)
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="heading">Ce urmează</h2>
        {upcoming.length ? <Rows events={upcoming.slice(0, 5)} /> : <Nothing facebook={facebook} />}
        {past.length > 0 && (
          <>
            <h2 className="heading heading--next">Din programul recent</h2>
            <Posters events={past.slice(0, 4)} />
          </>
        )}
        <p className="more">
          <Button link={{ label: 'Toate evenimentele', href: '/evenimente' }} line />
        </p>
      </div>
    </section>
  )
}

/** Events page: upcoming first, then what took place, by year. */
export const EventList: React.FC<Lists> = ({ events, built, facebook }) => {
  const { upcoming, past } = useSplit(events, built)
  const years = [...new Set(past.map((e) => e.start.slice(0, 4)))]
  return (
    <>
      <h2 className="heading">Ce urmează</h2>
      {upcoming.length ? <Rows events={upcoming} /> : <Nothing facebook={facebook} />}
      {years.map((y, i) => (
        <React.Fragment key={y}>
          <h2 className="heading heading--next" id={i ? undefined : 'incheiate'}>
            Din programul anului {y}
          </h2>
          <Rows events={past.filter((e) => e.start.startsWith(y))} />
        </React.Fragment>
      ))}
    </>
  )
}

/** On an event's page: the ticket button before it, a plain word after it. */
export const EventStatus: React.FC<{ event: Pick<EventDoc, 'start' | 'end' | 'time' | 'tickets'>; built: string }> = ({
  event: e,
  built,
}) => {
  const today = useNow()?.ymd ?? built
  if (e.end < today) return <p className="status">Eveniment încheiat ({when(e)})</p>
  return e.tickets ? (
    <p className="buttons">
      <Button link={{ label: 'Cumpără bilete', href: e.tickets }} />
    </p>
  ) : null
}
