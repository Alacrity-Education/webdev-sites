import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. Home: title and phone over a photo, with what the company builds beside it as the slats of a
 *  sauna bench. Inner pages: title, lead and, where it helps, one photo at its own width. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero ${home ? 'hero-home' : hero.image ? 'hero-photo' : 'hero-plain'}`}>
    <div className="wrap hero-row">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        <div className="hero-aside">
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
        </div>
      </div>
      {hero.image && (
        <figure className="hero-image">
          <Picture focus={hero.focus} media={hero.image} priority />
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
      )}
      {hero.slats && (
        <nav aria-label="Ce construim" className="slats">
          <ul>
            {hero.slats.map((s) => (
              <li key={s.label}>
                <A href={s.href}>{s.label}</A>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  </section>
)
