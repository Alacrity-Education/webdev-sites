import React from 'react'
import type { Hero } from './types'
import { Actions, Inline, Picture, Waves, keep } from './ui'

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) =>
  hero.type === 'home' ? (
    <section className="hero-home">
      {hero.image && (
        <figure>
          <Picture image={hero.image} eager />
          {hero.caption && <figcaption>{hero.caption}</figcaption>}
        </figure>
      )}
      <div className="band">
        <div className="wrap">
          <h1>{hero.title}</h1>
          <div>
            {hero.lead && (
              <p className="lead">
                <Inline text={hero.lead} />
              </p>
            )}
            <Actions links={hero.links} />
          </div>
        </div>
      </div>
    </section>
  ) : (
    <section className={`wrap hero${hero.image ? ' has-image' : ''}`}>
      <div>
        <Waves />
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
          <Picture image={hero.image} eager sizes="(min-width: 960px) 36rem, 100vw" />
          {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
        </figure>
      )}
    </section>
  )
