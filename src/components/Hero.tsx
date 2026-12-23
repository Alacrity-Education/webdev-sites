import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Photo } from './Photo'

/** Title on the left, one wide photo on the right that runs to the edge of the screen. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero${hero.front ? ' hero-front' : ''}${hero.photo ? '' : ' hero-plain'}`}>
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
      <Buttons actions={hero.actions} />
    </div>
    {hero.photo && (
      <div className="hero-photo">
        <Photo eager photo={hero.photo} />
      </div>
    )}
  </section>
)
