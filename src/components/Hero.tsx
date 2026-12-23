import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Building } from './Building'
import { A, Buttons, joined, Md } from './Md'

/** First screen. On the home page a building cut open stands beside the title. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.building ? 'hero hero-home' : 'hero hero-page'}>
    <div className="hero-text">
      {hero.back && (
        <p className="back">
          <A href={hero.back.href}>{hero.back.label}</A>
        </p>
      )}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.building && <Building />}
  </section>
)
