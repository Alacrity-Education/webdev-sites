import React from 'react'
import { Drawing } from '@/drawings'
import type { Hero as HeroData } from '@/types'
import { Buttons, Md } from './Md'

/** First screen of every page. On the home page one large bag fills the left half, up to the edge of the screen. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => {
  const text = (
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
  )
  const drawing = hero.drawing && (
    <figure>
      <Drawing name={hero.drawing} />
      <figcaption>{home ? 'Illustrazione' : 'Disegno illustrativo'}</figcaption>
    </figure>
  )
  if (home)
    return (
      <section className="hero-home">
        {drawing}
        {text}
      </section>
    )
  return (
    <section className="hero">
      <div className={`wrap${drawing ? ' hero-grid' : ''}`}>
        {text}
        {drawing}
      </div>
    </section>
  )
}
