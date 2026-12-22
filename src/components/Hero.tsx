import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Room } from './Room'

/** First screen of every page. The two front pages (ro, en) add the drawing of the lit room. */
export const Hero: React.FC<{ hero: HeroData; drawing?: boolean }> = ({ hero, drawing }) => (
  <section className={drawing ? 'hero hero-room' : 'hero'}>
    {drawing && <Room />}
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
  </section>
)
