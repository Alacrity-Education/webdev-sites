import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Hand } from './Hand'
import { Buttons, joined } from './Md'

/** The front page has a coloured first screen with the drawing; every other page a plain title. */
export const Hero: React.FC<{ hero: HeroData; children?: React.ReactNode }> = ({ hero, children }) => (
  <section className={hero.drawing ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        {children}
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
      </div>
      {hero.drawing && <Hand />}
    </div>
  </section>
)
