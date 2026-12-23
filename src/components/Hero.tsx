import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Door } from './Door'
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

/** First screen of the front page: a church door that opens, standing half on the logo's cyan. */
export const HomeHero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className="hero-home">
    <div className="wrap">
      <Text hero={hero} />
      <Door closed={hero.image!} opened={hero.opened!} />
    </div>
  </section>
)

export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero wrap ${hero.image ? 'split' : 'hero-plain'}`}>
    <Text hero={hero} />
    {hero.image && (
      <figure>
        <Picture focus={hero.focus} media={hero.image} priority />
        {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
      </figure>
    )}
  </section>
)
