import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Circuit } from './Circuit'
import { Buttons, joined, Md } from './Md'

/** Top of a page. The front page adds the cable with one device for each service. */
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
      {home && <Circuit />}
    </div>
  </section>
)
