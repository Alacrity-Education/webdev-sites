import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Chart } from './Chart'
import { Buttons, joined } from './Md'

/** The front page has the flow chart under its title; every other page a plain title. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.chart ? 'hero' : 'page-head'}>
    <div className="wrap hero-text">
      <h1>{joined(hero.title)}</h1>
      <div>
        {hero.lead && <p className="lead">{joined(hero.lead)}</p>}
        <Buttons actions={hero.actions} />
      </div>
    </div>
    {hero.chart && (
      <div className="hero-chart">
        <div className="wrap">
          <Chart chart={hero.chart} />
        </div>
      </div>
    )}
  </section>
)
