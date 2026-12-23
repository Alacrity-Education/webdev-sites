import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen: a blue panel beside a photo, or a plain pale bar when the page has no photo. */
export const Hero: React.FC<{ hero: HeroData; children?: React.ReactNode }> = ({ hero, children }) => (
  <section className={`hero ${hero.image ? 'hero-photo' : 'hero-bar'}`}>
    <div className={hero.image ? 'hero-text' : 'wrap hero-text'}>
      {children}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.image && <Picture focus={hero.focus} media={hero.image} priority />}
  </section>
)
