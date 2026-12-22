import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page: the title on pale pink. On the home page, the house beside it, inside the curve of the logo's oval. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero${hero.image ? ' hero-photo' : ''}${home ? ' hero-home' : ''}`}>
    <div className="hero-text">
      <div>
        <h1>{joined(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {hero.image && (
      <div className="hero-image">
        <Picture focus={hero.focus} media={hero.image} priority sizes="(min-width: 60rem) 1000px, 180vw" />
      </div>
    )}
  </section>
)
