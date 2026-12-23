import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. The home page has the water lily on blue, up to the edge of the screen;
 *  the others have a plain title, with a small photo beside it where the firm has one. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.drawing ? 'hero hero-home' : 'hero'}>
    <div className={`wrap${hero.image ? ' hero-photo' : ''}`}>
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.image && <Picture focus={hero.focus} media={hero.image} priority />}
    </div>
    {hero.drawing && (
      // eslint-disable-next-line @next/next/no-img-element
      <img alt="" className="lily" height={545} src={hero.drawing} width={960} />
    )}
  </section>
)
