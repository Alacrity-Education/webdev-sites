import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'
import { Trowel } from './Trowel'

/** First screen of every page. On the home page the text stands on a coat of colour that the trowel
 *  of the logo has just drawn across the wall; elsewhere it is plain, with a photo beside it if there is one. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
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
  if (home)
    return (
      <section className="coat">
        <div className="coat-paint" />
        <Trowel className="coat-side" side />
        <Trowel className="coat-down" />
        <div className="wrap">{text}</div>
      </section>
    )
  return (
    <section className={`hero wrap${hero.image ? ' hero-photo' : ''}`}>
      {text}
      {hero.image && <Picture media={hero.image} priority />}
    </section>
  )
}
