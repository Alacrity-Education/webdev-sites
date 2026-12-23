import React from 'react'
import { productsPath } from '@/catalog'
import type { Lang } from '@/i18n'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Search } from './Search'
import { Shelf } from './Shelf'

export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className="hero wrap">
    <h1>{joined(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </section>
)

/** First screen of the home page and of the product list: the search, over a shelf with every category. */
export const ShelfHero: React.FC<{ hero: HeroData; lang: Lang; home?: boolean }> = ({ hero, lang, home }) => (
  <section className={home ? 'shelf-hero shelf-home' : 'shelf-hero'}>
    <div className="wrap">
      <div className="shelf-head">
        <div>
          <h1>{joined(hero.title)}</h1>
          <p className="lead">
            <Md>{hero.lead!}</Md>
          </p>
        </div>
        <Search base={productsPath(lang)} lang={lang} />
      </div>
      <Shelf lang={lang} />
    </div>
  </section>
)
