import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Assembly } from './Assembly'
import { Buttons, joined, Md } from './Md'

/** First screen. At home the title stands beside a junction box taken apart; elsewhere on the logo's blue. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.drawing ? 'hero hero-home' : 'hero hero-page'}>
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
      {hero.drawing && <Assembly />}
    </div>
  </section>
)
