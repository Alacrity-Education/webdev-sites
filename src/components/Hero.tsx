import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Title and buttons beside one photo. On phones the front page shows the photo first. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={`hero${home ? ' hero-home' : ''}`}>
    <div className={`wrap${hero.image ? ' split' : ''}`}>
      <div>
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
          <Picture focus={hero.focus} media={hero.image} priority />
        </figure>
      )}
    </div>
  </section>
)
