import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Top of a page. On the front page the photo stands under the roof of the logo. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const small = !!hero.image && hero.image.width < 500
  return (
    <section className={home ? 'hero hero-home' : 'hero'}>
      <div className={`wrap${hero.image ? (small ? ' hero-small' : ' hero-split') : ''}`}>
        <div className="hero-text">
          {hero.crumb && (
            <p className="crumb">
              <A href={hero.crumb.href}>{hero.crumb.label}</A>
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
        {hero.image &&
          (home ? (
            <div className="roofed">
              <Picture media={hero.image} priority />
              <svg aria-hidden="true" viewBox="0 0 700 560">
                <path d="M0 208V176Q0 158 17 151L369 5Q385 -1 401 5L541 63Q560 71 560 90V124L400 58Q385 52 370 58Z" />
                <path d="M588 82L683 121Q700 128 700 147V182L608 144Q588 136 588 116Z" />
              </svg>
            </div>
          ) : (
            <div className="hero-photo">
              <Picture media={hero.image} priority />
            </div>
          ))}
      </div>
    </section>
  )
}
