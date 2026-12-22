import React from 'react'
import type { Action, Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** The wave of the logo, cut square at both ends like there. Only on the home page. */
const Wave = () => (
  <svg aria-hidden="true" className="wave" preserveAspectRatio="none" viewBox="0 0 1600 200">
    <path className="wave-water" d="M0 0V110C190 20 400 20 640 90S1200 190 1600 60V0Z" />
    <path className="wave-line" d="M-20 118C180 20 400 20 640 90S1200 190 1620 52" vectorEffect="non-scaling-stroke" />
  </svg>
)

/** First screen of every page. The largest published photos are 600 px wide, so they stand beside the text.
 *  `trail` is the way back up. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean; trail?: Action[] }> = ({ hero, home, trail }) => (
  <section className={`hero${home ? ' hero-home' : ''}`}>
    {home && <Wave />}
    <div className={`wrap ${hero.image ? 'hero-photo' : 'hero-plain'}`}>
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
        <figure className={`hero-image${hero.fit ? ' fit' : ''}`}>
          <Picture focus={hero.focus} media={hero.image} priority />
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)
