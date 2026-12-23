import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen of every page. The home page has it on black, the colour around its photo. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) => (
  <section className={home ? 'hero hero-home' : 'hero'}>
    <div className={hero.photo || hero.photos ? 'wrap hero-grid' : 'wrap'}>
      <div className="hero-text">
        {hero.parent && (
          <p className="crumb">
            <A href={hero.parent.href}>{hero.parent.label}</A>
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
      {hero.photos && (
        <div className="hero-pair">
          {hero.photos.map((p) => (
            <Picture eager key={p.id} media={p} />
          ))}
        </div>
      )}
      {hero.photo && (
        <div className="hero-photo">
          <Picture eager media={hero.photo} />
        </div>
      )}
    </div>
  </section>
)
