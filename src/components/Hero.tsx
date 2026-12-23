import React from 'react'
import type { Hero as HeroData } from '@/types'
import { House } from './House'
import { Arc } from './Logo'
import { Buttons, joined, Md } from './Md'

/** First screen. Home: text and drawing under the roof made from the logo's arc. Other pages: the title under the arc, as in the logo. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero hero-page'}>
    <div className="wrap">
      {!home && <Arc />}
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {home && <House />}
    </div>
  </section>
)
