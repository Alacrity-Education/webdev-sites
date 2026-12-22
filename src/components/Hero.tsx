import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/**
 * First screen. On the home page the title stands on the gold ribbon of the logo, laid over the
 * lower edge of a wide photo; the other pages have the title alone on a pale bar.
 */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home ? (
    <section className="hero-home">
      {/* The photo is cropped to a low strip, so on phones it is drawn wider than the screen. */}
      {hero.image && <Picture className="hero-photo" focus={hero.focus} media={hero.image} priority sizes="(max-width: 45rem) 150vw, 100vw" />}
      <h1 className="ribbon">
        <span>{joined(hero.title)}</span>
      </h1>
      <div className="wrap hero-under">
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </section>
  ) : (
    <section className="hero-bar">
      <div className="wrap">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </section>
  )
