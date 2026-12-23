import React from 'react'
import { type Lang, UI } from '@/i18n'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md, Picture } from './ui'
import { Winter } from './Winter'

/** First screen. On the home page the panorama runs across the page and the title stands on a green
 *  waymark, the pointed band of the company's website. Inner pages have the photo beside the text. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang; home?: boolean }> = ({ hero, lang, home }) => {
  const text = (
    <>
      {hero.lead && (
        <p className="lead">
          <Md lang={lang}>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} lang={lang} />
    </>
  )
  if (home)
    return (
      <section className="pano">
        {hero.image && <Picture className="pano-image" focus={hero.focus} lang={lang} media={hero.image} priority />}
        <div className="wrap pano-text">
          <h1 className="waymark">{joined(hero.title)}</h1>
          <div className="pano-lead">{text}</div>
        </div>
      </section>
    )
  const picture = hero.image || hero.drawing
  return (
    <section className={`hero wrap ${picture ? 'hero-photo' : 'hero-plain'}`}>
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {text}
      </div>
      {picture && (
        <figure className="hero-image">
          {hero.image ? (
            <Picture focus={hero.focus} lang={lang} media={hero.image} priority />
          ) : (
            <>
              <Winter label={UI[lang].drawing.split('.')[0]!} />
              <figcaption>{UI[lang].drawing}</figcaption>
            </>
          )}
        </figure>
      )}
    </section>
  )
}
