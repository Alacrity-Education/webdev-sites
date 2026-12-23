import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Drawing, Valve } from './Drawings'
import { Buttons, joined, Md } from './Md'

/** First screen. Home: the emergency number in a red block, beside the valve. Other pages: title on the pale tint, with a small drawing. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.call ? 'hero-home' : 'hero-page'}`}>
    <div className="wrap hero-grid">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        {hero.call && (
          <a className="big-call" href={hero.call.href}>
            <span>{hero.call.label}</span> <strong>{hero.call.number}</strong>
          </a>
        )}
        {hero.also && (
          <p className="also">
            <Md>{hero.also}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.call && <Valve />}
      {hero.drawing && <Drawing name={hero.drawing} />}
    </div>
  </section>
)
