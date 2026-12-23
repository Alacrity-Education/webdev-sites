import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** First screen. Home: title and buttons above a wide drawing. Other pages: the title on pale blue. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.photo ? 'hero hero-home' : 'hero hero-page'}>
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      <div className="hero-side">
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img alt={hero.photo.alt} fetchPriority="high" height={hero.photo.height} src={hero.photo.url} width={hero.photo.width} />
      )}
    </div>
  </section>
)
