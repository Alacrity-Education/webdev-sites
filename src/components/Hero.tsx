import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Drawing } from './Drawing'
import { Buttons, joined } from './Md'

/** The front page has the drawing beside the title; every other page only the title. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.drawing ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
      </div>
      {hero.drawing && <Drawing />}
    </div>
  </section>
)
