import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen: flat green. On the front page the lamp hangs from the bar above. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero${home ? ' hero-home' : ''}`}>
    <div className="wrap hero-grid">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} lead />
        {hero.note && (
          <p className="hero-note">
            <Md>{hero.note}</Md>
          </p>
        )}
      </div>
      {hero.image && (
        <div className="hero-image">
          <Picture image={hero.image} priority />
        </div>
      )}
    </div>
  </section>
)
