import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Leaves } from './Leaves'
import { Buttons, joined, Md } from './Md'

/** First screen. Home: text beside the four leaves. Other pages: title and lead on the pale tint. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero hero-page'}>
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
      {home && <Leaves />}
    </div>
  </section>
)
