import React from 'react'
import type { Hero as HeroData } from '@/types'
import { House } from './House'
import { A, Buttons, joined, Md } from './Md'
import { ProductDrawing } from './ProductDrawing'

/** First screen: the house on the front page, a drawing of the product on its own page, only text elsewhere. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero${home ? ' hero-home' : ''}`}>
    <div className={`wrap${hero.drawing ? ' hero-drawing' : ''}`}>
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
      {hero.drawing && <ProductDrawing id={hero.drawing} />}
      {home && <House />}
    </div>
  </section>
)
