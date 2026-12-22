import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Building } from './Building'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Top of a page. The front page has the drawing of the building, whose ground runs across the screen. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
    <div className={`wrap${hero.image ? ' hero-split' : ''}`}>
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {home && <Building />}
      {hero.image && <Picture media={hero.image} priority />}
    </div>
  </section>
)
