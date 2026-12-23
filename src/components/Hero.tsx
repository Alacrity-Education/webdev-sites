import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Front page: text on the brand colour, with a photo cut like the notched band of the logo.
 *  Other pages: title and text, with a photo beside them if there is one. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
    <div className={`wrap${hero.image ? ' hero-split' : ''}`}>
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.image && (
        <figure>
          <Picture focus={hero.focus} media={hero.image} priority sizes="(max-width: 896px) 100vw, 700px" />
        </figure>
      )}
    </div>
  </section>
)
