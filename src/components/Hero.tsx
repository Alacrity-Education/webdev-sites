import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. Home: a tall photo of the shop from the left edge of the screen, the text beside it. Other pages: title alone. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
    <div className="wrap">
      <div className="hero-text">
        <div>
          {hero.parent && (
            <p className="parent">
              <A href={hero.parent.href}>{hero.parent.label}</A> <span aria-hidden="true">/</span>
            </p>
          )}
          <h1>{joined(hero.title)}</h1>
        </div>
        <div className="hero-side">
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
        </div>
      </div>
      {hero.jump && (
        <nav aria-label="Pe această pagină" className="jump">
          <ul>
            {hero.jump.map((j) => (
              <li key={j.href}>
                <a href={j.href}>{j.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {hero.image && <Picture className="hero-photo" focus={hero.focus} media={hero.image} priority sizes="(max-width: 56rem) 130vw, 60rem" />}
    </div>
  </section>
)
