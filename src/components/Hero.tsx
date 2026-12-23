import React from 'react'
import { Drawing } from '@/drawings'
import type { Hero as HeroData } from '@/types'
import { Buttons, Md } from './Md'

/** First screen of every page. On the home page the drawing runs under the text, across the whole width. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
    <div className={`wrap${hero.drawing && !home ? ' hero-grid' : ''}`}>
      <div className="hero-text">
        <h1>{hero.title}</h1>
        <div>
          {hero.lead && (
            <p className="lead">
              <Md>{hero.lead}</Md>
            </p>
          )}
          <Buttons actions={hero.actions} />
        </div>
      </div>
      {hero.drawing &&
        (home ? (
          <Drawing name={hero.drawing} />
        ) : (
          <figure>
            <Drawing name={hero.drawing} />
            <figcaption>Disegno illustrativo</figcaption>
          </figure>
        ))}
    </div>
  </section>
)
