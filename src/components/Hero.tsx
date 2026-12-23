import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Ring } from './Logo'
import { Buttons, joined, Md } from './Md'
import { Picture } from './Picture'

/** First screen. The home page: text beside one large photo. The other pages: a title on grey, with the ring of the logo. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean; children?: React.ReactNode }> = ({ hero, home, children }) => (
  <section className={`hero ${home ? 'hero-home' : 'hero-bar'}`}>
    <div className={home ? 'hero-text' : 'wrap hero-text'}>
      {children}
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {home && hero.image ? (
      <figure>
        <Picture focus={hero.focus} media={hero.image} priority sizes="(min-width: 60rem) 60vw, 130vw" />
        {hero.caption && <figcaption>{joined(hero.caption)}</figcaption>}
      </figure>
    ) : (
      <Ring />
    )}
  </section>
)
