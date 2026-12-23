import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. Home: a wide photo beside a dark panel. Other pages: text, and a photo at its own size. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero-home' : 'hero'}>
    <div className={home ? 'hero-home-grid' : hero.photo ? 'wrap hero-grid' : 'wrap'}>
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.photo && (
        <div className="frame" style={home ? undefined : { maxWidth: `${Math.round(hero.photo.width * 1.15)}px` }}>
          <Picture eager media={hero.photo} />
        </div>
      )}
    </div>
  </section>
)
