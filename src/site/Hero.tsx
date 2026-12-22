import React from 'react'
import type { Hero } from './types'
import { Actions, Inline, Picture, keep } from './ui'

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) => (
  <section className={hero.type === 'home' ? 'hero hero-home' : 'hero'}>
    <div className="wrap">
      <div className="hero-text">
        {hero.group && <p className="group">{keep(hero.group)}</p>}
        <h1>{keep(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Inline text={hero.lead} />
          </p>
        )}
        <Actions links={hero.links} />
      </div>
      {hero.type === 'home' && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="desen" src="/desen.svg" width={960} height={720} alt="" fetchPriority="high" />
      )}
      {hero.image && (
        <figure>
          <Picture image={hero.image} eager />
          {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)
