import React from 'react'
import type { Hero } from './types'
import { Actions, Inline, Picture, Stripe, keep } from './ui'

const Text: React.FC<{ hero: Hero }> = ({ hero }) => (
  <div>
    {hero.group && <p className="group">{keep(hero.group)}</p>}
    <h1>{keep(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Inline text={hero.lead} />
      </p>
    )}
    <Actions links={hero.links} />
  </div>
)

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) => {
  const home = hero.type === 'home'
  const portrait = hero.image && hero.image.height >= hero.image.width * 0.95
  return (
    <>
      <section className={home ? 'hero hero-home' : 'hero'}>
        <div className={`wrap${hero.image ? ' has-image' : ''}`}>
          <Text hero={hero} />
          {hero.image && (
            <figure className={portrait ? 'is-portrait' : undefined}>
              <Picture image={hero.image} eager sizes={home ? '(min-width: 960px) 62vw, 100vw' : '(min-width: 960px) 45vw, 100vw'} />
              {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
            </figure>
          )}
        </div>
      </section>
      {home && <Stripe />}
    </>
  )
}
