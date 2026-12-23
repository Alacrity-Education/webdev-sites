import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Picture } from './Picture'

/** Front page: a photo from edge to edge, with the title on a blue panel over its empty corner. Other pages: the title alone. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
  const text = (
    <>
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} />
    </>
  )
  if (!hero.image)
    return (
      <section className="page-head">
        <div className="wrap">{text}</div>
      </section>
    )
  return (
    <section className="hero">
      {/* The photo is 4:3 and cropped wide, so a box needs a wider file than its own width on phones. */}
      <Picture className="hero-photo" first media={hero.image} sizes="(max-width: 60rem) 130vw, 100vw" />
      <div className="wrap">
        <div className="hero-panel">{text}</div>
      </div>
      <div aria-hidden="true" className="stripes" />
    </section>
  )
}
