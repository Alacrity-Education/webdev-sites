import React from 'react'
import type { Action, Lang, Page } from '@/types'
import { Crumbs } from './Crumbs'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of a page. With a photo it is split: text on the left, photo on the right. */
export const Hero: React.FC<{ hero: Page['hero']; lang: Lang; home?: boolean; crumbs?: Action[] }> = ({ hero, lang, home, crumbs }) => (
  <section className={`hero${home ? ' hero-home' : ''}${hero.photo ? ' hero-split' : ''}`}>
    <div className="wrap hero-grid">
      <div className="hero-text">
        {crumbs && <Crumbs items={crumbs} lang={lang} />}
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md lang={lang}>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} lang={lang} />
      </div>
      {hero.photo && (
        <figure>
          <Picture first lang={lang} media={hero.photo} />
          {hero.caption && <figcaption>{hero.caption}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)
