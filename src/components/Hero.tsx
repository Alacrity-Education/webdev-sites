import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Buttons, joined, Md } from './Md'
import { StreetSection } from './StreetSection'

/** First screen of every page. The home page shows the street cut open; the others keep only a strip of
 *  it, the ground with the cable inside. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.street ? 'hero-home' : 'hero-plain'}`}>
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.street ? <StreetSection /> : <div aria-hidden="true" className="ground" />}
  </section>
)
