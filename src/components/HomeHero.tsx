import React from 'react'
import type { Hero } from '@/types'
import { joined, Md } from './Md'
import { SearchForm } from './SearchForm'

/** First screen: a spray gun that paints the red arc of the company's logo, and the product search. */
export const HomeHero: React.FC<{ hero: Hero }> = ({ hero }) => (
  <section className="hero-home">
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <SearchForm />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className="pistol" fetchPriority="high" height={560} src="/pistol.svg" width={1600} />
    </div>
  </section>
)
