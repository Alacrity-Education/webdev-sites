import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** Top of a page. On the front page the panther's eyes look out of the black beside the title. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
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
      {home && hero.image && (
        <div className="eyes">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={hero.image.alt} fetchPriority="high" height={hero.image.height} src={hero.image.url} width={hero.image.width} />
        </div>
      )}
    </div>
  </section>
)
