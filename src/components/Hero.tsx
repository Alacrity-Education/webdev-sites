import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. With a photo: a flat yellow panel and the photo side by side; on phones the photo is on top. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
  const text = (
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
  )
  if (!hero.photo) return <section className="wrap hero-plain">{text}</section>
  return (
    <section className="hero-photo">
      {text}
      <Picture focus={hero.photo.focus} media={hero.photo.image} priority sizes="(min-width: 60rem) 72vw, 110vw" />
    </section>
  )
}
