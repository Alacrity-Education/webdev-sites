import React from 'react'
import type { Hero as HeroData } from '@/types'
import { HullDrawing } from './HullDrawing'
import { Buttons, joined, Md } from './Md'

/** First screen of every page. Only the home page has the drawing. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.drawing ? 'hero-home' : 'hero-plain'}`}>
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
    </div>
    {hero.drawing && <HullDrawing />}
  </section>
)
