import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Aircraft } from './Aircraft'
import { Buttons, joined, Md } from './Md'

/** First screen. The home page has the plan of an aircraft; the other pages a plain sky band. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : 'hero-bar'}`}>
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
      {home && <Aircraft />}
    </div>
  </section>
)
