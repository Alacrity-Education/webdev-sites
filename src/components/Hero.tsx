import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. On the front page: a blue panel beside a photo, on the red stripes of the logo. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const text = (
    <div className="hero-text">
      {hero.back && (
        <p className="back">
          <A href={hero.back.href}>{hero.back.label}</A>
        </p>
      )}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
  )
  if (home)
    return (
      <section className="hero-home">
        <div className="hero-panel">{text}</div>
        {hero.image && <Picture focus={hero.focus} media={hero.image} priority />}
      </section>
    )
  return (
    <section className={`hero wrap${hero.image ? ' hero-photo' : ''}`}>
      {text}
      {hero.image && <Picture focus={hero.focus} media={hero.image} priority />}
    </section>
  )
}
