import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Diamond } from './Diamond'
import { Buttons, joined } from './Md'

export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.diamond ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div>
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
      </div>
      {hero.diamond && <Diamond parts={hero.diamond} />}
    </div>
  </section>
)
