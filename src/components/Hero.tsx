import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Room } from './Room'

/** First screen of every page. The two front pages (ro, en) add the strip with the room under the text. */
export const Hero: React.FC<{ hero: HeroData; drawing?: boolean }> = ({ hero, drawing }) => (
  <section className={drawing ? 'hero hero-room' : 'hero'}>
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      <div>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {drawing && <Room />}
  </section>
)
