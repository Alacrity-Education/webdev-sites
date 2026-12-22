'use client'

import React from 'react'

import type { EventDoc } from './content'
import { A, nb, Photo, when } from './ui'
import { useNow } from './useNow'

export const EventPicture: React.FC<{ event: EventDoc; sizes: string; eager?: boolean }> = ({
  event: e,
  ...rest
}) =>
  e.image ? (
    <Photo image={e.image} {...rest} />
  ) : (
    <div className="tile">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/sigla.svg" alt="" width="193" height="112" loading="lazy" />
    </div>
  )

const Cards: React.FC<{ events: EventDoc[]; as: 'h3' | 'h4' }> = ({ events, as: H }) => (
  <ul className="cards">
    {events.map((e) => (
      <li key={e.slug} className="card">
        <div className="card__picture">
          <EventPicture event={e} sizes="(max-width: 560px) 112px, (max-width: 1000px) 50vw, 300px" />
        </div>
        <div className="card__text">
          <p className="card__meta">
            <time dateTime={e.start}>{when(e)}</time>
          </p>
          <H>
            <A href={`/evenimente/${e.slug}`}>{nb(e.title)}</A>
          </H>
          {e.place && <p className="small">{e.place}</p>}
        </div>
      </li>
    ))}
  </ul>
)

/** Upcoming first, then past, sorted in the browser: the page stays right between builds. */
export const EventList: React.FC<{
  events: EventDoc[]
  /** The day of the build, used until the browser knows the time. */
  built: string
  limit?: number
  /** Only a selection: no upcoming / past headings. */
  plain?: boolean
  facebook: string
}> = ({ events, built, limit, plain, facebook }) => {
  const today = useNow()?.ymd ?? built
  if (plain) return <Cards events={events} as="h3" />
  const upcoming = events.filter((e) => (e.end ?? e.start) >= today).reverse()
  const past = events.filter((e) => (e.end ?? e.start) < today)
  const years = limit ? [] : [...new Set(past.map((e) => e.start.slice(0, 4)))]
  return (
    <>
      {upcoming.length ? (
        <Cards events={upcoming} as="h3" />
      ) : (
        <div className="box">
          <h3>Niciun eveniment viitor anunțat</h3>
          <p>
            Așa arăta site-ul oficial la 22 decembrie 2026. Noutățile pot apărea întâi pe{' '}
            <A href={facebook}>pagina de Facebook</A> a Casei de Cultură.
          </p>
        </div>
      )}
      {limit ? (
        <>
          <h3 className="subheading">Au avut loc</h3>
          <Cards events={past.slice(0, limit)} as="h4" />
        </>
      ) : (
        years.map((y) => (
          <React.Fragment key={y}>
            <h3 className="subheading">Au avut loc în {y}</h3>
            <Cards events={past.filter((e) => e.start.startsWith(y))} as="h4" />
          </React.Fragment>
        ))
      )}
    </>
  )
}
