import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. On the front page the photo runs to the right edge, and the arc of the logo underlines the title. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : `wrap${hero.image ? ' hero-photo' : ''}`}`}>
    <div className="hero-text">
      {hero.back && (
        <p className="back">
          <A href={hero.back.href}>{hero.back.label}</A>
        </p>
      )}
      <h1>{joined(hero.title)}</h1>
      {home && <Arc />}
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.image && (
      <figure>
        <Picture media={hero.image} priority sizes={home ? '(min-width: 60rem) 58vw, 100vw' : '(min-width: 60rem) 26rem, 92vw'} />
      </figure>
    )}
  </section>
)

/** The arc under the company's name in its logo. */
export const Arc: React.FC = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="" aria-hidden="true" className="arc" height="82" src="/arc.svg" width="974" />
)
