import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. The home page has a wide photo above the title; the other pages have only text. */
export const Hero: React.FC<{ hero: HeroData; children?: React.ReactNode }> = ({ hero, children }) => (
  <section className={hero.wide ? 'hero hero-wide' : 'hero'}>
    {hero.image && (
      <figure className="wrap">
        <Picture focus={hero.focus} media={hero.image} priority />
        {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
      </figure>
    )}
    <div className="wrap hero-text">
      {children}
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
  </section>
)
