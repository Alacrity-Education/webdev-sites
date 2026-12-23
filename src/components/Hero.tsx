import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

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

/** The three roof strokes of the logo; the corner of the photo is cut along them. */
const Roof = () => (
  <svg aria-hidden="true" className="roof" viewBox="-100 0 200 100">
    <path d="M66 0h22l-100 100h-22zM32 0h22l-100 100h-22zM-2 0h22l-100 100h-22z" fill="#fff" />
  </svg>
)

/** First screen: on the front page text on red beside a photo, on the others text, with a photo beside it if there is one. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home && hero.image ? (
    <section className="hero-home">
      <Text hero={hero} />
      <figure>
        <Picture media={hero.image} priority />
        <Roof />
      </figure>
    </section>
  ) : (
    <section className={`hero wrap ${hero.image ? 'hero-photo' : 'hero-plain'}`}>
      <Text hero={hero} />
      {hero.image && (
        <figure>
          <Picture media={hero.image} priority />
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
      )}
    </section>
  )
