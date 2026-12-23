import React from 'react'
import type { Action, Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page: the light blue band of the logo, with one picture where there is one.
 *  The company's pictures are at most 600 px wide, so none runs across the page. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean; trail?: Action[] }> = ({ hero, home, trail }) => (
  <section className={`hero${home ? ' hero-home' : ''}`}>
    <div className={`wrap${hero.image ? ' hero-photo' : ''}`}>
      <div className="hero-text">
        {trail && trail.length > 0 && (
          <nav aria-label="Unde vă aflați" className="trail">
            <ol>
              {trail.map((t) => (
                <li key={t.href}>
                  <A href={t.href}>{t.label}</A>
                </li>
              ))}
            </ol>
          </nav>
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
          <Picture media={hero.image} priority />
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)
