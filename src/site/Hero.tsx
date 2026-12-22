import React from 'react'
import type { Hero } from './types'
import { Actions, Inline, Picture, Rope, keep } from './ui'

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) => {
  const home = hero.type === 'home'
  return (
    <section className={home ? 'hero hero-home' : 'hero'}>
      <div className={`wrap${hero.image ? ' has-image' : ''}`}>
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
          <figure className={hero.image.height >= hero.image.width ? 'is-portrait' : undefined}>
            {home && <Rope upright />}
            <Picture image={hero.image} eager />
            {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
}
