import React from 'react'
import type { Action, Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. On the home page: the photo across the screen, with a flat panel
 *  cut along a slope like the roof of the logo. `trail` is the way back up. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean; trail?: Action[] }> = ({ hero, home, trail }) => {
  const text = (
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
  )
  if (home && hero.image)
    return (
      <section className="hero hero-home">
        <Picture media={hero.image} priority />
        <div className="hero-panel">
          <div className="wrap">{text}</div>
        </div>
      </section>
    )
  return <section className="hero hero-plain wrap">{text}</section>
}
