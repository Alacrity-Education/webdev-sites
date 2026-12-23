import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Schema } from './Schema'

/** First screen of every page. On the home page the drawing of a heating system runs under the text. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.schema ? 'hero-home' : 'hero-plain'}`}>
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      <div className="hero-more">
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {hero.schema && <Schema />}
  </section>
)
