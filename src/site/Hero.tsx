import React from 'react'
import type { Hero } from './types'
import { Actions, Board, Inline, keep } from './ui'

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) => {
  const home = hero.type === 'home'
  return (
    <section className={home ? 'hero hero-home' : 'hero'}>
      <div className="wrap">
        <div className={hero.number ? 'with-board' : undefined}>
          {hero.number && <Board n={hero.number} large />}
          <h1>{keep(hero.title)}</h1>
        </div>
        {hero.lead && (
          <p className="lead">
            <Inline text={hero.lead} />
          </p>
        )}
        <Actions links={hero.links} />
      </div>
      {home && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="scene" src="/balta.svg" width={1600} height={720} fetchPriority="high" alt="Desen: o baltă cu papură, o plută de pescuit pe apă și un stol de gâște în zbor" />
      )}
    </section>
  )
}
