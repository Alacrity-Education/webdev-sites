import React from 'react'
import { Drawing } from '@/drawings'
import { Scene } from '@/drawings/Scene'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'

/** First screen. The home page stands on the drawn house and hall; product pages show their own drawing. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.scene ? 'hero-home' : hero.drawing ? 'hero-drawing' : 'hero-plain'}`}>
    <div className="wrap hero-row">
      <div className="hero-text">
        {hero.parent && (
          <p className="parent">
            <A href={hero.parent.href}>{hero.parent.label}</A>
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
      {hero.drawing && <Drawing name={hero.drawing} />}
    </div>
    {hero.scene && <Scene />}
  </section>
)
