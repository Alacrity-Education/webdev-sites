import React from 'react'
import type { Hero as HeroData, Lang } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

const Text: React.FC<{ hero: HeroData; lang: Lang }> = ({ hero, lang }) => (
  <div className="hero-text">
    {hero.back && (
      <p className="back">
        <A href={hero.back.href}>{hero.back.label}</A>
      </p>
    )}
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md lang={lang}>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} lang={lang} />
  </div>
)

/** First screen. On the front page the evening sky of the photo carries on above it, as a flat colour, and holds the text. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang; home?: boolean }> = ({ hero, lang, home }) =>
  home && hero.image ? (
    <section className="hero-home">
      <div className="wrap">
        <Text hero={hero} lang={lang} />
      </div>
      <Picture lang={lang} media={hero.image} priority />
    </section>
  ) : (
    <section className={`hero wrap ${hero.wide ? 'hero-wide' : hero.image ? 'hero-photo' : 'hero-plain'}`}>
      <Text hero={hero} lang={lang} />
      {hero.image && (
        <figure>
          <Picture lang={lang} media={hero.image} priority />
          {hero.caption && <figcaption>{hero.caption}</figcaption>}
        </figure>
      )}
    </section>
  )
