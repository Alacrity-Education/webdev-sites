import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Globe } from './Globe'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. The home page shows its photo inside the globe of the logo. */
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
      {hero.image && home && <Globe focus={hero.focus} media={hero.image} />}
      {hero.image && !home && (
        <figure>
          <Picture focus={hero.focus} media={hero.image} priority />
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)
