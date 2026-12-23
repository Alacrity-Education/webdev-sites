import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. On the home page four of the company's photos stand in a row as gabled houses, the outline of
 *  its logo; each leads to its product. Photos are 600 px wide at most, so none runs across the page. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.houses ? 'hero-home' : hero.image ? 'hero-photo' : 'hero-plain'}`}>
    <div className="wrap hero-row">
      <div className="hero-text">
        {hero.parent && (
          <p className="parent">
            <A href={hero.parent.href}>{hero.parent.label}</A>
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
        <figure className="hero-image">
          <Picture media={hero.image} priority />
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
      )}
    </div>
    {hero.houses && (
      <div className="street">
        <ul className="wrap">
          {hero.houses.map((h) => (
            <li key={h.href}>
              <A href={h.href}>
                <span className="house">
                  <Picture focus={h.focus} media={h.image} priority />
                </span>
                <span className="house-label">{h.label}</span>
              </A>
            </li>
          ))}
        </ul>
      </div>
    )}
  </section>
)
