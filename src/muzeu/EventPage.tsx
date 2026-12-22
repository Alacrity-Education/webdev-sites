import React from 'react'
import { EventCard, until, when } from './Blocks'
import { getEvents, pathOf } from './content'
import { State } from './Live'
import type { EventDoc } from './types'
import { A, Paragraphs, Picture, keep } from './ui'

/** An exhibition or an event: dates and place, photo, text, link to the original article. */
export async function EventPage({ e }: { e: EventDoc }) {
  const show = e.type === 'expozitie'
  const others = (await getEvents()).filter((o) => o.id !== e.id && o.type === e.type).slice(0, 3)
  return (
    <>
      <section className="wrap title">
        <p className="kicker">
          <A href={show ? '/expozitii' : '/evenimente'}>{show ? 'Expoziții temporare' : 'Evenimente'}</A>
        </p>
        <h1>{keep(e.title)}</h1>
        <State start={e.start} end={until(e)} exhibition={show} />
      </section>
      <section className="block event">
        <div className="wrap">
          <div className="prose">
            <Paragraphs body={e.body} />
            <p className="note">
              Sursa: <A href={e.source}>articolul Arhiepiscopiei Dunării de Jos</A>
            </p>
          </div>
          <div>
            <dl className="event-facts">
              <dt>Când</dt>
              <dd>{keep(when(e))}</dd>
              {e.place && (
                <>
                  <dt>Unde</dt>
                  <dd>{keep(e.place)}</dd>
                </>
              )}
            </dl>
            {e.image && (
              <figure>
                <Picture image={e.image} eager sizes="(min-width: 900px) 40rem, 100vw" />
                <figcaption>{keep(e.caption ?? e.image.alt)}</figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <h2>{show ? 'Alte expoziții' : 'Alte evenimente'}</h2>
          <ul className="cards">
            {others.map((o) => (
              <EventCard key={o.id} e={o} href={pathOf(o)} />
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
