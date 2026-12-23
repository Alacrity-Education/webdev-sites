import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen: a blue panel beside machines of the range, or a plain pale bar. */
export const Hero: React.FC<{ hero: HeroData; children?: React.ReactNode }> = ({ hero, children }) => (
  <section className={`hero ${hero.products ? 'hero-photo' : 'hero-bar'}`}>
    <div className={hero.products ? 'hero-text' : 'wrap hero-text'}>
      {children}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.products && (
      <ul className="hero-products">
        {hero.products.map((m) => (
          <li key={m.id}>
            <Picture media={m} priority />
          </li>
        ))}
      </ul>
    )}
  </section>
)
