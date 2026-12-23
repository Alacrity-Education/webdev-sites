import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. On the front page the photo stands in the arched red window of the logo. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero wrap${home ? ' hero-home' : hero.image ? ' hero-photo' : ''}`}>
    <div className="hero-text">
      {hero.back && (
        <p className="back">
          <A href={hero.back.href}>{hero.back.label}</A>
        </p>
      )}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.image && (
      <figure className={hero.image.fit}>
        <Picture media={hero.image} priority sizes={home ? '(min-width: 60rem) 52vw, 92vw' : '(min-width: 60rem) 28rem, 92vw'} />
      </figure>
    )}
  </section>
)
