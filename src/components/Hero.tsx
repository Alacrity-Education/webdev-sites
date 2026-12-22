import React from 'react'
import type { Lang } from '@/i18n'
import type { Hero as HeroData } from '@/types'
import { joined } from '@/utilities/text'
import { Buttons } from './Md'
import { Picture } from './Picture'

export const Hero: React.FC<{ hero: HeroData; lang: Lang; nav?: React.ReactNode }> = ({ hero, lang, nav }) => (
  <section className={hero.image ? 'hero' : 'page-head'}>
    <div className={hero.image ? 'hero-side' : 'wrap'}>
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} lang={lang} />
      {nav}
    </div>
    {hero.image && <Picture className="hero-photo" first media={hero.image} />}
  </section>
)
