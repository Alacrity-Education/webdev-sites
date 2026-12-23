import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined } from './Md'
import { Sign } from './Sign'

export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.sign ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        {hero.parent && (
          <p className="parent">
            <A href={hero.parent.href}>{hero.parent.label}</A>
          </p>
        )}
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
      </div>
      {hero.sign && <Sign className="hero-sign" />}
    </div>
  </section>
)
