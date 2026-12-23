import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen: title and lead beside one photo set in the square bracket of the logo.
 *  The front page has it large on white; other pages sit on a pale band. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero${home ? ' hero-home' : ''}${hero.image ? '' : ' hero-plain'}`}>
    <div className="wrap hero-row">
      <div className="hero-text">
        {hero.back && (
          <p className="back">
            {hero.back.href ? <A href={hero.back.href}>{hero.back.label}</A> : hero.back.label}
          </p>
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
        <figure>
          <div className="bracket">
            <Picture focus={hero.focus} media={hero.image} priority />
          </div>
          {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)
