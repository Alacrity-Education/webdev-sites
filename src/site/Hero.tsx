import React from 'react'
import { SearchForm } from './SearchForm'
import type { Hero } from './types'
import { Actions, Inline, Picture, keep } from './ui'

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) => {
  const home = hero.type === 'home'
  return (
    <section className={home ? 'hero hero-home' : 'hero'}>
      <div className={`wrap${hero.image && !home ? ' has-image' : ''}`}>
        <div className="hero-text">
          {hero.group && <p className="group">{keep(hero.group)}</p>}
          <h1>{keep(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <Inline text={hero.lead} />
            </p>
          )}
          {home && <SearchForm />}
          <Actions links={hero.links} />
        </div>
        {hero.image && (
          <figure>
            <Picture image={hero.image} eager />
            {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
}
