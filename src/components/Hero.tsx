import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Front page: title on pale blue beside the picture of printed sleeves. Other pages: title and introduction. */
export const Hero: React.FC<{ hero: HeroData; home: boolean }> = ({ hero, home }) => (
  <div className={home ? 'hero' : 'page-head'}>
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
    {hero.media && <Picture className="hero-photo" first media={hero.media} />}
    {hero.caption && <p className="hero-caption">{hero.caption}</p>}
  </div>
)
