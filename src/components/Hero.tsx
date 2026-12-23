import React from 'react'
import { T } from '@/i18n'
import type { Hero as HeroData, Lang } from '@/types'
import { Frame } from './Logo'
import { A, Buttons, joined } from './Md'
import { Picture } from './Picture'

/** Front page: the logo at full size, a cyan plate with the tilted frame, and one photo. Other pages: a plain heading. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang; home?: boolean }> = ({ hero, lang, home }) =>
  home && hero.image ? (
    <section className="home-hero">
      <div className="wrap">
        <div className="home-hero-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <Buttons actions={hero.actions} />
        </div>
        <figure>
          <Picture lang={lang} media={hero.image} priority />
          <Frame />
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
        <Frame />
      </div>
    </section>
  ) : (
    <section className="page-hero">
      <div className="wrap">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
        {hero.jump && (
          <nav aria-label={T[lang].jump}>
            <ul className="jump">
              {hero.jump.map((j) => (
                <li key={j.href}>
                  <A href={j.href}>{j.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  )
