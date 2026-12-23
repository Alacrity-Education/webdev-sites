import React from 'react'
import type { Hero as HeroData } from '@/types'
import { EuroRing } from './EuroRing'
import { Buttons, joined } from './Md'

/** The front page has a red first screen with the drawing; every other page a plain title. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.drawing ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
      </div>
      {hero.drawing && <EuroRing />}
    </div>
  </section>
)
