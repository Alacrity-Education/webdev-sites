import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. On the home page the text stands on a navy sheet that runs to the edge of the
 *  screen and the photo closes it with the rounded corner of the logo. Photos are 600 px wide, so never across the page. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : hero.image ? 'hero-photo' : 'hero-plain'}`}>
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
      {hero.image && (
        <figure className="hero-image">
          <Picture focus={hero.focus} media={hero.image} priority />
          {hero.caption && <figcaption>{hero.caption}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)
