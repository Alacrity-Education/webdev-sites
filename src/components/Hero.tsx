import React from 'react'
import type { Hero as HeroData } from '@/types'
import { SolderJoint } from './SolderJoint'
import { Buttons, T } from './Md'

/** The front page has the drawing beside the text; every other page a plain title on a pale field. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <section className={hero.drawing ? 'hero' : 'page-head'}>
    <div className="wrap">
      <div className="hero-text">
        <h1>
          <T>{hero.title}</T>
        </h1>
        {hero.lead && (
          <p className="lead">
            <T>{hero.lead}</T>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
      {hero.drawing && <SolderJoint />}
    </div>
  </section>
)
