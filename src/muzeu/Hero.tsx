import React from 'react'
import type { Hero } from './types'
import { A, Actions, Fins, Inline, Picture, keep } from './ui'

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) => {
  if (hero.type === 'home')
    return (
      <section className="hero-home">
        <div className="hero-panel">
          <div>
            <h1>{keep(hero.title)}</h1>
            <p>{hero.lead}</p>
            {hero.links?.map((l) => (
              <A key={l.href} href={l.href} className="button">
                {l.label}
              </A>
            ))}
          </div>
          <Fins />
        </div>
        <div className="hero-photo">{hero.image && <Picture image={hero.image} eager />}</div>
      </section>
    )
  return (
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
            {hero.caption && <figcaption>{hero.caption}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
}
