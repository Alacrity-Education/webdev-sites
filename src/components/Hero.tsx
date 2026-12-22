import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. The company's photos are about 600 px wide, so they stand beside the text, never across the page. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero wrap ${hero.image ? 'hero-photo' : 'hero-plain'}${home ? ' hero-home' : ''}`}>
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
      <figure className="hero-image">
        <Picture focus={hero.focus} media={hero.image} priority />
        {hero.caption && <figcaption>{hero.caption}</figcaption>}
      </figure>
    )}
  </section>
)
