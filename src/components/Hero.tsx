import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Captioned } from './Picture'
import { PipeDrawing } from './PipeDrawing'

/** First screen. Home: the drawing. Other pages: title on the pale tint, over a line that turns from plan to pipe. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.drawing ? 'hero-home' : 'hero-page'}`}>
    <div className="wrap hero-grid">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.photo && <Captioned photo={hero.photo} priority />}
    </div>
    {hero.drawing ? <PipeDrawing /> : <div aria-hidden="true" className="pipe-line" />}
  </section>
)
