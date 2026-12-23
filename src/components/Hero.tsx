import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

const Text: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <div className="hero-text">
    {hero.back && (
      <p className="back">
        <A href={hero.back.href}>{hero.back.label}</A>
      </p>
    )}
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </div>
)

/** First screen. On the front page: the logo's green as a flat area that ends in hanging leaves, as in the logo, with the photo beside the text. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home && hero.image ? (
    <section className="hero-home">
      <div className="wrap">
        <Text hero={hero} />
        <figure>
          <Picture focus={hero.focus} media={hero.image} priority />
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
      </div>
    </section>
  ) : (
    <section className={`hero wrap ${hero.image ? 'hero-photo' : 'hero-plain'}`}>
      <Text hero={hero} />
      {hero.image && (
        <figure className="hero-image">
          <Picture focus={hero.focus} media={hero.image} priority whole />
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
      )}
    </section>
  )
