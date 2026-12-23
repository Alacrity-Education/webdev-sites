import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Drawing } from './drawings'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

const Lead: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </>
)

/** Front page: the title and how to call in one row, then the pour across the whole screen. */
const HomeHero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className="hero-home">
    <div className="wrap hero-row">
      <h1>{joined(hero.title)}</h1>
      <div>
        <Lead hero={hero} />
      </div>
    </div>
    <Picture focus={hero.focus} media={hero.image!} priority sizes="(max-width: 640px) 150vw, 100vw" />
  </section>
)

export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home && hero.image ? (
    <HomeHero hero={hero} />
  ) : (
    <section className="hero">
      <div className={`wrap${hero.image || hero.drawing ? ' hero-split' : ''}`}>
        <div className="hero-words">
          <h1>{joined(hero.title)}</h1>
          <Lead hero={hero} />
        </div>
        {hero.image && <Picture focus={hero.focus} media={hero.image} priority sizes="(max-width: 896px) 100vw, 640px" />}
        {hero.drawing && <Drawing name={hero.drawing} />}
      </div>
    </section>
  )
