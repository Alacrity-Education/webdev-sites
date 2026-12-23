import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Scene } from './Scene'

/** First screen: at home, light blue with the drawing of a power line under the text; navy on the other pages. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.scene ? 'hero-home' : 'hero-page'}`}>
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.scene && <Scene />}
  </section>
)
