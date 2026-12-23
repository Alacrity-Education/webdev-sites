import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Scorpion } from './Logo'
import { Buttons, joined, Md } from './Md'

/** Top of a page. The front page has the emblem's scorpion, large, on the company's red. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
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
      {home && <Scorpion className="hero-mark" />}
    </div>
  </section>
)
