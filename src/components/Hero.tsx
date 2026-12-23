import React from 'react'
import type { Lang } from '@/i18n'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'

/** Front page: a large photo with the text on a white panel over it. Other pages: a title, with a photo beside it if there is one. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang }> = ({ hero, lang }) => {
  const { front, photo } = hero
  return (
    <section className={front ? 'front' : 'page-head'}>
      <div className="wrap">
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <Buttons actions={hero.actions} lang={lang} />
        </div>
        {photo && (
          <figure>
            <img alt={hero.photoAlt ?? photo.alt} fetchPriority={front ? 'high' : undefined} height={photo.height} src={photo.url} width={photo.width} />
            {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
}
