import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Teeth } from './Teeth'

/** The front page has the row of teeth across the whole screen; an inner page can have a smaller scene beside its title. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => {
  const front = hero.scene === 'home'
  return (
    <section className={front ? 'hero' : hero.scene ? 'page-head with-scene' : 'page-head'}>
      <div className="wrap">
        <div className="hero-text">
          <h1>{joined(hero.title)}</h1>
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <Buttons actions={hero.actions} />
        </div>
        {hero.scene && !front && <Teeth scene={hero.scene} />}
      </div>
      {front && <Teeth scene="home" />}
    </section>
  )
}
