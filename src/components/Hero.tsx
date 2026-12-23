import React from 'react'
import type { Hero as HeroData, Locale } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. Front page: the title on the orange of the logo, whose edge ends in the point of its rhombus, beside one photo. */
export const Hero: React.FC<{ hero: HeroData; locale: Locale }> = ({ hero, locale }) => {
  const text = (
    <>
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </>
  )
  return hero.image ? (
    <section className="hero-home">
      <div className="wrap">
        <div className="hero-panel">{text}</div>
        <Picture locale={locale} media={hero.image} priority />
      </div>
    </section>
  ) : (
    <section className="hero">
      <div className="wrap">{text}</div>
    </section>
  )
}
