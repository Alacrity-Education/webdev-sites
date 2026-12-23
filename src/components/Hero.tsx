import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

const Lead: React.FC<{ hero: HeroData }> = ({ hero }) =>
  hero.lead ? (
    <p className="lead">
      <Md>{hero.lead}</Md>
    </p>
  ) : null

/** First screen. Front page: the photo across the whole width, the text on the dark band under it, like a threshold.
 *  Other pages: text, with a photo beside it if there is one. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home && hero.image ? (
    <section className="hero-home">
      <Picture focus={hero.focus} media={hero.image} priority />
      <div className="wrap hero-home-text">
        <h1>{joined(hero.title)}</h1>
        <div>
          <Lead hero={hero} />
          <Buttons actions={hero.actions} />
        </div>
      </div>
    </section>
  ) : (
    <section className={`hero wrap ${hero.image ? 'hero-photo' : 'hero-plain'}`}>
      <div className="hero-text">
        {hero.trail && (
          <nav aria-label="Unde vă aflați" className="trail">
            {hero.trail.map((t) => (
              <React.Fragment key={t.href}>
                <A href={t.href}>{t.label}</A>
                <span aria-hidden="true">/</span>
              </React.Fragment>
            ))}
          </nav>
        )}
        <h1>{joined(hero.title)}</h1>
        <Lead hero={hero} />
        <Buttons actions={hero.actions} />
      </div>
      {hero.image && (
        <figure>
          <Picture focus={hero.focus} media={hero.image} priority />
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
      )}
    </section>
  )
