import React from 'react'
import { getFirm } from '@/data/site'
import { type Lang, quote, T } from '@/i18n'
import type { Hero as HeroData } from '@/types'
import { Chamber } from './Chamber'
import { A, Buttons, joined } from './Md'
import { Photo } from './Photo'

/** The front page is drawn as the firm's test chamber; every other page has a title and up to three small photos. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang }> = async ({ hero, lang }) =>
  hero.chamber ? (
    <section className="hero">
      <div className="wrap hero-room">
        <div className="hero-words">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <Buttons actions={[{ label: T[lang].quote, href: quote(lang, (await getFirm()).email) }, ...(hero.actions ?? [])]} lang={lang} />
        </div>
        <Chamber />
      </div>
      <div className="hero-floor">
        <p className="wrap">
          <A href={hero.chamber.href}>{joined(hero.chamber.label)}</A>
        </p>
      </div>
    </section>
  ) : (
    <section className="page-head">
      <div className="wrap">
        <div>
          <h1>{joined(hero.title)}</h1>
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <Buttons actions={hero.actions} lang={lang} />
        </div>
        {hero.photos && (
          <div className="photos" data-count={hero.photos.length}>
            {hero.photos.map((p) => (
              <Photo key={p.id} lang={lang} photo={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
