import React from 'react'
import type { Hero as HeroData } from '@/types'
import { House } from './House'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen: the house on the front page, a photo or only text on the others. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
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
  if (home)
    return (
      <section className="hero-home">
        <div className="wrap">
          {text}
          <House />
        </div>
      </section>
    )
  return (
    <section className={`hero wrap${hero.photo ? ' hero-split' : ''}`}>
      {text}
      {hero.photo && (
        <figure>
          <Picture eager media={hero.photo.image} />
          <figcaption>{hero.photo.caption}</figcaption>
        </figure>
      )}
    </section>
  )
}
