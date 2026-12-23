import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/**
 * First screen. On the home page the title stands in the sky of a drawing (sun and ridge, from the
 * logo); the other pages have the title alone on a pale bar with the same ridge line.
 */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero-home' : 'hero-bar'}>
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {home && <img alt="" className="hero-drawing" fetchPriority="high" height={700} src="/images/munte.svg" width={1600} />}
  </section>
)
