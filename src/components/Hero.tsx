import React from 'react'
import type { Hero as HeroData } from '@/types'
import { A, Buttons, joined, Md } from './Md'
import { Scene } from './Scene'

const Lead: React.FC<{ hero: HeroData }> = ({ hero }) => (
  <>
    {hero.lead && (
      <p className="lead">
        <Md>{hero.lead}</Md>
      </p>
    )}
    <Buttons actions={hero.actions} />
  </>
)

/** Front page: the title above the ground, the bore drawn below it. Other pages: title and lead. */
export const Hero: React.FC<{ hero: HeroData; home?: boolean }> = ({ hero, home }) =>
  home ? (
    <section className="hero-home">
      <div className="wrap hero-row">
        <h1>{joined(hero.title)}</h1>
        <div>
          <Lead hero={hero} />
        </div>
      </div>
      <Scene />
    </section>
  ) : (
    <section className="hero">
      <div className="wrap">
        {hero.back && (
          <p className="back">
            <A href={hero.back.href}>
              <span aria-hidden="true">← </span>
              {hero.back.label}
            </A>
          </p>
        )}
        <h1>{joined(hero.title)}</h1>
        <Lead hero={hero} />
      </div>
    </section>
  )
