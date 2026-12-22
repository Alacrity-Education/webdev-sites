import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/**
 * First screen. The home page has a black panel beside a photo, joined by the three stripes of the
 * logo; the other pages have the title alone on a black bar.
 */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : 'hero-bar'}`}>
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.image && (
      <div className="hero-image">
        <Picture focus={hero.focus} media={hero.image} priority />
        <svg aria-hidden="true" className="stripes" viewBox="0 0 330 100">
          <path d="M0 0H330L323 20H0zM0 40H260L253 60H0zM0 80H190L183 100H0z" fill="currentColor" />
        </svg>
      </div>
    )}
  </section>
)
