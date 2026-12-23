import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** Title on charcoal. With a photo, the photo stands under it, framed by the charcoal. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className="hero">
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      <div className="hero-side">
        {hero.lead && (
          <p className="lead">
            <Md>{hero.lead}</Md>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.photo && <Picture focus={hero.photo.focus} media={hero.photo.image} priority />}
    </div>
  </section>
)
