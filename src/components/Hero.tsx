import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. The home page puts the list of services beside the photo, as the company's own site does. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero wrap${home ? ' hero-home' : ''}`}>
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      <div>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {hero.image && (
      <div className="hero-body">
        <figure>
          <Picture focus={hero.focus} media={hero.image} priority />
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
        {hero.services && (
          <nav aria-labelledby="servicii-titlu" className="services">
            <h2 id="servicii-titlu">{hero.services.title}</h2>
            <ul>
              {hero.services.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{joined(l.label)}</A>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    )}
  </section>
)
