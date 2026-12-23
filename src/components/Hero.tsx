import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Front page: the company's own parts on their studio ground, which runs on behind the title.
 *  Other pages: title and lead on the same ground, with links to the page's sections if it has many. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
    {hero.image && <Picture className="hero-photo" media={hero.image} priority />}
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.index && (
        <nav aria-label="Pe această pagină">
          <ul className="jump">
            {hero.index.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{joined(l.label)}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  </section>
)
