import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Storefront } from './Storefront'

export const Hero: React.FC<{ hero: HeroData; home?: boolean; nav?: React.ReactNode }> = ({ hero, home, nav }) => (
  <section className={home ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
        {hero.note && (
          <p className="hero-note">
            <Md>{hero.note}</Md>
          </p>
        )}
      </div>
      {home && <Storefront />}
      {nav}
    </div>
  </section>
)
