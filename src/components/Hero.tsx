import React from 'react'
import type { Lang } from '@/i18n'
import type { Drawing, Hero as HeroData } from '@/types'
import { joined } from '@/utilities/text'
import { Buttons } from './Md'

const Figure: React.FC<{ drawing: Drawing }> = ({ drawing: d }) => (
  <figure>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt={d.alt} height={d.height} src={d.src} width={d.width} />
    {d.caption && <figcaption>{joined(d.caption)}</figcaption>}
  </figure>
)

/** `front` is the first screen of the site; the other pages have a plain title, with a small drawing if they set one. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang; front?: boolean }> = ({ hero, lang, front }) => (
  <section className={front ? 'hero' : 'page-head'}>
    <div className={hero.drawing ? 'wrap hero-grid' : 'wrap'}>
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} lang={lang} />
      </div>
      {hero.drawing && <Figure drawing={hero.drawing} />}
    </div>
  </section>
)
