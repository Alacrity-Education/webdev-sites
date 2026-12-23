import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

const Lead: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="lead">
      <Md>{text}</Md>
    </p>
  ) : null

/** Front page: the title on the blue of the logo's roof, over a panorama as wide as the text column.
 *  The published photo is 960 px wide, so it never fills the whole screen. */
const HomeHero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className="hero-home">
    <div className="hero-sky">
      <div className="wrap hero-title">
        <div>
          <h1>{joined(hero.title)}</h1>
          <Lead text={hero.lead} />
        </div>
        <Buttons actions={hero.actions} />
      </div>
    </div>
    <figure className="wrap">
      <Picture focus={hero.focus} media={hero.image!} priority />
      {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
    </figure>
  </section>
)

export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home && hero.image ? (
    <HomeHero hero={hero} />
  ) : (
    <section className="hero">
      <div className={`wrap${hero.image ? ' hero-split' : ''}`}>
        <div>
          <h1>{joined(hero.title)}</h1>
          <Lead text={hero.lead} />
          <Buttons actions={hero.actions} />
        </div>
        {hero.image && <Picture focus={hero.focus} media={hero.image} priority />}
      </div>
    </section>
  )
