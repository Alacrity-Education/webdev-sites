import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** First screen of every page. The home page adds the drawn board (public/lemn.svg): the wood grain
 *  runs around a knot, and the knot is the sanding disc from the logo. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero wrap'}>
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {home && (
      // eslint-disable-next-line @next/next/no-img-element
      <img alt="" className="board" fetchPriority="high" height={760} src="/lemn.svg" width={1200} />
    )}
  </section>
)
