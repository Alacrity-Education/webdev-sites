import React from 'react'
import type { Lang } from '@/i18n'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Papers } from './Papers'

/** The front page has the drawing; every other page a plain title. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang }> = ({ hero, lang }) => (
  <section className={hero.drawing ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} lang={lang} />
      </div>
      {hero.drawing && <Papers />}
    </div>
  </section>
)
