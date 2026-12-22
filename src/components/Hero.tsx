import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** First screen of every page. On the home page a white storage tank, like the ones in the company's
 *  own photograph, carries the telephone number and runs off the right edge of the screen. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.tank ? 'hero-home' : 'hero-plain'}`}>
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
    </div>
    {hero.tank && (
      <div className="tank-yard">
        <div className="tank">
          <a className="tank-call" href={hero.tank.href}>
            <span>{hero.tank.label}</span>
            <strong>{hero.tank.number}</strong>
          </a>
        </div>
      </div>
    )}
  </section>
)
