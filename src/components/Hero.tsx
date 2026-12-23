import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Abacus } from './Abacus'
import { Buttons, joined } from './Md'

/** The front page has the abacus under its title; every other page a green bar. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.drawing ? 'hero' : 'page-head'}>
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} />
    </div>
    {hero.drawing && <Abacus />}
  </section>
)
