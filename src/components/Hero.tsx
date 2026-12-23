import React from 'react'
import type { Hero as HeroData, Lang } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen on the slate of the logo. The front page has one photo, at about its own size;
 *  the photo reaches the lower edge, so the slate reads as the bench it lies on. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang }> = ({ hero, lang }) => (
  <section className={hero.image ? 'hero hero-photo' : 'hero'}>
    <div className="wrap hero-row">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md lang={lang}>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} lang={lang} />
      </div>
      {hero.image && <Picture lang={lang} media={hero.image} priority />}
    </div>
  </section>
)
