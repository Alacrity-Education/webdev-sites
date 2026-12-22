import React from 'react'
import { getMuseum } from './content'
import { OpenNow } from './OpenNow'
import type { Hero } from './types'
import { A, Actions, Inline, Picture } from './ui'

/** Hours, prices and address, directly under the photograph on the front page. */
export async function VisitPanel() {
  const m = await getMuseum()
  const main = m.locations[0]!
  return (
    <div className="visit">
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
        <p>
          <A href="/vizita#tarife" className="more">
            Toate tarifele
          </A>
        </p>
      </div>
      <div>
        <h2>Unde</h2>
        <p>
          {main.address}
          <br />
          <a href={m.phoneHref}>{m.phone}</a>
          <br />
          <a href={`mailto:${m.email}`}>{m.email}</a>
        </p>
        <p>
          <A href={main.map} className="more">
            Vezi pe hartă
          </A>
        </p>
        <p>
          <A href="/contact" className="more">
            Contact
          </A>
        </p>
      </div>
    </div>
  )
}

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) => {
  if (hero.type === 'home')
    return (
      <section className="hero-home">
        <div className="hero-photo">
          {hero.image && <Picture image={hero.image} eager />}
          <div className="wrap">
            <h1>{hero.title}</h1>
            <Actions links={hero.links} />
          </div>
        </div>
        {hero.caption && <p className="wrap caption">{hero.caption}</p>}
      </section>
    )

  const kicker = [hero.kicker, hero.date].filter(Boolean).join(' · ')
  return (
    <section className={`wrap hero${hero.image ? ' has-image' : ''}`}>
      <div>
        {kicker && <p className="kicker">{kicker}</p>}
        <h1>{hero.title}</h1>
        {hero.lead && (
          <p className="lead">
            <Inline text={hero.lead} />
          </p>
        )}
        <Actions links={hero.links} />
      </div>
      {hero.image && (
        <figure style={{ maxWidth: hero.image.width }}>
          <Picture image={hero.image} eager sizes="(min-width: 960px) 36rem, 100vw" />
          {hero.caption && <figcaption>{hero.caption}</figcaption>}
        </figure>
      )}
    </section>
  )
}
