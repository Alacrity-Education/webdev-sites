import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Gate } from './Gate'
import { Buttons, joined, Md } from './Md'

/** Top of a page. The front page has the drawing of an equipped entrance beside the text. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero-home' : 'hero wrap'}>
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {home && <Gate />}
  </section>
)
