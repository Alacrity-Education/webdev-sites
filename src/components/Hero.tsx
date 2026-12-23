import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/**
 * First screen. On the home page the photo is cut along the slope of the logo's triangle, with the
 * logo's stripe beside it; the other pages have the title on a pale bar.
 */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero-home' : 'hero-bar'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {home && hero.image && (
      <div className="hero-photo">
        <Picture focus={hero.focus} media={hero.image} priority sizes="(min-width: 56rem) 80vw, 133vw" />
      </div>
    )}
  </section>
)
