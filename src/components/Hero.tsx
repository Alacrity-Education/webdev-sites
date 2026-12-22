import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen: the title on a gold panel. With a photo, the panel hangs over its lower edge. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero${hero.image ? ' hero-photo' : ''}${home ? ' hero-home' : ''}`}>
    {hero.image && (
      <div className="hero-image">
        <Picture media={hero.image} priority sizes="(min-width: 60rem) 100vw, 160vw" />
      </div>
    )}
    <div className="wrap">
      <div className="hero-panel">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
  </section>
)
