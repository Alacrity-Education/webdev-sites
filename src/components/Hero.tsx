import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined } from './Md'
import { Picture } from './Picture'

/** Front page: title and buttons in one row, then the photograph across the page. Inner pages: text beside the picture. */
export const Hero: React.FC<{ hero: HeroData; front?: boolean }> = ({ hero, front }) => (
  <section className={front ? 'hero' : hero.image ? 'page-head with-photo' : 'page-head'}>
    <div className="wrap">
      <div className="head-text">
        <h1>{joined(hero.title)}</h1>
        <div className="head-more">
          {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
          <Buttons actions={hero.actions} />
        </div>
      </div>
      {hero.image && (
        <figure>
          <Picture className={hero.framed ? 'framed' : undefined} first media={hero.image} sizes={front ? '(min-width: 80rem) 80rem, 100vw' : '(min-width: 60rem) 36rem, 100vw'} />
          {hero.caption && <figcaption>{hero.caption}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)
