import React from 'react'
import type { Lang } from '@/i18n'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'

/** The front page has the panorama of Sibiu; every other page a title over the wide photo of its section. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang }> = ({ hero, lang }) => (
  <section className={hero.skyline ? 'hero' : 'page-head'}>
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} lang={lang} />
      {hero.photo && <img alt={hero.photoAlt ?? hero.photo.alt} height={hero.photo.height} src={hero.photo.url} width={hero.photo.width} />}
    </div>
    {hero.skyline && <img alt="" className="skyline" height="1080" src="/sibiu.svg" width="7600" />}
  </section>
)
