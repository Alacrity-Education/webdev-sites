import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. On the home page the sky of the photo is cut away, so the crane stands on the
 *  pale green of the company's own pages and runs to the edge of the screen. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : hero.image ? 'hero-photo' : 'hero-plain'}`}>
    <div className="wrap hero-row">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
        {hero.note && (
          <p className="hero-note">
            <Md>{hero.note}</Md>
          </p>
        )}
      </div>
      {hero.image && !home && <Picture focus={hero.focus} media={hero.image} priority />}
    </div>
    {hero.image && home && <Picture className="cutout" media={hero.image} priority />}
  </section>
)
