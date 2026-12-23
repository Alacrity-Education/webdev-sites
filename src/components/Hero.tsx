import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. On the home page the yellow gas pipe in the photograph leaves the picture
 *  at the same height and runs to the left edge of the screen, between the text and the buttons. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
  const text = (
    <>
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
    </>
  )
  if (!hero.photo)
    return (
      <section className="hero-plain">
        <div className="wrap">
          {text}
          <Buttons actions={hero.actions} />
        </div>
      </section>
    )
  return (
    <section className="hero-home">
      <div className="hero-side">
        <div className="hero-text">{text}</div>
        <span aria-hidden="true" className="hero-pipe" />
        <div className="hero-do">
          <Buttons actions={hero.actions} />
        </div>
      </div>
      <figure>
        <Picture first media={hero.photo} sizes="(min-width: 1200px) 56vw, 100vw" />
      </figure>
    </section>
  )
}
