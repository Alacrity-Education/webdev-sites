import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. Home: the photo of the yard across the whole page, with a black panel over its lower edge.
 *  Other pages: the same black as a band. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero-home' : 'hero-inner'}>
    {home && hero.image && <Picture className="hero-image" focus={hero.focus} media={hero.image} priority sizes="100vw" />}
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
    </div>
  </section>
)
