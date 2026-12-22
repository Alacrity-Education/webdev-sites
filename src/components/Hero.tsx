import React from 'react'
import { Drawing } from '@/drawings'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'

/** First screen of every page. The home page has it on green, with the large drawing. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
    <div className={hero.drawing ? 'wrap hero-grid' : 'wrap'}>
      <div className="hero-text">
        {hero.parent && (
          <p className="crumb">
            <A href={hero.parent.href}>{hero.parent.label}</A>
          </p>
        )}
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.drawing && (
        <figure>
          <Drawing name={hero.drawing} />
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)
