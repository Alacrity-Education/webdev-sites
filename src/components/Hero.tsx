import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Drawing } from './Drawing'

export const Hero: React.FC<{ hero: HeroData; nav?: React.ReactNode }> = ({ hero, nav }) => (
  <section className={hero.drawing ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
      </div>
      {hero.drawing && <Drawing name={hero.drawing} />}
      {nav}
    </div>
  </section>
)
