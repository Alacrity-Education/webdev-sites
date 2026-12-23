import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Picture } from './Picture'

/** Top of a page. On the home page: the company's own furniture sketch, turned by CSS into white lines on the red of the logo. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.sketch ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        <div className="hero-side">
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <Buttons actions={hero.actions} />
        </div>
      </div>
      {hero.sketch && <Picture className="hero-sketch" media={hero.sketch} priority />}
    </div>
  </section>
)
