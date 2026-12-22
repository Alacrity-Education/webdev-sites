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

/** First screen. On the front page: the logo's orange as a flat area, with the photo running to the edge of the screen. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home && hero.image ? (
    <section className="hero-home">
      <Text hero={hero} />
      <Picture focus={hero.focus} media={hero.image} priority sizes="(min-width: 64rem) 58vw, 100vw" />
    </section>
  ) : (
    <section className={`hero wrap ${hero.image ? 'hero-photo' : 'hero-plain'}`}>
      <Text hero={hero} />
      {hero.image && (
        <figure className="hero-image">
          <Picture focus={hero.focus} media={hero.image} priority sizes="(min-width: 56rem) 36rem, 100vw" whole />
          {hero.caption && <figcaption>{hero.caption}</figcaption>}
        </figure>
      )}
    </section>
  )
