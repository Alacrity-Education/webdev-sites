import React from 'react'
import type { Hero as HeroData, Lang } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/**
 * First screen. The company's photos fade out into the cream of the page, so they need no frame:
 * large beside the text on the home page, a wide strip above the title on the others.
 */
export const Hero: React.FC<{ hero: HeroData; lang: Lang; home?: boolean }> = ({ hero, lang, home }) => (
  <section className={home ? 'hero wrap' : 'top wrap'}>
    {hero.image && <Picture className={home ? 'hero-photo' : 'strip'} lang={lang} media={hero.image} priority />}
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md lang={lang}>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} lang={lang} />
    </div>
  </section>
)
