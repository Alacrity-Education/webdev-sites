import React from 'react'
import type { Hero as HeroData } from '@/types'
import { House } from './House'
import { A, Buttons, joined, Md } from './Md'

/** First screen, always on white. On the home page the activities stand beside a house whose wiring is red;
 *  pointing at an activity colours its part of the drawing. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.activities ? 'hero hero-home' : 'hero wrap'}>
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      {hero.activities && (
        <div className="activities">
          <h2>{hero.activities.label}</h2>
          <ul>
            {hero.activities.items.map((a) => (
              <li key={a.href}>
                <A className={`to-${a.art}`} href={a.href}>
                  {a.label}
                </A>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.activities && (
      <div className="corner house">
        <House />
      </div>
    )}
  </section>
)
