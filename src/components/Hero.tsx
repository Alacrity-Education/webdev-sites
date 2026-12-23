import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. The home page has the works themselves, lit on a dark wall; the other pages have the title only. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.windows ? 'hero hero-home' : 'hero'}>
    <div className="wrap hero-row">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.windows && (
        <figure className="windows">
          <div>
            {hero.windows.map((w) => (
              <Picture key={w.id} media={w} priority />
            ))}
          </div>
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)
