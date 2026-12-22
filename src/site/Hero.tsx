import React from 'react'
import type { Hero } from './types'
import { Actions, Band, Inline, Picture, keep } from './ui'

const Lead: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="lead">
      <Inline text={text} />
    </p>
  ) : null

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) =>
  hero.type === 'home' ? (
    <section className="hero-home">
      {hero.image && (
        <figure>
          <Picture image={hero.image} eager sizes="(max-width: 799px) 150vw, 100vw" />
        </figure>
      )}
      <div className="wrap">
        <div className="title-block">
          <Band cells={9} />
          <h1>{hero.title}</h1>
          <Lead text={hero.lead} />
          <Actions links={hero.links} />
        </div>
      </div>
    </section>
  ) : (
    <section className={`hero${hero.image ? ' has-image' : ''}`}>
      <div className="wrap">
        <div>
          {hero.group && <p className="group">{hero.group}</p>}
          <h1>{keep(hero.title)}</h1>
          <Lead text={hero.lead} />
          <Actions links={hero.links} />
        </div>
      </div>
      {hero.image && (
        <figure>
          <Picture image={hero.image} eager sizes="(max-width: 959px) 100vw, 50vw" />
          {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
        </figure>
      )}
    </section>
  )
