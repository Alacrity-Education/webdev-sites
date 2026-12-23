import React from 'react'
import type { Action, Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Title, lead and an optional banner. `trail` is the way back up. */
export const Hero: React.FC<{ hero: HeroData; trail?: Action[]; more?: string[] }> = ({ hero, trail, more }) => (
  <section className={`hero wrap ${hero.image ? 'hero-photo' : 'hero-plain'}`}>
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
      {more?.map((t) => (
        <p className="hero-more" key={t}>
          <Md>{t}</Md>
        </p>
      ))}
      <Buttons actions={hero.actions} />
    </div>
    {hero.image && (
      <figure className="hero-image">
        <Picture focus={hero.focus} media={hero.image} priority />
        {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
      </figure>
    )}
  </section>
)
