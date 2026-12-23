import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. The home page has a blue panel with a slanted edge beside its photo. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : hero.image ? 'hero hero-photo wrap' : 'hero hero-plain wrap'}>
    {home && hero.image && <Picture focus={hero.focus} media={hero.image} priority />}
    <div className="hero-text">
      {hero.parent && (
        <p className="crumb">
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
      {hero.jump && (
        <ul className="jump">
          {hero.jump.map((j) => (
            <li key={j.href}>
              <a href={j.href}>{j.label}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
    {!home && hero.image && (
      <figure className="hero-image">
        <Picture focus={hero.focus} media={hero.image} priority />
        {hero.caption && <figcaption>{hero.caption}</figcaption>}
      </figure>
    )}
  </section>
)
