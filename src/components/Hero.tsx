import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Circuits, Supply } from './Circuits'
import { Buttons, joined, Md } from './Md'
import { Breaker, Sym } from './Symbols'

/** First screen on the logo's blue. At home the blue ends at the green bar and the wiring diagram
 *  below it, on white, carries the four services;
 *  a service page shows the end of its own circuit. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
  const text = (
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
  )
  if (hero.circuits)
    return (
      <section className="hero hero-home">        <div className="hero-blue">
          <div className="wrap hero-top">
            {text}
            <Supply />
          </div>
        </div>
        <div className="bar" />
        <div className="wrap">
          <Circuits items={hero.circuits} />
        </div>
      </section>
    )
  return (
    <section className="hero hero-page">
      <div className="bar" />
      <div className="wrap hero-row">
        {text}
        {hero.symbol && (
          <div aria-hidden="true" className="hero-end">
            <i className="wire" />
            <Breaker />
            <i className="wire" />
            <Sym name={hero.symbol} size={133} />
          </div>
        )}
      </div>
    </section>
  )
}
