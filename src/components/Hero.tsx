import React from 'react'
import type { Hero as HeroData } from '@/types'
import { ControlPanel } from './ControlPanel'
import { Buttons, joined, Md } from './Md'

/** First screen: the title on the logo's red. On the home page it stands on near-black and a control panel fills the other half. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={`hero ${hero.panel ? 'hero-home' : 'hero-page'}${hero.tone ? ` hero-${hero.tone}` : ''}`}>
    <div className="hero-text">
      <h1>{joined(hero.title)}</h1>
      {hero.lead && (
        <p className="lead">
          <Md>{hero.lead}</Md>
        </p>
      )}
      <Buttons actions={hero.actions} />
    </div>
    {hero.panel && <ControlPanel />}
  </section>
)
