import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/**
 * First screen. Home: title and buttons on the peach band, and one wide photo with the large round
 * corners of the company's own tiles, half on the band and half on white. Other pages: a pale bar,
 * with a photo beside the title where there is a good one.
 */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const lead = hero.lead && (
    <p className="lead">
      <Md>{hero.lead}</Md>
    </p>
  )
  return home ? (
    <section className="hero-home">
      <div className="wrap hero-words">
        <h1>{joined(hero.title)}</h1>
        <div>
          {lead}
          <Buttons actions={hero.actions} />
        </div>
      </div>
      <div className="hero-stage">
        <div className="wrap">
          {/* Cropped to a taller box on phones, so it is drawn wider than the screen there. */}
          {hero.image && <Picture className="tile" focus={hero.focus} media={hero.image} priority sizes="(max-width: 45rem) 190vw, 75rem" />}
        </div>
      </div>
    </section>
  ) : (
    <section className="hero-bar">
      <div className={hero.image ? 'wrap hero-pair' : 'wrap'}>
        <div>
          <h1>{joined(hero.title)}</h1>
          {lead}
          <Buttons actions={hero.actions} />
        </div>
        {hero.image && <Picture className="tile" focus={hero.focus} media={hero.image} priority sizes="(max-width: 56rem) 100vw, 36rem" />}
      </div>
    </section>
  )
}
