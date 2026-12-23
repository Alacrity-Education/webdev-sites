import React from 'react'
import { type Lang, T } from '@/i18n'
import type { Hero as HeroData } from '@/types'
import { Drawing } from './Drawings'
import { Buttons, joined } from './Md'

/** The front page has the laboratory bench with its five tests; every other page only a title. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang }> = ({ hero, lang }) => (
  <>
    <section className={hero.bench ? 'hero' : 'page-head'}>
      <div className="wrap">
        <h1>{joined(hero.title)}</h1>
        <div className="hero-side">
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <Buttons actions={hero.actions} lang={lang} />
        </div>
      </div>
    </section>
    {hero.bench && (
      <nav aria-label={T[lang].bench} className="bench">
        <ul className="wrap">
          {hero.bench.map((b) => (
            <li key={b.href}>
              <a href={b.href}>
                <Drawing name={b.drawing} />
                <span>{joined(b.label)}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    )}
  </>
)
