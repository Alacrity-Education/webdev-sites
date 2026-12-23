import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'
import { Reel } from './Reel'

/** First screen. The home page has the title on mustard beside a photo; the other pages a plain title bar. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : 'hero-bar'}`}>
    <div className={home ? 'hero-text' : 'wrap hero-text'}>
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
        <Picture media={hero.image} priority />
        {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
      </figure>
    )}
    {!home && <Reel />}
  </section>
)
