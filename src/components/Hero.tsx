import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen: black on the logo's cyan. On the home page a photo stands beside it, cut to the house of the logo. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.photo ? 'hero-home' : 'hero-page'}`}>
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
      {hero.photo && (
        <figure className="house">
          <div className="house-cut">
            <Picture eager media={hero.photo.image} />
          </div>
          {hero.photo.caption && <figcaption>{hero.photo.caption}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)
