import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Crossing } from './Crossing'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen: amber with the crossing at home, green on the other pages. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.crossing ? 'hero-home' : 'hero-page'}`}>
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
      {hero.crossing && <Crossing />}
      {hero.photo && (
        <div className="hero-photo">
          <Picture eager media={hero.photo} />
        </div>
      )}
    </div>
  </section>
)
