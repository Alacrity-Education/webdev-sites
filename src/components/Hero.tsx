import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. On the home page the copper gutter crosses the white page to its right edge, cut square
 *  to its length like the real thing. On the other pages the photo, if any, fills the right half. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : `hero hero-page${hero.image ? ' hero-photo' : ''}`}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {hero.image && (
      <figure className="hero-image">
        <Picture media={hero.image} priority sizes={home ? '(min-width: 56rem) 64vw, 120vw' : undefined} />
        {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
      </figure>
    )}
  </section>
)
