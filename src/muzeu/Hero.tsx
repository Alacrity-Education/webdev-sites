import React from 'react'
import { getMuseum } from './content'
import { OpenNow } from './OpenNow'
import type { Hero } from './types'
import { A, Actions, Inline, Picture } from './ui'

/** Hours, prices and address: what a visitor needs before anything else. */
export async function VisitPanel() {
  const m = await getMuseum()
  const main = m.locations[0]!
  return (
    <div className="visit-panel">
      <div>
        <h2>Program</h2>
        <p className="big">
          {m.hours.open}–{m.hours.closes}
        </p>
        <p>
          {m.hours.days}. {m.hours.closed}.<br />
          Ultimul acces: {m.hours.lastEntry}.
        </p>
        <p>
          <OpenNow fallback="Program obișnuit" />
        </p>
      </div>
      <div>
        <h2>Bilete la muzeu</h2>
        <dl className="fees">
          {main.fees.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.price}</dd>
            </div>
          ))}
        </dl>
        <A href="/vizita#tarife" className="more">
          Toate tarifele
        </A>
      </div>
      <div>
        <h2>Unde</h2>
        <p>
          {main.address}
          <br />
          <a href={m.phoneHref}>{m.phone}</a>
        </p>
        <A href={main.map} className="more">
          Vezi pe hartă
        </A>
      </div>
    </div>
  )
}

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) => {
  if (hero.type === 'home')
    return (
      <section className="hero-home">
        {hero.image && <Picture image={hero.image} eager className="hero-bg" />}
        <div className="wrap">
          <h1>{hero.title}</h1>
          {hero.lead && (
            <p className="lead">
              <Inline text={hero.lead} />
            </p>
          )}
          <VisitPanel />
          {hero.caption && <p className="hero-caption">{hero.caption}</p>}
        </div>
      </section>
    )

  return (
    <section className={`hero hero-${hero.type}${hero.image ? ' has-image' : ''}`}>
      <div className="wrap">
        <div className="hero-text">
          {hero.date && <p className="hero-date">{hero.date}</p>}
          {hero.kicker && <p className="kicker">{hero.kicker}</p>}
          <h1>{hero.title}</h1>
          {hero.lead && (
            <p className="lead">
              <Inline text={hero.lead} />
            </p>
          )}
          <Actions links={hero.links} />
        </div>
        {hero.image && (
          <figure className={hero.image.width < 700 ? 'is-small' : undefined}>
            <Picture image={hero.image} eager sizes="(min-width: 960px) 55vw, 100vw" />
            {hero.caption && <figcaption>{hero.caption}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
}
