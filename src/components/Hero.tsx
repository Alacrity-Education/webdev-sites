import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Comb } from './Comb'
import { Icon } from './Icon'
import { Buttons, joined } from './Md'

/** The front page shows the seven services beside its title; every other page a plain title. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.services ? 'hero' : 'page-head'}>
    <div className="wrap">
      {hero.icon && (
        <span className="hex">
          <Icon name={hero.icon} />
        </span>
      )}
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
      </div>
      {hero.services && <Comb />}
    </div>
  </section>
)
