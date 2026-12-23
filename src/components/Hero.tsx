import React from 'react'
import type { Hero as HeroData, Lang } from '@/types'
import { STRINGS } from '@/utilities/strings'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. Front page: the title on white, the photo to the edge of the window.
 *  Other pages: a flat band with the title and the links to its sections. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang; home?: boolean }> = ({ hero, lang, home }) => {
  const text = (
    <>
      {hero.back && (
        <p className="back">
          <A href={hero.back.href}>
            <span aria-hidden="true">‹ </span>
            {hero.back.label}
          </A>
        </p>
      )}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </>
  )
  if (home)
    return (
      <section className="front">
        <div className="front-text">{text}</div>
        <figure>
          <Picture focus={hero.focus} lang={lang} media={hero.image!} priority sizes="(min-width: 62rem) 78rem, 125vw" />
          <figcaption>{hero.caption}</figcaption>
        </figure>
      </section>
    )
  return (
    <section className="head">
      <div className={`wrap${hero.image ? ' head-photo' : ''}`}>
        <div className="head-text">
          {text}
          {!!hero.jump?.length && (
            <nav aria-label={STRINGS[lang].onPage} className="jump">
              <ul>
                {hero.jump.map((j) => (
                  <li key={j.href}>
                    <A href={j.href}>{joined(j.label)}</A>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
        {hero.image && (
          <figure>
            <Picture focus={hero.focus} lang={lang} media={hero.image} priority sizes="(min-width: 60rem) 40rem, 100vw" />
            {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
}
