import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. Home page: the title on yellow, a photo of the company's building site up to the edge.
 *  Other pages: the title on white, with a photo no larger than its original. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.home ? 'hero-home' : 'hero-page'}${hero.photo ? ' has-photo' : ''}`}>
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.photo && (
      <figure>
        <Picture focus={hero.photo.focus} media={hero.photo.image} priority />
        {hero.photo.caption && <figcaption>{joined(hero.photo.caption)}</figcaption>}
      </figure>
    )}
  </section>
)
