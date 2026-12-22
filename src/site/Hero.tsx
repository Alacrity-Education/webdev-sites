import React from 'react'
import type { Hero } from './types'
import { Actions, Inline, Picture, keep } from './ui'

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) =>
  hero.type === 'home' ? (
    <section className="hero-home">
      <div className="panel">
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
          <Picture image={hero.image} eager />
          {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
        </figure>
      )}
    </section>
  ) : (
    <section className="hero">
      <div className="wrap">
        <h1>{keep(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Inline text={hero.lead} />
          </p>
        )}
        <Actions links={hero.links} />
      </div>
    </section>
  )
