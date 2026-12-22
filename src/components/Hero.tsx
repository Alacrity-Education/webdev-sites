import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. The company's photos are 1000 px wide at most, so they stand beside the text.
 *  On the home page the photo sits under the handrail of the logo. */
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
        <div className="hero-frame">
          {home && (
            <svg aria-hidden="true" className="rail" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path d="M.3 46V21Q.3 17.4 2.2 17L97.6.6Q99.7.3 99.7 4V30" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
            </svg>
          )}
          <div className="hero-crop">
            <Picture focus={hero.focus} media={hero.image} priority />
          </div>
        </div>
        {hero.caption && <figcaption><Md>{hero.caption}</Md></figcaption>}
      </figure>
    )}
  </section>
)
