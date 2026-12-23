import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. On the home page a yellow sheet climbs over the photo in the step of the logo's line. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : 'hero-plain'}`}>
    {home && hero.image && (
      <>
        <Picture className="hero-photo" focus={hero.focus} media={hero.image} priority sizes="(min-width: 56rem) max(100vw, 66rem), max(100vw, 33rem)" />
        <div aria-hidden="true" className="hero-sheet" />
      </>
    )}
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
      {hero.caption && <p className="hero-caption">{joined(hero.caption)}</p>}
    </div>
  </section>
)
