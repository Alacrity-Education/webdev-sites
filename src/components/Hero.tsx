import React from 'react'
import { Blank } from '@/drawings/Blank'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** First screen of every page. On the home page a box laid flat runs across the whole width. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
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
    {home && (
      <figure className="wrap">
        <div className="hero-blank">
          <Blank mode="print" />
        </div>
        <figcaption>O cutie desfășurată: linia plină se taie, linia roșie întreruptă se îndoaie.</figcaption>
      </figure>
    )}
  </section>
)
