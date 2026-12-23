import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { WaterPath } from './WaterPath'

/** First screen of every page. The home page adds the drawing of the three basins. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.flow ? 'hero-home' : 'hero-plain'}`}>
    <div className="wrap hero-text">
      {hero.up && (
        <p className="up">
          <A href={hero.up.href}>{hero.up.label}</A>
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
    {hero.flow && <WaterPath {...hero.flow} />}
  </section>
)
