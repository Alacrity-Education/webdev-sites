import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Captioned } from './Picture'

/** First screen. At home: the title beside a photo. Elsewhere: the title on the logo's grey, with the arcs of the emblem behind it. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.photo ? 'hero-home' : 'hero-page'}>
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
      {hero.photo && <Captioned eager photo={hero.photo} />}
    </div>
  </section>
)
