import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen, built like the logo: a grey block over a yellow bar. The front page adds a photo beside the text. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero${hero.photo ? ' hero-photo' : ''}`}>
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.photo && <Picture eager focus={hero.photo.focus} media={hero.photo.image} />}
  </section>
)
