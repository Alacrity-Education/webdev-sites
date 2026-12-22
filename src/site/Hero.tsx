import React from 'react'
import type { Hero } from './types'
import { A, Actions, Inline, Picture, keep } from './ui'

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) =>
  hero.type === 'home' ? (
    <section className="hero-home">
      <div className="wrap">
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
          <figure>
            <div className="barn">
              <div>
                <Picture image={hero.image} sizes="(min-width: 900px) 60vw, 100vw" eager />
              </div>
            </div>
            {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  ) : (
    <section className={`hero${hero.image ? ' has-photo' : ''}`}>
      <div className="wrap">
        <div className="hero-text">
          {hero.kicker && (
            <p className="kicker">
              <A href={hero.kicker.href}>{hero.kicker.label}</A>
            </p>
          )}
          <h1>{keep(hero.title)}</h1>
          {hero.sub && <p className="sub">{keep(hero.sub)}</p>}
          {hero.lead && (
            <p className="lead">
              <Inline text={hero.lead} />
            </p>
          )}
          {hero.facts && (
            <dl className="hero-facts">
              {hero.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{keep(v)}</dd>
                </div>
              ))}
            </dl>
          )}
          <Actions links={hero.links} />
        </div>
        {hero.image && (
          <figure>
            <Picture image={hero.image} eager />
            {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
