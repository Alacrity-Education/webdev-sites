import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'

/** First screen of every page. The home page stands on the drawing of limestone going from rough stone to powder. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.drawing ? 'hero hero-home' : 'hero'}>
    <div className="wrap">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.drawing && (
      <figure className="grind">
        <picture>
          <source height={380} media="(max-width: 47.99rem)" srcSet="/piatra-pulbere-mic.svg" width={750} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Desen: piatra de calcar, de la bucăți mari în stânga la pulbere fină în dreapta" fetchPriority="high" height={330} src="/piatra-pulbere.svg" width={1600} />
        </picture>
        <figcaption>
          <span>Piatră brută</span>
          <span>{joined('Concasată, cel mult 35 mm')}</span>
          <span>Filer</span>
        </figcaption>
      </figure>
    )}
  </section>
)
