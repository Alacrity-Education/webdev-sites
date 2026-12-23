import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. The home page writes on the sky of the photo; the other pages have a flat green band
 *  with the ear of wheat from the logo. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : 'hero-bar'}`}>
    {/* On a phone the photo is cropped to about a third of its width, so it is drawn wider than the screen. */}
    {hero.image && <Picture focus={hero.focus} media={hero.image} priority sizes="(max-width: 48rem) 1200px, max(100vw, 1700px)" />}
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
  </section>
)
