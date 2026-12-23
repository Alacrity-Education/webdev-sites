import React from 'react'
import type { Hero as HeroData, Lang } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

const Text: React.FC<{ hero: HeroData; lang: Lang }> = ({ hero, lang }) => (
  <div className="hero-text">
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md lang={lang}>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} lang={lang} />
  </div>
)

/** First screen. On the front page the photo of a house stands under the red roof of the logo. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang; home?: boolean }> = ({ hero, lang, home }) => (
  <section className={`hero wrap ${hero.image ? (home ? 'hero-home' : 'hero-photo') : 'hero-plain'}`}>
    <Text hero={hero} lang={lang} />
    {hero.image && (
      <figure>
        {home ? (
          <div className="under-roof">
            <svg aria-hidden="true" className="roof" viewBox="0 0 1000 262">
              <path d="M0 262 466 13q34-26 68 0l466 249L500 62z" fill="currentColor" />
            </svg>
            <Picture focus={hero.focus} lang={lang} media={hero.image} priority />
          </div>
        ) : (
          <Picture focus={hero.focus} lang={lang} media={hero.image} priority />
        )}
        {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
      </figure>
    )}
  </section>
)
