import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Title and lead, with the photo cut on the left along the open ring of the logo.
 *  Pages without a photo get the title alone. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero${hero.image ? ' hero-photo' : ''}${home ? ' hero-home' : ''}`}>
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
        <div className="ring">
          <Picture focus={hero.focus} media={hero.image} priority sizes="(min-width: 60rem) 75vw, 130vw" />
        </div>
        {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
      </figure>
    )}
  </section>
)
