import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Road } from './Vehicles'

export const Hero: React.FC<{ hero: HeroData; nav?: React.ReactNode }> = ({ hero, nav }) => (
  <section className={hero.road ? 'hero' : 'page-head'}>
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead"><Md>{hero.lead}</Md></p>}
      <Buttons actions={hero.actions} />
      {nav}
    </div>
    {hero.road && <Road />}
  </section>
)
