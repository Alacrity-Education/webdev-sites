import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Boom } from './Boom'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page: title, short text, buttons and, where there is one, a photo beside them. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
    <div className={hero.image ? 'wrap hero-split' : 'wrap'}>
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.image && <Picture media={hero.image} priority />}
    </div>
    {home && <Boom water="pale" />}
  </section>
)
