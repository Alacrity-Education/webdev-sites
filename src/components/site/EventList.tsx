'use client'

import React from 'react'

import type { EventDoc } from './content'
import { DAYS, formatDate, weekday } from './dates'
import { A, Button, nb, Photo, when } from './ui'
import { useNow } from './useNow'

type Lists = { events: EventDoc[]; built: string; facebook: string }

export const EventPicture: React.FC<{ event: EventDoc; sizes: string; eager?: boolean }> = ({
  event: e,
  ...rest
}) =>
  e.image ? (
    <Photo image={e.image} {...rest} />
  ) : (
    <span className="tile">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/sigla.svg" alt="" width="805" height="895" loading="lazy" />
    </span>
  )

const Cards: React.FC<{ events: EventDoc[]; as?: 'h3' | 'h4' }> = ({ events, as: H = 'h3' }) => (
  <ul className="cards">
    {events.map((e) => (
      <li key={e.slug} className="card">
        <div className="card__poster">
          <EventPicture event={e} sizes="(max-width: 560px) 120px, (max-width: 1000px) 45vw, 280px" />
        </div>
        <div className="card__text">
          <p className="card__meta">{e.kind}</p>
          <H>
            <A href={`/evenimente/${e.slug}`}>{nb(e.title)}</A>
          </H>
          <p className="small">
            <time dateTime={e.start}>{when(e)}</time>
            {e.place && <span>{e.place}</span>}
          </p>
        </div>
      </li>
    ))}
  </ul>
)

/** Sorted in the browser, in Romanian time: the page stays right between builds. */
const useSplit = (events: EventDoc[], built: string) => {
  const today = useNow()?.ymd ?? built
  return {
    today,
    upcoming: events.filter((e) => e.end >= today).reverse(),
    past: events.filter((e) => e.end < today),
  }
}

const Nothing: React.FC<{ facebook: string }> = ({ facebook }) => (
  <div className="box">
    <h3>Niciun eveniment viitor anunțat</h3>
    <p>
      Verificat pe site-ul oficial la 22 decembrie 2026. Noutățile apar și pe{' '}
      <A href={facebook}>pagina de Facebook</A> a Casei de Cultură.
    </p>
  </div>
)

const Featured: React.FC<{ event: EventDoc; today: string }> = ({ event: e, today }) => {
  const one = e.start === e.end
  const day = one && e.start === today ? 'Astăzi' : DAYS[weekday(e.start)]!
  return (
    <article className="next">
      <div className="next__poster">
        <EventPicture event={e} sizes="(max-width: 700px) 80vw, 340px" />
      </div>
      <div className="next__text">
        <p className="next__when">
          {one ? (
            <time dateTime={e.start}>
              <b>{day[0]!.toUpperCase() + day.slice(1)}</b>, {formatDate(e.start)}
              {e.time && `, ora\u00a0${e.time}`}
            </time>
          ) : (
            when(e)
          )}
        </p>
        <h3>{nb(e.title)}</h3>
        <p>{nb(e.summary)}</p>
        <p>
          {[e.place, e.price].filter(Boolean).map((x) => (
            <span key={x} className="next__fact">
              {x}
            </span>
          ))}
        </p>
        <p className="more">
          <Button link={{ label: 'Detalii', href: `/evenimente/${e.slug}` }} />
        </p>
      </div>
    </article>
  )
}

/** Home page: what comes next, large, then the latest four that took place. */
export const NextEvent: React.FC<Lists> = ({ events, built, facebook }) => {
  const { today, upcoming, past } = useSplit(events, built)
  return (
    <>
      <section className="section">
        <div className="wrap">
          <h2 className="heading">Ce urmează</h2>
          {upcoming[0] ? <Featured event={upcoming[0]} today={today} /> : <Nothing facebook={facebook} />}
          {upcoming.length > 1 && (
            <div className="more">
              <Cards events={upcoming.slice(1, 5)} />
            </div>
          )}
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2 className="heading">Au avut loc de curând</h2>
          <Cards events={past.slice(0, 4)} />
          <p className="more">
            <Button link={{ label: 'Toate evenimentele', href: '/evenimente' }} line />
          </p>
        </div>
      </section>
    </>
  )
}

/** Events page: everything, upcoming first, past ones by year. */
export const EventList: React.FC<Lists> = ({ events, built, facebook }) => {
  const { today, upcoming, past } = useSplit(events, built)
  const years = [...new Set(past.map((e) => e.start.slice(0, 4)))]
  return (
    <>
      <h2 className="heading">Ce urmează</h2>
      {upcoming[0] ? <Featured event={upcoming[0]} today={today} /> : <Nothing facebook={facebook} />}
      {upcoming.length > 1 && (
        <div className="more">
          <Cards events={upcoming.slice(1)} />
        </div>
      )}
      {years.map((y) => (
        <React.Fragment key={y}>
          <h2 className="heading heading--next">Au avut loc în {y}</h2>
          <Cards events={past.filter((e) => e.start.startsWith(y))} />
        </React.Fragment>
      ))}
    </>
  )
}
