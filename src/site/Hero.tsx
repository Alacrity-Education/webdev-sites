import React from 'react'
import type { Hero } from './types'
import { Actions, Inline, Picture, keep } from './ui'

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) => {
  const portrait = hero.image && hero.image.height >= hero.image.width
  return (
    <section className={hero.type === 'home' ? 'hero-home' : `wrap hero${hero.image ? ' has-image' : ''}`}>
      <div>
        <h1>{keep(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Inline text={hero.lead} />
          </p>
        )}
        <Actions links={hero.links} />
      </div>
      {hero.image && (
        <figure className={portrait ? 'is-portrait' : undefined}>
          <Picture image={hero.image} eager sizes={hero.type === 'home' ? '(min-width: 900px) 66vw, 100vw' : '(min-width: 960px) 36rem, 100vw'} />
          {hero.type === 'home' && (
            // The edge between panel and photo follows the S of the logo.
            <svg className="edge" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0H78C-22 36 122 62 34 100H0Z" fill="currentColor" />
            </svg>
          )}
          {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
        </figure>
      )}
    </section>
  )
}
