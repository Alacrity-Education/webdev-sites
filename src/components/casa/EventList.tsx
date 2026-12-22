'use client'

import React from 'react'

import type { EventDoc } from './content'
import { A, nb, Photo, when } from './ui'
import { useNow } from './useNow'

export const EventPicture: React.FC<{ event: EventDoc; sizes: string; eager?: boolean }> = ({
  event: e,
  ...rest
}) => (e.image ? <Photo image={e.image} {...rest} /> : <div className="tile slats" aria-hidden="true" />)

const Cards: React.FC<{ events: EventDoc[]; as: 'h3' | 'h4' }> = ({ events, as: H }) => (
  <ul className="cards">
    {events.map((e) => (
      <li key={e.slug} className="card">
        <div className="card__picture">
          <EventPicture event={e} sizes="(max-width: 560px) 112px, (max-width: 1000px) 50vw, 300px" />
        </div>
        <div className="card__text">
          <p className="card__meta">{when(e)}</p>
          <H>
            <A href={`/evenimente/${e.slug}`}>{nb(e.title)}</A>
          </H>
          <p className="small">{e.kind}</p>
        </div>
      </li>
    ))}
  </ul>
)

/** `built` is the day of the build, used until the browser knows the time in Romania. */
type Props = { events: EventDoc[]; built: string }
const useToday = (built: string) => useNow()?.ymd ?? built
const isOver = (e: EventDoc, today: string) => (e.end ?? e.start) < today

export const UpcomingEvents: React.FC<Props & { facebook: string }> = ({
  events,
  built,
  facebook,
}) => {
  const today = useToday(built)
  const upcoming = events.filter((e) => !isOver(e, today)).reverse()
  if (upcoming.length) return <Cards events={upcoming} as="h3" />
  return (
    <div className="box">
      <h3>Niciun eveniment viitor anunțat</h3>
      <p>
        Așa arăta site-ul oficial la 22 decembrie 2026. Întreabă la telefon sau urmărește{' '}
        <A href={facebook}>pagina de Facebook</A> a Casei de Cultură.
      </p>
    </div>
  )
}

export const PastEvents: React.FC<Props & { limit?: number; as: 'h3' | 'h4' }> = ({
  events,
  built,
  limit,
  as,
}) => {
  const today = useToday(built)
  return <Cards events={events.filter((e) => isOver(e, today)).slice(0, limit)} as={as} />
}
