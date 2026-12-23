import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Drawing } from './Drawing'
import { Buttons, joined, Md } from './Md'

/** Top of every page, on the yellow of the badge. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero${home ? ' hero-home' : ''}`}>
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
      {hero.scene && <Drawing scene={hero.scene} />}
    </div>
  </section>
)
