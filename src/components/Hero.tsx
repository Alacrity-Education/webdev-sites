import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** Top of every page: a dark panel like the copier in the photo, with the photo up to the edge of the screen. */
export const Hero: React.FC<{ hero: HeroData; home: boolean }> = ({ hero, home }) => (
  <div className={`hero${home ? ' hero-home' : ''}${hero.media ? ' hero-photo' : ''}`}>
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.media && (
      // eslint-disable-next-line @next/next/no-img-element
      <img alt={hero.media.alt} fetchPriority="high" height={hero.media.height} src={hero.media.url} width={hero.media.width} />
    )}
  </div>
)
