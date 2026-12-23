import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** First screen of every page, on the navy of the badge. The home page also carries its winged staff. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.drawing ? 'hero hero-home' : 'hero'}>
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
      {hero.drawing && (
        // eslint-disable-next-line @next/next/no-img-element
        <img alt="" className="emblem" fetchPriority="high" height={452} src="/emblema.svg" width={828} />
      )}
    </div>
  </section>
)
