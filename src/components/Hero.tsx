import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. Home: the team photo across the whole width, the title under it. Other pages: title on the pale tint. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : hero.photo ? 'hero hero-with-photo' : 'hero'}>
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      <div className="hero-side">
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
        {hero.note && (
          <p className="hero-note">
            <Md>{hero.note}</Md>
          </p>
        )}
      </div>
      {!home && hero.photo && <Picture className="hero-photo" eager media={hero.photo} sizes="(min-width: 56rem) 38rem, 100vw" />}
    </div>
    {home && hero.photo && <Picture className="hero-photo" eager media={hero.photo} sizes="(min-width: 48rem) 100vw, 190vw" />}
  </section>
)
