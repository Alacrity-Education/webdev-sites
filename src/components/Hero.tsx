import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Maze } from './Maze'
import { Buttons, joined } from './Md'

/** The front page has a navy first screen with the maze; every other page a plain title. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.drawing ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {hero.drawing && <Maze />}
  </section>
)
