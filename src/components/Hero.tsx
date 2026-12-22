import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. On the front page the photo is seen through the two arched windows of the logo's "m". */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : hero.image ? 'hero-photo' : 'hero-plain'}`}>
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
      {hero.image && (
        <div className={home ? 'arches' : undefined}>
          <Picture media={hero.image} priority />
        </div>
      )}
    </div>
    {home && (
      <svg aria-hidden="true" className="sr" height="0" width="0">
        <clipPath clipPathUnits="objectBoundingBox" id="arches">
          <path d="M0 1V.27C0 .1 .1 0 .24 0S.48 .1 .48 .27V1ZM.52 1V.27C.52 .1 .62 0 .76 0S1 .1 1 .27V1Z" />
        </clipPath>
      </svg>
    )}
  </section>
)
