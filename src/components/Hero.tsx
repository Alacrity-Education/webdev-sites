import React from 'react'
import { type Lang, T } from '@/i18n'
import type { Hero as HeroData, Page } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** The home page opens with a photo beside the title; the other pages with a flat bar. */
export const Hero: React.FC<{ hero: HeroData; lang: Lang; home?: boolean; parent?: Page['parent'] }> = ({ hero, lang, home, parent }) => {
  const text = (
    <>
      {parent && (
        <nav aria-label={T[lang].breadcrumb} className="crumb">
          <A href={parent.href}>{parent.label}</A>
        </nav>
      )}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md lang={lang}>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} lang={lang} />
    </>
  )
  return home && hero.image ? (
    <section className="hero hero-home">
      <div className="hero-text">{text}</div>
      <div className="hero-photo">
        <Picture lang={lang} media={hero.image} priority />
      </div>
    </section>
  ) : (
    <section className="hero hero-bar">
      <div className="wrap">{text}</div>
    </section>
  )
}
