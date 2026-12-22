import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Lineup } from './Lineup'
import { Buttons, joined, Md } from './Md'

/** First screen: title and text. The front page adds the row of machines. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      <div className="hero-side">
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {home && <Lineup />}
  </section>
)
