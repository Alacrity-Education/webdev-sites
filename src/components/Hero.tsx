import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Scanner } from './Scanner'

/** Front page: a red panel with a drawing. Other pages: the title alone. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
  const text = (
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} />
    </div>
  )
  return hero.drawing ? (
    <section className="hero">
      <div className="wrap">
        {text}
        <Scanner />
      </div>
    </section>
  ) : (
    <section className="page-head">
      <div className="wrap">{text}</div>
    </section>
  )
}
