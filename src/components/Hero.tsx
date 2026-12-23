import React from 'react'
import type { Hero as HeroProps } from '@/types'
import { Clip } from './Clip'
import { Buttons, T } from './Md'
import { Picture } from './Picture'

/** Front page: the wire crosses the screen; the title sits above it, the rest below. */
export const HomeHero: React.FC<{ hero: HeroProps }> = ({ hero }) => (
  <section className="first">
    <div className="wrap first-grid">
      <h1>
        <T>{hero.title}</T>
      </h1>
      <Clip className="first-clip" />
      <div className="first-foot">
        {hero.lead && (
          <p className="lead">
            <T>{hero.lead}</T>
          </p>
        )}
        <Buttons actions={hero.actions} />
      </div>
    </div>
  </section>
)

export const Hero: React.FC<{ hero: HeroProps }> = ({ hero }) => (
  <section className="top">
    <div className={hero.image ? 'wrap top-grid' : 'wrap'}>
      <div className="top-text">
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
      {hero.image && <Picture media={hero.image} priority />}
    </div>
  </section>
)
