import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Arc, SparkLine } from './Arc'
import { A, Buttons, joined, Md } from './Md'

const Text: React.FC<{ hero: HeroData }> = ({ hero }) => (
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

/** First screen. The home page is a battery: arcs between the terminals, and the search in its case. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home ? (
    <section className="hero hero-home">
      <div className="wrap">
        <div className="under-arc">
          <Text hero={hero} />
          <Arc />
        </div>
        <div className="case">
          <form action="/produse" className="case-form" method="get">
            <label htmlFor="ah">{hero.search?.label}</label>
            <span className="case-row">
              <input autoComplete="off" id="ah" inputMode="numeric" max={300} min={1} name="ah" placeholder="74" required type="number" />
              <span aria-hidden="true">Ah</span>
              <button className="btn" type="submit">
                Căutați
              </button>
            </span>
            <span className="hint">{hero.search?.hint}</span>
          </form>
          <ul className="case-types">
            {hero.types?.map((t) => (
              <li key={t.href}>
                <A href={t.href}>{t.label}</A>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  ) : (
    <section className="hero hero-bar">
      <div className="wrap">
        <Text hero={hero} />
      </div>
      <SparkLine />
    </section>
  )
