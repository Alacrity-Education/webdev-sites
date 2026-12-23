import React from 'react'
import type { Hero as HeroData } from '@/types'
import { HallDrawing } from './HallDrawing'
import { Buttons, joined, Md } from './Md'

/** First screen: a flat steel-grey area with the title. The front page adds the drawing of a hall. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero${home ? ' hero-home' : ''}`}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {home && <HallDrawing />}
    </div>
  </section>
)
