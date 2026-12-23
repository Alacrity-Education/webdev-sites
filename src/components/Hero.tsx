import React from 'react'
import type { Lang } from '@/i18n'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'

/** The front page has the drawn bottle on the logo's green; every other page a plain title. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang }> = ({ hero, lang }) => (
  <section className={hero.bouquet ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} lang={lang} />
      </div>
      {hero.bouquet && <img alt={hero.bouquet} className="bouquet" fetchPriority="high" height="1000" src="/buchet.svg" width="760" />}
    </div>
  </section>
)
