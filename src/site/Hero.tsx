import React from 'react'
import type { Hero } from './types'
import { Actions, Border, Inline, Picture, keep } from './ui'

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) =>
  hero.type === 'home' ? (
    <section className="hero-home">
      <div className="panel">
        <div>
          <Border cells={5} />
          <h1>{hero.title}</h1>
          {hero.lead && (
            <p className="lead">
              <Inline text={hero.lead} />
            </p>
          )}
          <Actions links={hero.links} />
        </div>
      </div>
      {hero.image && (
        <figure>
          <Picture image={hero.image} eager />
          {hero.caption && <figcaption>{hero.caption}</figcaption>}
        </figure>
      )}
    </section>
  ) : (
    <section className="hero">
      <div className={`wrap${hero.image ? ' has-image' : ''}`}>
        <div>
          {hero.group && <p className="group">{hero.group}</p>}
          <h1>{keep(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <Inline text={hero.lead} />
            </p>
          )}
          <Actions links={hero.links} />
        </div>
        {hero.image && (
          <figure className={hero.image.height >= hero.image.width ? 'is-portrait' : undefined}>
            <Picture image={hero.image} eager />
            {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
