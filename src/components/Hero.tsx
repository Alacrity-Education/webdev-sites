import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Field } from './Field'
import { Buttons, joined, Md } from './Md'

/** First screen. The home page stands on the drawn field; the other pages have a flat green bar. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : 'hero-bar'}`}>
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {home && <Field />}
  </section>
)
