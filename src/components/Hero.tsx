import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Stator } from './Stator'

/** First screen: title and actions on the left, the round photograph or part of its ring on the right. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.home ? 'hero-home' : hero.photo ? 'hero-photo' : 'hero-plain'}`}>
    <div className="wrap hero-row">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
      </div>
      <Stator photo={hero.photo} />
    </div>
  </section>
)
