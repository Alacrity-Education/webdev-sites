import React from 'react'
import type { Hero as HeroData } from '@/types'
import { HeatingDrawing } from './HeatingDrawing'
import { Buttons, joined, Md } from './Md'

/** First screen of every page; the home page adds the drawing. */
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
      {hero.drawing && <HeatingDrawing />}
    </div>
  </section>
)
