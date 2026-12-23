import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen: text on white, photo to the edge of the screen. Inner pages keep the photo inside the page width. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : `wrap${hero.image ? ' hero-photo' : ''}`}`}>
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
      <figure>
        <Picture focus={hero.focus} media={hero.image} priority sizes={home ? '(min-width: 56rem) 60vw, 100vw' : '(min-width: 56rem) 36rem, 100vw'} />
        {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
      </figure>
    )}
  </section>
)
