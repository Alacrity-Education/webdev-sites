import React from 'react'
import type { Action, Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'

/** The top of every page. `trail` is the way back up. */
export const Hero: React.FC<{ hero: HeroData; trail?: Action[]; home?: boolean }> = ({ hero, trail, home }) => (
  <section className={`hero wrap${home ? ' hero-home' : ''}`}>
    {trail && <Trail items={trail} />}
    <h1>{joined(hero.title)}</h1>
    <div className="hero-side">
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
  </section>
)

export const Trail: React.FC<{ items: Action[] }> = ({ items }) => (
  <nav aria-label="Unde vă aflați" className="trail">
    <ol>
      {items.map((t) => (
        <li key={t.href}>
          <A href={t.href}>{t.label}</A>
        </li>
      ))}
    </ol>
  </nav>
)
