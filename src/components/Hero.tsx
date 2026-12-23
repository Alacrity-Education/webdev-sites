import React from 'react'
import type { Hero as HeroData, Lang } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Ring } from './Ring'
import { T } from './strings'

const EXAMPLES = ['6205', '17x1500', 'SPZ 987', '30x45x7']

/** First screen. The home page asks for the part's code beside the ring of rollers; the others have a plain bar. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang; home?: boolean }> = ({ hero, lang, home }) => {
  const t = T[lang]
  return (
    <section className={`hero ${home ? 'hero-home' : 'hero-bar'}`}>
      <div className="wrap hero-row">
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          {home && (
            <>
              <form action={t.products} className="search" role="search">
                <div className="search-field">
                  <label htmlFor="q">{t.label}</label>
                  <input autoComplete="off" id="q" name="q" type="search" />
                </div>
                <button className="btn" type="submit">
                  {t.search}
                </button>
              </form>
              <p className="examples">
                {t.try}{' '}
                {EXAMPLES.map((e) => (
                  <a className="tag" href={`${t.products}?q=${encodeURIComponent(e)}`} key={e}>
                    {e}
                  </a>
                ))}
              </p>
            </>
          )}
          <Buttons actions={hero.actions} />
        </div>
        {home && <Ring className="hero-ring" />}
      </div>
    </section>
  )
}
