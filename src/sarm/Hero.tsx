import React from 'react'
import { fmt } from './fmt'
import type { Hero } from './types'
import { Actions, Inline, Meteor, Picture } from './ui'

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) => {
  if (hero.type === 'home')
    return (
      <section className="hero-home">
        <div className="hero-panel">
          <div>
            <Meteor />
            <h1>{fmt(hero.title)}</h1>
            {hero.lead && <p className="lead">{fmt(hero.lead)}</p>}
            <Actions links={hero.links} />
          </div>
        </div>
        {hero.image && (
          <figure>
            <Picture image={hero.image} eager />
          </figure>
        )}
      </section>
    )

  return (
    <section className={`wrap hero${hero.image ? ' has-image' : ''}`}>
      <div>
        {hero.kicker && <p className="kicker">{fmt(hero.kicker)}</p>}
        <h1>{fmt(hero.title)}</h1>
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
          {hero.caption && <figcaption>{fmt(hero.caption)}</figcaption>}
        </figure>
      )}
    </section>
  )
}
