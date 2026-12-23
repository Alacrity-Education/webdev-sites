import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Emblem } from './Logo'
import { A, Buttons, joined, Md } from './Md'
import { Drawing } from './Street'

/** Top of a page. The front page adds the street: each drawing stands on the service it shows. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.services ? 'hero hero-home' : 'hero'}>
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
      {hero.emblem && <Emblem className="hero-emblem" />}
    </div>
    {hero.services && (
      <ul className="street">
        {hero.services.map((s) => (
          <li key={s.id}>
            <Drawing of={s.id} />
            <div className="street-text">
              <h2>
                <A href={`/servicii#${s.id}`}>{joined(s.label)}</A>
              </h2>
              <p>{joined(s.text)}</p>
            </div>
          </li>
        ))}
      </ul>
    )}
  </section>
)
