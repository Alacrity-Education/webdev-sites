import React from 'react'
import { getMuseum } from './content'
import { OpenNow } from './OpenNow'
import type { Hero } from './types'
import { A, Actions, Inline, Picture, keep } from './ui'

/** Home: one photo of the place that is open, the message, and what can be visited. */
async function HomeHero({ hero }: { hero: Hero }) {
  const m = await getMuseum()
  return (
    <section className="hero-home">
      {hero.image && <Picture image={hero.image} eager sizes="(min-width: 960px) 60vw, 100vw" />}
      <div className="wrap">
        <div>
          <h1>{keep(hero.title)}</h1>
          <p className="lead">
            <Inline text={hero.lead!} />
          </p>
        </div>
        <ul className="status">
          {m.places.map((p) => (
            <li key={p.name} className={p.closed ? 'is-closed' : undefined}>
              <h2>
                <A href={p.href}>{keep(p.name)}</A>
              </h2>
              <div>
                {p.closed ? (
                  <p>
                    <strong>Închis temporar</strong>
                  </p>
                ) : (
                  p.hours.map((h) => (
                    <p key={h.days}>
                      <strong>{keep(`${h.days}: ${h.time}`)}</strong>
                    </p>
                  ))
                )}
                {p.live && (
                  <p>
                    <OpenNow hours={p.live} />
                  </p>
                )}
                {p.note && <p className="soft">{keep(p.note)}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) =>
  hero.type === 'home' ? (
    <HomeHero hero={hero} />
  ) : (
    <section className={`hero${hero.image ? ' has-image' : ''}`}>
      <div className="wrap">
        <div>
          <h1>{keep(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <Inline text={hero.lead} />
            </p>
          )}
          <Actions links={hero.links} />
        </div>
        {hero.image && (
          <figure>
            <Picture image={hero.image} eager sizes="(min-width: 960px) 38rem, 100vw" />
            {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
