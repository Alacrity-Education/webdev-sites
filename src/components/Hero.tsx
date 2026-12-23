import React from 'react'
import type { Hero as HeroData, Lang } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. At home the printed sachets stand in a row on the lower edge of the logo's lime. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang; home?: boolean }> = ({ hero, lang, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md lang={lang}>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} lang={lang} />
    </div>
    {hero.image && (
      <div className="wrap hero-row">
        <Picture image={hero.image} priority />
      </div>
    )}
    {hero.image?.caption && (
      <div className="hero-note">
        <p className="wrap">{hero.image.caption}</p>
      </div>
    )}
  </section>
)
