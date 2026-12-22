import React from 'react'
import type { Action, Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. The photos are 800 px wide, so they stand beside the text, never across the page.
 *  On the home page the photo sits in the bracket of the logo. `trail` is the way back up. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean; trail?: Action[] }> = ({ hero, home, trail }) => (
  <section className={`hero wrap ${hero.image ? 'hero-photo' : 'hero-plain'}${home ? ' hero-home' : ''}`}>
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
      <figure className="hero-image">
        <div className={home ? 'bracket' : undefined}>
          <Picture focus={hero.focus} media={hero.image} priority />
        </div>
        {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
      </figure>
    )}
  </section>
)
