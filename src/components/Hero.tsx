import React from 'react'
import type { Action, Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page, on the yellow of the logo. The picture has a white ground, which `multiply` turns yellow. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean; trail?: Action[] }> = ({ hero, home, trail }) => (
  <section className={`hero${hero.image ? ' hero-photo' : ''}${home ? ' hero-home' : ''}`}>
    <div className="wrap hero-row">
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
      {hero.image && <Picture className="hero-image" media={hero.image} priority />}
    </div>
  </section>
)
