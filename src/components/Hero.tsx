import React from 'react'
import type { Hero as HeroData, Strings } from '@/types'
import { EuropeMap } from './EuropeMap'
import { Buttons, joined } from './Md'

/** The front page opens on the map; every other page has a plain title. */
export const Hero: React.FC<{ hero: HeroData; t: Strings }> = ({ hero, t }) => (
  <section className={hero.map ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(hero.title)}</h1>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} t={t} />
        {hero.map && <p className="legend">{joined(hero.map.legend)}</p>}
      </div>
    </div>
    {hero.map && <EuropeMap {...hero.map} />}
  </section>
)
