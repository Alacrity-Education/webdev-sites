import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Spectacles } from './Spectacles'

export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
  const text = (
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} />
    </div>
  )
  return hero.lenses ? (
    <section className="hero">
      <div className="wrap">
        {text}
        <Spectacles photo={hero.lenses} />
      </div>
    </section>
  ) : (
    <section className="page-head">
      <div className="wrap">{text}</div>
    </section>
  )
}
