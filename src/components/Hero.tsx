import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** First screen of every page. The home page has the floor under the title, from edge to edge of the screen. */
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
    </div>
    {hero.drawing && (
      // eslint-disable-next-line @next/next/no-img-element
      <img alt="" className="floor" fetchPriority="high" height={760} src={hero.drawing} width={2400} />
    )}
  </section>
)
