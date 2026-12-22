import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. The home page has the clothes rail on blue; the photos are at most
 *  474 px wide, so on the other pages they stand beside the text, never across the page. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.drawing ? 'hero hero-rail' : 'hero'}>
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
      <img alt="" className="rail" height={490} src={hero.drawing} width={1180} />
    )}
  </section>
)
