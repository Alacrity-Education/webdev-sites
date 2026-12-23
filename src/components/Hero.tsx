import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { SignalDrawing } from './SignalDrawing'

/** First screen, black on the olive of the company's logo. The home page adds the drawing of a light signal. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.drawing ? 'hero-home' : 'hero-page'}`}>
    <div className="wrap hero-row">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.drawing && (
        <div className="hero-drawing">
          <SignalDrawing />
        </div>
      )}
    </div>
  </section>
)
